/**
 * OpenAlex academic & research sources adapter (CC0-1.0).
 * Reads `data/raw/openalex/sources.json` by default or fetches scoped sources when `--fetch` is passed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fetchWithRetry, pause } from "./http.mjs";

export const OPENALEX_RAW_PATH = "data/raw/openalex/sources.json";

const DEFAULT_QUERIES = ["computer science", "open access", "education", "cybersecurity"];

export async function fetchOpenAlexSources({ perPage = 100 } = {}) {
  const apiKey = process.env.OPENALEX_API_KEY;
  const byId = new Map();

  for (const term of DEFAULT_QUERIES) {
    const keyPart = apiKey ? `&api_key=${encodeURIComponent(apiKey)}` : "";
    const url = `https://api.openalex.org/sources?search=${encodeURIComponent(term)}&per_page=${perPage}${keyPart}`;
    const response = await fetchWithRetry(url, { headers: { "User-Agent": "WeboraDataImporter/1.0" } }, { retries: 1, timeoutMs: 20_000 });
    const data = await response.json();
    for (const item of data.results ?? []) {
      if (!item.homepage_url || !item.homepage_url.startsWith("https://")) continue;
      byId.set(item.id, {
        id: item.id,
        display_name: item.display_name,
        homepage_url: item.homepage_url,
        type: item.type,
        country_code: item.country_code?.toLowerCase() ?? null,
        is_oa: Boolean(item.is_oa),
        works_count: item.works_count ?? 0,
      });
    }
    await pause(500);
  }

  const payload = { fetched: new Date().toISOString(), license: "CC0-1.0", sources: [...byId.values()] };
  mkdirSync("data/raw/openalex", { recursive: true });
  writeFileSync(OPENALEX_RAW_PATH, JSON.stringify(payload, null, 1) + "\n");
  return payload;
}

export async function collectOpenAlex({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote) {
    payload = await fetchOpenAlexSources();
  } else if (existsSync(OPENALEX_RAW_PATH)) {
    payload = JSON.parse(readFileSync(OPENALEX_RAW_PATH, "utf8"));
  } else {
    return { source: "openalex", status: "skipped", reason: "no raw file (run with --fetch)", records: [] };
  }

  const retrievedAt = payload.fetched ?? new Date().toISOString();
  const records = (payload.sources ?? []).map((src) => ({
    sourceName: "openalex",
    recordId: src.id,
    sourceUrl: src.id,
    name: src.display_name,
    description: `${src.is_oa ? "Open-access " : ""}research ${src.type ?? "source"} indexed in OpenAlex.`,
    website: src.homepage_url,
    countries: src.country_code ? [src.country_code] : [],
    activities: ["learning", "books"],
    categories: ["education-learning"],
    tags: ["openalex", ...(src.is_oa ? ["open-access"] : []), ...(src.type ? [src.type] : [])],
    retrievedAt,
  }));

  return { source: "openalex", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectOpenAlex({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
