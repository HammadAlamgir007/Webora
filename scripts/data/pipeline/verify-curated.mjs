/**
 * Live internet URL verification & metadata audit script for curated catalogs.
 * Uses Webora's SSRF-safe HTTP metadata fetcher to verify live HTTPS reachability,
 * extract actual page titles and descriptions, and catch broken/dead URLs before publish.
 *
 *   node scripts/data/pipeline/verify-curated.mjs
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inspectPublicUrl } from "../enrichment/fetch-metadata.mjs";

const SRC_FILES = [
  "src/data/categories-deep-catalog.ts",
];

function extractUrls(filePath) {
  const src = readFileSync(resolve(filePath), "utf8");
  const list = [];
  for (const m of src.matchAll(/slug:\s*"([^"]+)"[\s\S]{0,160}?url:\s*"([^"]+)"/g)) {
    list.push({ slug: m[1], url: m[2] });
  }
  return list;
}

const targets = SRC_FILES.flatMap(extractUrls);
console.log(`Verifying ${targets.length} live curated URLs...`);

const CONCURRENCY = 10;
const results = [];
let idx = 0;

async function worker() {
  while (idx < targets.length) {
    const current = targets[idx++];
    const res = await inspectPublicUrl(current.url, { timeoutMs: 15000 });
    results.push({ ...current, ...res });
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const reachable = results.filter((r) => r.availabilityStatus === "available");
const transient = results.filter((r) => r.availabilityStatus === "transient_error");
const unreachable = results.filter(
  (r) => r.availabilityStatus !== "available" && r.availabilityStatus !== "transient_error"
);

console.log(
  JSON.stringify(
    {
      checked: results.length,
      available: reachable.length,
      transientBotProtected: transient.length,
      unreachable: unreachable.length,
    },
    null,
    2
  )
);

if (transient.length > 0) {
  console.log(
    "Transient/WAF (403/429/etc., site exists):",
    transient.map((t) => `${t.slug}(${t.httpStatus})`).join(", ")
  );
}
if (unreachable.length > 0) {
  console.log(
    "FAILED/UNREACHABLE:",
    unreachable.map((u) => `${u.slug}[${u.url}]->${u.availabilityStatus}(${u.httpStatus ?? u.error})`).join(", ")
  );
  process.exitCode = 1;
}
