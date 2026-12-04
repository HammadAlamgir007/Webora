/**
 * Publishes commercially cleared, ranked candidates from `data/processed/candidates.json`
 * into `data/seed/open-listings.json`, preserving full compatibility with `src/server/listings.ts`
 * and `scripts/supabase/make-seed.mjs`.
 *
 *   npm run data:publish
 *   npm run data:publish -- --rank-limit=500000
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { isCommerciallyCleared } from "../sources/license-registry.mjs";

const CANDIDATES_PATH = "data/processed/candidates.json";
const OUT_PATH = "data/seed/open-listings.json";

export function publishSeed({ rankLimit = 500_000 } = {}) {
  if (!existsSync(CANDIDATES_PATH)) {
    throw new Error(`Missing ${CANDIDATES_PATH}. Run "npm run data:ingest" first.`);
  }

  const { generatedAt, candidates } = JSON.parse(readFileSync(CANDIDATES_PATH, "utf8"));
  const credits = new Set([
    "Website details: Wikidata (CC0)",
    "Popularity rank: Majestic Million (CC BY 3.0)",
  ]);

  const kept = [];
  let heldForLicense = 0;
  let heldForRank = 0;
  let heldForActivity = 0;

  for (const cand of candidates) {
    if (!isCommerciallyCleared(cand.sources)) {
      heldForLicense += 1;
      continue;
    }
    if (!Number.isFinite(cand.rank) || cand.rank > rankLimit) {
      heldForRank += 1;
      continue;
    }
    if (!cand.activities || cand.activities.length === 0) {
      heldForActivity += 1;
      continue;
    }

    const primaryCleared = cand.sources.find(
      (s) => s.commercialUseAllowed === true && s.licenseReviewStatus === "approved"
    );
    if (primaryCleared?.attribution) credits.add(primaryCleared.attribution);

    kept.push({
      id: primaryCleared?.recordId ?? cand.domain,
      name: cand.name,
      domain: cand.domain,
      url: cand.url,
      summary: cand.description || `Listed via ${primaryCleared?.name ?? "open data"}.`,
      activities: cand.activities,
      categories: cand.categories ?? [],
      countries: cand.countries ?? [],
      rank: cand.rank,
    });
  }

  kept.sort((a, b) => a.rank - b.rank);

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
    heldForActivity,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rankArg = process.argv.find((a) => a.startsWith("--rank-limit="));
  const rankLimit = rankArg ? Number(rankArg.split("=")[1]) : 500_000;
  console.log(publishSeed({ rankLimit }));
}
