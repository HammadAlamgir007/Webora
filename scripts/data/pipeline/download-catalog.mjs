/**
 * End-to-end URL download & starter metadata pipeline.
 *
 * Reads seed URLs (`data/sources-urls.json` or `--file=...`), verifies public
 * safety & blocklist rules, downloads live homepage title/description/icon metadata
 * when available (or generates clean placeholder defaults when only URL/name are
 * provided), writes `data/raw/url-metadata/sites.json`, and runs ingestion + publish.
 *
 *   npm run data:download
 *   npm run data:download -- --offline
 *   npm run data:download -- --file=my-urls.json --skip-publish
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { BLOCKED_DOMAINS, BLOCKED_TEXT } from "../blocklist.mjs";
import { inspectPublicUrl } from "../enrichment/fetch-metadata.mjs";
import { formatNameFromDomain, isPublicSafeHost, normalizeUrl } from "../normalize/normalize-domain.mjs";
import { URL_METADATA_CACHE_PATH, URL_SEEDS_PATH } from "../sources/url-catalog.mjs";
import { runIngestion } from "./ingest.mjs";
import { publishSeed } from "./publish.mjs";

async function runBatch(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => next()));
  return results;
}

export async function downloadUrlCatalog({
  seedPath = URL_SEEDS_PATH,
  offline = false,
  publish = true,
} = {}) {
  if (!existsSync(seedPath)) {
    throw new Error(`Missing seed URL file: ${seedPath}`);
  }

  const rawEntries = JSON.parse(readFileSync(seedPath, "utf8"));
  const validSeeds = [];
  const blocked = [];

  for (const entry of rawEntries) {
    const rawUrl = typeof entry === "string" ? entry : entry?.url;
    const parsed = normalizeUrl(rawUrl, { requireHttps: false });
    if (!parsed || !isPublicSafeHost(parsed.domain)) {
      blocked.push({ url: rawUrl, reason: "invalid_or_unsafe_host" });
      continue;
    }
    const candidateName = entry?.name ?? formatNameFromDomain(parsed.domain);
    const candidateSummary = entry?.summary ?? "";
    if (
      BLOCKED_DOMAINS.has(parsed.domain) ||
      BLOCKED_TEXT.test(`${candidateName} ${candidateSummary} ${parsed.domain}`)
    ) {
      blocked.push({ url: rawUrl, reason: "blocked_policy" });
      continue;
    }
    validSeeds.push({ entry, parsed });
  }

  const fetchedSites = await runBatch(validSeeds, 6, async ({ entry, parsed }) => {
    const httpsUrl = parsed.originUrl.replace(/^http:\/\//, "https://");
    const fallbackName = entry?.name?.trim() || formatNameFromDomain(parsed.domain);
    const fallbackSummary =
      entry?.summary?.trim() || `Explore ${fallbackName} at ${parsed.domain}.`;

    if (offline) {
      return {
        domain: parsed.domain,
        url: httpsUrl,
        name: fallbackName,
        title: fallbackName,
        ogTitle: null,
        description: fallbackSummary,
        iconUrl:
          entry?.logoUrl ??
          `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.domain)}&sz=128`,
        category: entry?.category ?? null,
        availabilityStatus: "offline_placeholder",
        fetchedAt: new Date().toISOString(),
      };
    }

    const result = await inspectPublicUrl(httpsUrl, { timeoutMs: 6_000 });
    const meta = result.metadata ?? {};
    const name =
      entry?.name?.trim() ||
      meta.ogTitle ||
      meta.title?.split(/[|\-—]/)[0]?.trim() ||
      fallbackName;

    return {
      domain: parsed.domain,
      url: result.finalUrl ?? httpsUrl,
      name,
      title: meta.title ?? name,
      ogTitle: meta.ogTitle ?? null,
      description: entry?.summary?.trim() || meta.description || fallbackSummary,
      iconUrl:
        entry?.logoUrl ??
        meta.iconUrl ??
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.domain)}&sz=128`,
      category: entry?.category ?? null,
      availabilityStatus: result.availabilityStatus,
      httpStatus: result.httpStatus ?? null,
      fetchedAt: new Date().toISOString(),
    };
  });

  mkdirSync("data/raw/url-metadata", { recursive: true });
  writeFileSync(
    URL_METADATA_CACHE_PATH,
    JSON.stringify(
      {
        fetchedAt: new Date().toISOString(),
        total: fetchedSites.length,
        blockedCount: blocked.length,
        sites: fetchedSites,
      },
      null,
      2
    ) + "\n"
  );

  let ingestReport = null;
  let publishResult = null;
  if (publish) {
    ingestReport = await runIngestion({ fetchRemote: false });
    publishResult = publishSeed();
  }

  return {
    downloaded: fetchedSites.length,
    blocked,
    ingestTotals: ingestReport?.totals ?? null,
    publishResult,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fileArg = process.argv.find((a) => a.startsWith("--file="));
  const seedPath = fileArg ? fileArg.split("=")[1] : URL_SEEDS_PATH;
  const offline = process.argv.includes("--offline");
  const skipPublish = process.argv.includes("--skip-publish");

  const summary = await downloadUrlCatalog({
    seedPath,
    offline,
    publish: !skipPublish,
  });
  console.log(JSON.stringify(summary, null, 2));
}
