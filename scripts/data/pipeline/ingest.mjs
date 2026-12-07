/**
 * Unified multi-source ingestion orchestrator.
 *
 * Runs every configured/local source adapter independently, normalizes URLs/domains,
 * deduplicates across sources while merging provenance, excludes already-curated
 * PLACES and moderated domains, attaches Majestic Million popularity ranks, classifies
 * activities/categories, calculates discovery scores, and emits structured reports.
 *
 *   npm run data:ingest
 *   npm run data:ingest -- --fetch   (also queries live remote APIs where configured)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { PLACES } from "../../../src/data/places.ts";
import { collectWikidata } from "../sources/wikidata.mjs";
import { collectCurlie } from "../sources/curlie.mjs";
import { collectUrlCatalog } from "../sources/url-catalog.mjs";
import { collectClassificationCsv } from "../sources/classification-csv.mjs";
import { collectTranco } from "../sources/tranco.mjs";
import { collectGithub } from "../sources/github.mjs";
import { collectCommonCrawl } from "../sources/commoncrawl.mjs";
import { collectCloudflareRadar } from "../sources/cloudflare-radar.mjs";
import { collectOpenLibrary } from "../sources/open-library.mjs";
import { collectOpenAlex } from "../sources/openalex.mjs";
import { collectNcbi } from "../sources/ncbi.mjs";
import { collectDevRegistries } from "../sources/dev-registries.mjs";
import { loadMajesticRanks } from "../sources/majestic.mjs";
import { isCommerciallyCleared } from "../sources/license-registry.mjs";
import { mergeCandidates, normalizeSourceRecord } from "../normalize/normalize-listing.mjs";
import { classifyCandidate } from "../enrichment/classify-listings.mjs";
import { calculateDiscoveryScore } from "../enrichment/calculate-quality.mjs";

const PROCESSED_DIR = "data/processed";
const MODERATION_PATH = "data/moderation.json";

function loadCuratedAndHidden() {
  const curatedDomains = new Set(PLACES.map((p) => p.domain.toLowerCase().replace(/^www\./, "")));
  for (const dataPath of [
    "src/data/webora-data.ts",
    "src/data/webora-expansion.ts",
    "src/data/ai-tools-catalog.ts",
    "src/data/quick-catalog.ts",
    "src/data/pro-catalog.ts",
    "src/data/dev-catalog.ts",
    "src/data/categories-deep-catalog.ts",
  ]) {
    if (!existsSync(dataPath)) continue;
    const text = readFileSync(dataPath, "utf8");
    for (const match of text.matchAll(/\bdomain:\s*"([^"]+)"/g)) {
      curatedDomains.add(match[1].toLowerCase().replace(/^www\./, ""));
    }
    for (const match of text.matchAll(/\burl:\s*"https?:\/\/(?:www\.)?([^/"?\s]+)/g)) {
      curatedDomains.add(match[1].toLowerCase());
    }
  }
  const hiddenDomains = new Set();
  if (existsSync(MODERATION_PATH)) {
    const mod = JSON.parse(readFileSync(MODERATION_PATH, "utf8"));
    for (const d of mod.hidden ?? []) hiddenDomains.add(String(d).toLowerCase());
  }
  return { curatedDomains, hiddenDomains };
}

function buildMarkdownReport(report) {
  const sourceLines = report.adapters
    .map((a) => `| ${a.source} | ${a.status} | ${a.records} | ${a.note ?? "-"} |`)
    .join("\n");

  const topCategories = Object.entries(report.byCategory)
    .slice(0, 10)
    .map(([k, v]) => `- **${k}**: ${v}`)
    .join("\n");

  return [
    "# Webora Data Acquisition Report",
    "",
    `Generated: ${report.generatedAt}`,
    "",
    "## Summary",
    `- **Raw records collected:** ${report.totals.rawCollected}`,
    `- **Normalized valid fragments:** ${report.totals.normalizedValid}`,
    `- **Unique candidate domains:** ${report.totals.uniqueCandidates}`,
    `- **Cross-source duplicates merged:** ${report.totals.duplicatesMerged}`,
    `- **Skipped (already curated in Webora):** ${report.totals.skippedCurated}`,
    `- **Skipped (moderated/hidden):** ${report.totals.skippedHidden}`,
    `- **Rejected (invalid/blocked/shared-host):** ${report.totals.rejected}`,
    `- **Commercially cleared candidates:** ${report.totals.commerciallyCleared}`,
    `- **Pending license review:** ${report.totals.pendingLicenseReview}`,
    "",
    "## Adapters",
    "| Source | Status | Records | Note |",
    "| --- | --- | ---: | --- |",
    sourceLines,
    "",
    "## Top Categories",
    topCategories || "- None",
    "",
  ].join("\n");
}

export async function runIngestion({ fetchRemote = false } = {}) {
  const adapterRunners = [
    ["wikidata", () => collectWikidata({ fetchRemote })],
    ["curlie", () => collectCurlie()],
    ["url_catalog", () => collectUrlCatalog()],
    ["classification_csv", () => collectClassificationCsv()],
    ["tranco", () => collectTranco()],
    ["github", () => collectGithub({ fetchRemote })],
    ["commoncrawl", () => collectCommonCrawl({ fetchRemote })],
    ["cloudflare_radar", () => collectCloudflareRadar({ fetchRemote })],
    ["open_library", () => collectOpenLibrary()],
    ["openalex", () => collectOpenAlex({ fetchRemote })],
    ["ncbi", () => collectNcbi({ fetchRemote })],
    ["dev_registries", () => collectDevRegistries({ fetchRemote })],
  ];

  const adapterSummaries = [];
  const rawRecords = [];

  for (const [name, runner] of adapterRunners) {
    try {
      const res = await runner();
      adapterSummaries.push({
        source: res.source ?? name,
        status: res.status,
        records: res.records.length,
        note: res.reason ?? null,
      });
      rawRecords.push(...res.records);
    } catch (err) {
      adapterSummaries.push({
        source: name,
        status: "failed",
        records: 0,
        note: err instanceof Error ? err.message : String(err),
      });
    }
  }

  const rejected = [];
  const validFragments = [];
  for (const raw of rawRecords) {
    const res = normalizeSourceRecord(raw, { requireHttps: false });
    if (res.rejectedReason) {
      rejected.push({
        source: raw.sourceName,
        website: raw.website ?? raw.url ?? null,
        reason: res.rejectedReason,
      });
    } else if (res.candidate) {
      validFragments.push(res.candidate);
    }
  }

  const { curatedDomains, hiddenDomains } = loadCuratedAndHidden();
  const { candidates: merged, duplicateEvents } = mergeCandidates(validFragments);

  let skippedCurated = 0;
  let skippedHidden = 0;
  const filteredCandidates = [];
  for (const cand of merged) {
    if (curatedDomains.has(cand.domain)) {
      skippedCurated += 1;
      continue;
    }
    if (hiddenDomains.has(cand.domain)) {
      skippedHidden += 1;
      continue;
    }
    filteredCandidates.push(cand);
  }

  // Enrich with Majestic Million popularity rank (CC BY 3.0)
  const wantedDomains = new Set(filteredCandidates.map((c) => c.domain));
  const majesticRanks = await loadMajesticRanks(wantedDomains);

  const enriched = filteredCandidates.map((cand) => {
    const mRank = majesticRanks.get(cand.domain);
    const withRank = {
      ...cand,
      rank: cand.rank === null ? (mRank ?? null) : mRank ? Math.min(cand.rank, mRank) : cand.rank,
    };
    const classified = classifyCandidate(withRank);
    return {
      ...classified,
      discoveryScore: calculateDiscoveryScore(classified),
    };
  });

  enriched.sort((a, b) => (b.discoveryScore ?? 0) - (a.discoveryScore ?? 0));

  const byCategory = {};
  const byActivity = {};
  let commerciallyCleared = 0;
  let pendingLicenseReview = 0;

  for (const c of enriched) {
    if (isCommerciallyCleared(c.sources)) commerciallyCleared += 1;
    else pendingLicenseReview += 1;
    for (const cat of c.categories) byCategory[cat] = (byCategory[cat] ?? 0) + 1;
    for (const act of c.activities) byActivity[act] = (byActivity[act] ?? 0) + 1;
  }

  const rejectedByReason = {};
  for (const r of rejected) rejectedByReason[r.reason] = (rejectedByReason[r.reason] ?? 0) + 1;

  const report = {
    generatedAt: new Date().toISOString(),
    totals: {
      rawCollected: rawRecords.length,
      normalizedValid: validFragments.length,
      uniqueCandidates: enriched.length,
      duplicatesMerged: duplicateEvents.length,
      skippedCurated,
      skippedHidden,
      rejected: rejected.length,
      commerciallyCleared,
      pendingLicenseReview,
    },
    rejectedByReason,
    byCategory: Object.fromEntries(Object.entries(byCategory).sort((a, b) => b[1] - a[1])),
    byActivity: Object.fromEntries(Object.entries(byActivity).sort((a, b) => b[1] - a[1])),
    adapters: adapterSummaries,
  };

  mkdirSync(PROCESSED_DIR, { recursive: true });
  writeFileSync(
    `${PROCESSED_DIR}/candidates.json`,
    JSON.stringify({ generatedAt: report.generatedAt, count: enriched.length, candidates: enriched }, null, 1) + "\n"
  );
  writeFileSync(
    `${PROCESSED_DIR}/duplicates.json`,
    JSON.stringify({ generatedAt: report.generatedAt, count: duplicateEvents.length, duplicates: duplicateEvents }, null, 1) + "\n"
  );
  writeFileSync(
    `${PROCESSED_DIR}/rejected.json`,
    JSON.stringify({ generatedAt: report.generatedAt, count: rejected.length, summary: rejectedByReason, sample: rejected.slice(0, 200) }, null, 1) + "\n"
  );
  writeFileSync(`${PROCESSED_DIR}/ingestion-report.json`, JSON.stringify(report, null, 2) + "\n");
  writeFileSync(`${PROCESSED_DIR}/ingestion-report.md`, buildMarkdownReport(report));

  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const report = await runIngestion({ fetchRemote });
  console.log(JSON.stringify(report.totals, null, 2));
}
