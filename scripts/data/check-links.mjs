/**
 * Requests every listed website once and reports the ones that do not answer.
 *
 *   npm run data:links
 *
 * A reachable link says nothing about price or content; a person checks those.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { PLACES } from "../../src/data/places.ts";
import { toCsv } from "./csv.mjs";

const OUT_DIR = "data/processed";
const PARALLEL = 8;

async function check(place) {
  try {
    const response = await fetch(place.url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; link-check/1.0)", accept: "text/html" },
    });
    await response.body?.cancel();
    const { status } = response;
    // 401, 403 and 429 usually mean the site refuses scripts, not that it is gone.
    const result = response.ok ? "ok" : [401, 403, 429].includes(status) ? "blocked" : "failed";
    return { name: place.name, url: place.url, status, result, final_url: response.url };
  } catch (error) {
    const status = error.cause?.code ?? error.name;
    return { name: place.name, url: place.url, status, result: "failed", final_url: "" };
  }
}

const results = [];
const queue = [...PLACES];
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    for (let place = queue.shift(); place; place = queue.shift()) {
      results.push(await check(place));
    }
  })
);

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
