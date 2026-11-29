/**
 * Fetches websites of selected types from Wikidata (data licensed CC0).
 *
 *   npm run data:wikidata
 *
 * At most 450 websites per type, so under 5,000 in total. Entries marked as
 * dissolved or discontinued are left out.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "data/raw/wikidata";
const PER_TYPE = 450;

/** Wikidata class id to the Webora activity it feeds. */
const TYPES = {
  Q59152282: { label: "video streaming service", activity: "movies" },
  Q1668022: { label: "online bookshop", activity: "books" },
  Q212805: { label: "digital library", activity: "books" },
  Q3390477: { label: "online marketplace", activity: "shopping" },
  Q4382945: { label: "online shop", activity: "shopping" },
  Q559856: { label: "online video platform", activity: "streaming" },
  Q15590336: { label: "music streaming service", activity: "streaming" },
  Q28754053: { label: "educational website", activity: "learning" },
};

const query = (type) => `
SELECT ?item ?itemLabel ?itemDescription ?website ?countryCode WHERE {
  {
    SELECT ?item ?website WHERE {
      ?item wdt:P31 wd:${type}; wdt:P856 ?website.
      FILTER NOT EXISTS { ?item wdt:P576 [] }
      FILTER NOT EXISTS { ?item wdt:P2669 [] }
    } LIMIT ${PER_TYPE}
  }
  OPTIONAL { ?item wdt:P17 ?country. ?country wdt:P297 ?countryCode. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Waits as long as the server asks, then tries again, up to three times. */
async function ask(sparql) {
  for (let attempt = 1; ; attempt += 1) {
    const response = await fetch("https://query.wikidata.org/sparql", {
      method: "POST",
      headers: {
        accept: "application/sparql-results+json",
        "content-type": "application/x-www-form-urlencoded",
        "user-agent": "webora-data-import/0.1",
      },
      body: new URLSearchParams({ query: sparql }),
      signal: AbortSignal.timeout(90_000),
    });
    if (response.ok) return (await response.json()).results.bindings;
    const wait = Number(response.headers.get("retry-after")) || 30;
    if (response.status !== 429 || attempt >= 3 || wait > 120) {
      throw new Error(`Wikidata answered ${response.status} (retry after ${wait}s)`);
    }
    await pause(wait * 1000);
  }
}

const sites = new Map();
for (const [type, { label, activity }] of Object.entries(TYPES)) {
  const rows = await ask(query(type));
  for (const row of rows) {
    const id = row.item.value.split("/").pop();
    const site = sites.get(id) ?? {
      id,
      name: row.itemLabel?.value ?? "",
      description: row.itemDescription?.value ?? "",
      website: row.website.value,
      countries: [],
      types: [],
      activities: [],
    };
    const country = row.countryCode?.value.toLowerCase();
    if (country && !site.countries.includes(country)) site.countries.push(country);
    if (!site.types.includes(label)) site.types.push(label);
    if (!site.activities.includes(activity)) site.activities.push(activity);
    sites.set(id, site);
  }
  console.log(`${label}: ${new Set(rows.map((r) => r.item.value)).size}`);
  await pause(2000);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(
  `${OUT_DIR}/websites.json`,
  JSON.stringify({ fetched: new Date().toISOString(), license: "CC0-1.0", sites: [...sites.values()] }, null, 1) + "\n"
);
console.log(`saved ${sites.size} websites to ${OUT_DIR}/websites.json`);
