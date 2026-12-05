/**
 * Publishes commercially cleared, ranked candidates from `data/processed/candidates.json`
 * into `data/seed/open-listings.json`, preserving balanced category coverage and full
 * compatibility with `src/server/listings.ts` and `scripts/supabase/make-seed.mjs`.
 *
 *   npm run data:publish
 *   npm run data:publish -- --rank-limit=500000
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { isCommerciallyCleared } from "../sources/license-registry.mjs";

const CANDIDATES_PATH = "data/processed/candidates.json";
const OUT_PATH = "data/seed/open-listings.json";

const CATEGORY_DEFAULT_ACTIVITIES = {
  "ai-machine-intelligence": ["coding"],
  "developer-tooling": ["coding"],
  "software-downloads": ["coding"],
  "design-typography": ["fun"],
  "productivity-focus": ["documents"],
  "documents-knowledge": ["documents"],
  "everyday-micro-utilities": ["documents"],
  "media-video-production": ["streaming"],
  "education-learning": ["learning"],
  "business-ledger": ["documents"],
  "privacy-encryption": ["privacy"],
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["fun"],
};

export function publishSeed({ rankLimit = 500_000, maxPerCategory = 160 } = {}) {
  if (!existsSync(CANDIDATES_PATH)) {
    throw new Error(`Missing ${CANDIDATES_PATH}. Run "npm run data:ingest" first.`);
  }

  const { generatedAt, candidates } = JSON.parse(readFileSync(CANDIDATES_PATH, "utf8"));
  const credits = new Set([
    "Website details: Wikidata (CC0)",
    "Directory data: Curlie.org (CC BY 3.0)",
    "Popularity rank: Majestic Million (CC BY 3.0)",
  ]);

  const pool = [];
  let heldForLicense = 0;
  let heldForRank = 0;
  let heldForTaxonomy = 0;

  for (const cand of candidates) {
    if (!isCommerciallyCleared(cand.sources)) {
      heldForLicense += 1;
      continue;
    }
    const isSeedUrl = (cand.sources ?? []).some((s) => s.name === "url_catalog");
    const effectiveRank = Number.isFinite(cand.rank) ? cand.rank : isSeedUrl ? 499_999 : null;
    if (!isSeedUrl && (!Number.isFinite(effectiveRank) || effectiveRank > rankLimit)) {
      heldForRank += 1;
      continue;
    }

    const categories = cand.categories ?? [];
    let activities = cand.activities ?? [];
    if (activities.length === 0 && categories.length > 0) {
      activities = CATEGORY_DEFAULT_ACTIVITIES[categories[0]] ?? ["fun"];
    }
    if (activities.length === 0 && categories.length === 0) {
      heldForTaxonomy += 1;
      continue;
    }

    const primaryCleared = cand.sources.find(
      (s) => s.commercialUseAllowed === true && s.licenseReviewStatus === "approved"
    );
    if (primaryCleared?.attribution) credits.add(primaryCleared.attribution);

    pool.push({
      id: primaryCleared?.recordId ?? cand.domain,
      name: cand.name,
      domain: cand.domain,
      url: cand.url,
      summary: cand.description || `Listed via ${primaryCleared?.name ?? "open data"}.`,
      activities,
      categories,
      countries: cand.countries ?? [],
      rank: effectiveRank ?? 999_999,
    });
  }

  pool.sort((a, b) => a.rank - b.rank);

  // Keep balanced top-ranked items across all categories so every category has rich listings.
  const perCategoryCount = new Map();
  const kept = [];
  for (const item of pool) {
    const primaryCat = item.categories[0] ?? "(uncategorized)";
    const current = perCategoryCount.get(primaryCat) ?? 0;
    if (current >= maxPerCategory) continue;
    perCategoryCount.set(primaryCat, current + 1);
    kept.push(item);
  }

  mkdirSync("data/seed", { recursive: true });
  writeFileSync(
    OUT_PATH,
    JSON.stringify(
      {
        retrieved: (generatedAt ?? new Date().toISOString()).slice(0, 10),
        linksChecked: false,
        credits: [...credits],
        listings: kept,
      },
      null,
      1
    ) + "\n"
  );

  return {
    published: kept.length,
    heldForLicense,
    heldForRank,
    heldForTaxonomy,
    byCategory: Object.fromEntries(perCategoryCount),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rankArg = process.argv.find((a) => a.startsWith("--rank-limit="));
  const rankLimit = rankArg ? Number(rankArg.split("=")[1]) : 500_000;
  console.log(publishSeed({ rankLimit }));
}
