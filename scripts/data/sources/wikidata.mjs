/**
 * Wikidata source adapter (CC0-1.0).
 * Reads cached `data/raw/wikidata/websites.json` by default or refreshes via SPARQL when `--fetch` is passed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fetchWithRetry, pause } from "./http.mjs";

export const WIKIDATA_RAW_PATH = "data/raw/wikidata/websites.json";

export const WIKIDATA_TYPES = {
  Q59152282: { label: "video streaming service", activity: "movies" },
  Q1668022: { label: "online bookshop", activity: "books" },
  Q212805: { label: "digital library", activity: "books" },
  Q3390477: { label: "online marketplace", activity: "shopping" },
  Q4382945: { label: "online shop", activity: "shopping" },
  Q559856: { label: "online video platform", activity: "streaming" },
  Q15590336: { label: "music streaming service", activity: "streaming" },
  Q28754053: { label: "educational website", activity: "learning" },
  Q189210: { label: "web application", activity: "coding" },
  Q166142: { label: "application software", activity: "coding" },
  Q17155032: { label: "software framework", activity: "coding" },
  Q193424: { label: "word processor", activity: "documents" },
  Q80006: { label: "spreadsheet", activity: "documents" },
  Q752783: { label: "online game", activity: "games" },
  Q17232649: { label: "news website", activity: "fun" },
  Q11032: { label: "daily newspaper", activity: "fun" },
  Q1762059: { label: "web search engine", activity: "privacy" },
  Q13433827: { label: "online encyclopedia", activity: "learning" },
};

const buildSparql = (type, limit = 450) => `
SELECT ?item ?itemLabel ?itemDescription ?website ?countryCode WHERE {
  {
    SELECT ?item ?website WHERE {
      ?item wdt:P31 wd:${type}; wdt:P856 ?website.
      FILTER NOT EXISTS { ?item wdt:P576 [] }
      FILTER NOT EXISTS { ?item wdt:P2669 [] }
    } LIMIT ${limit}
  }
  OPTIONAL { ?item wdt:P17 ?country. ?country wdt:P297 ?countryCode. }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}`;

export async function fetchWikidataRaw({ perType = 450 } = {}) {
  const sites = new Map();
  for (const [type, { label, activity }] of Object.entries(WIKIDATA_TYPES)) {
    const response = await fetchWithRetry(
      "https://query.wikidata.org/sparql",
      {
        method: "POST",
        headers: {
          accept: "application/sparql-results+json",
          "content-type": "application/x-www-form-urlencoded",
          "user-agent": "WeboraDataImporter/1.0 (https://webora.org)",
        },
        body: new URLSearchParams({ query: buildSparql(type, perType) }),
      },
      { retries: 2, timeoutMs: 45_000 }
    );
    const rows = (await response.json()).results.bindings;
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
      const country = row.countryCode?.value?.toLowerCase();
      if (country && !site.countries.includes(country)) site.countries.push(country);
      if (!site.types.includes(label)) site.types.push(label);
      if (!site.activities.includes(activity)) site.activities.push(activity);
      sites.set(id, site);
    }
    await pause(1500);
  }

  const payload = {
    fetched: new Date().toISOString(),
    license: "CC0-1.0",
    sites: [...sites.values()],
  };
  mkdirSync("data/raw/wikidata", { recursive: true });
  writeFileSync(WIKIDATA_RAW_PATH, JSON.stringify(payload, null, 1) + "\n");
  return payload;
}

export async function collectWikidata({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote || !existsSync(WIKIDATA_RAW_PATH)) {
    if (!fetchRemote && !existsSync(WIKIDATA_RAW_PATH)) {
      return { source: "wikidata", status: "skipped", reason: "no raw file", records: [] };
    }
    payload = await fetchWikidataRaw();
  } else {
    payload = JSON.parse(readFileSync(WIKIDATA_RAW_PATH, "utf8"));
  }

  const retrievedAt = payload.fetched ?? new Date().toISOString();
  const records = (payload.sites ?? []).map((site) => ({
    sourceName: "wikidata",
    recordId: site.id,
    sourceUrl: `https://www.wikidata.org/wiki/${site.id}`,
    name: site.name,
    description: site.description,
    website: site.website,
    countries: site.countries ?? [],
    activities: site.activities ?? [],
    tags: site.types ?? [],
    retrievedAt,
  }));

  return { source: "wikidata", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectWikidata({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
