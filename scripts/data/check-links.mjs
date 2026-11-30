/**
 * Requests every curated website once and reports the ones that do not answer.
 *
 *   npm run data:links
 *
 * A reachable link says nothing about price or content; a person checks those.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { PLACES } from "../../src/data/places.ts";
import { checkUrl, inParallel } from "./check-url.mjs";
import { toCsv } from "./csv.mjs";

const OUT_DIR = "data/processed";

const results = await inParallel(PLACES, 8, async (place) => {
  const { status, result, finalUrl } = await checkUrl(place.url);
  return { name: place.name, url: place.url, status, result, final_url: finalUrl };
});

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(
  `${OUT_DIR}/link-check.csv`,
  toCsv(["result", "status", "name", "url", "final_url"], results)
);

const count = (kind) => results.filter((r) => r.result === kind).length;
console.log(`checked ${results.length}: ok ${count("ok")}, blocked ${count("blocked")}, failed ${count("failed")}`);
for (const r of results.filter((r) => r.result === "failed")) {
  console.log(`failed  ${r.name}  ${r.url}  ${r.status}`);
}
