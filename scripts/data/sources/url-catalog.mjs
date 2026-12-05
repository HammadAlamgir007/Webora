/**
 * Seeded URL & Downloaded Metadata adapter (`data/sources-urls.json` +
 * `data/raw/url-metadata/sites.json`).
 *
 * Allows onboarding sites cleanly even when only `{ url }` or `{ url, name }`
 * is supplied, resolving normalized domains, favicon logos, and safe fallback
 * metadata while enforcing `blocklist.mjs`.
 */
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { BLOCKED_DOMAINS, BLOCKED_TEXT } from "../blocklist.mjs";
import { formatNameFromDomain, isPublicSafeHost, normalizeUrl } from "../normalize/normalize-domain.mjs";

export const URL_SEEDS_PATH = "data/sources-urls.json";
export const URL_METADATA_CACHE_PATH = "data/raw/url-metadata/sites.json";

export async function collectUrlCatalog() {
  const seedList = existsSync(URL_SEEDS_PATH)
    ? JSON.parse(readFileSync(URL_SEEDS_PATH, "utf8"))
    : [];
  const cachedList = existsSync(URL_METADATA_CACHE_PATH)
    ? JSON.parse(readFileSync(URL_METADATA_CACHE_PATH, "utf8")).sites ?? []
    : [];

  const cachedByDomain = new Map();
  for (const item of cachedList) {
    if (item?.domain) cachedByDomain.set(item.domain.toLowerCase(), item);
  }

  const seenDomains = new Set();
  const records = [];

  for (const entry of seedList) {
    const rawUrl = typeof entry === "string" ? entry : entry?.url;
    const parsed = normalizeUrl(rawUrl, { requireHttps: false });
    if (!parsed || !isPublicSafeHost(parsed.domain)) continue;

    const domain = parsed.domain;
    if (seenDomains.has(domain) || BLOCKED_DOMAINS.has(domain)) continue;

    const cached = cachedByDomain.get(domain);
    const resolvedName =
      entry?.name?.trim() ||
      cached?.ogTitle?.trim() ||
      cached?.title?.split(/[|\-—]/)[0]?.trim() ||
      formatNameFromDomain(domain);

    const resolvedSummary =
      entry?.summary?.trim() ||
      cached?.description?.trim() ||
      `Official ${resolvedName} destination on ${domain}.`;

    const checkHaystack = `${resolvedName} ${resolvedSummary} ${domain}`;
    if (BLOCKED_TEXT.test(checkHaystack)) continue;

    seenDomains.add(domain);
    const categories = Array.isArray(entry?.categories)
      ? entry.categories
      : entry?.category
        ? [entry.category]
        : cached?.category
          ? [cached.category]
          : [];
    const activities = Array.isArray(entry?.activities)
      ? entry.activities
      : entry?.activity
        ? [entry.activity]
        : [];

    records.push({
      sourceName: "url_catalog",
      recordId: `url-${domain}`,
      sourceUrl: parsed.originUrl,
      name: resolvedName,
      description: resolvedSummary,
      website: parsed.originUrl.replace(/^http:\/\//, "https://"),
      logoUrl:
        entry?.logoUrl ??
        cached?.iconUrl ??
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`,
      categories,
      activities,
      tags: entry?.tags ?? ["seed-url"],
      retrievedAt: cached?.fetchedAt ?? new Date().toISOString(),
    });
  }

  return { source: "url_catalog", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await collectUrlCatalog();
  console.log({ source: result.source, status: result.status, count: result.count });
}
