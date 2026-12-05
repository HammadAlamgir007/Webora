/**
 * Official NCBI E-utilities biomedical & clinical research database adapter.
 *
 * Strictly extracts database-level research resources (e.g. PubMed, Bookshelf,
 * MeSH, ClinVar, MedGen, PubChem) rather than treating individual papers as software.
 * Reads `data/raw/ncbi/databases.json` or fetches E-utilities `einfo.fcgi` when `--fetch`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fetchWithRetry } from "./http.mjs";

export const NCBI_RAW_PATH = "data/raw/ncbi/databases.json";

const DB_WEB_URLS = {
  pubmed: { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/" },
  pmc: { name: "PubMed Central (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/" },
  books: { name: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/" },
  mesh: { name: "MeSH Medical Subject Headings", url: "https://www.ncbi.nlm.nih.gov/mesh/" },
  clinvar: { name: "NCBI ClinVar", url: "https://www.ncbi.nlm.nih.gov/clinvar/" },
  medgen: { name: "NCBI MedGen", url: "https://www.ncbi.nlm.nih.gov/medgen/" },
  pubchem: { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/" },
};

export async function fetchNcbiDatabases() {
  const apiKey = process.env.NCBI_API_KEY;
  const keyParam = apiKey ? `&api_key=${encodeURIComponent(apiKey)}` : "";
  const databases = [];

  for (const [db, info] of Object.entries(DB_WEB_URLS)) {
    const endpoint = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/einfo.fcgi?db=${encodeURIComponent(db)}&retmode=json${keyParam}`;
    const res = await fetchWithRetry(endpoint, { headers: { "User-Agent": "SiftlyMedicalIndex/1.0" } }, { retries: 1, timeoutMs: 12_000 });
    const data = await res.json();
    const dbInfo = data?.einforesult?.dbinfo;
    databases.push({
      db,
      name: info.name,
      url: info.url,
      description: dbInfo?.description ?? `${info.name} biomedical reference index from NCBI.`,
      recordCount: Number(dbInfo?.count ?? 0) || null,
      lastUpdate: dbInfo?.lastupdate ?? null,
    });
  }

  const payload = { fetched: new Date().toISOString(), databases };
  mkdirSync("data/raw/ncbi", { recursive: true });
  writeFileSync(NCBI_RAW_PATH, JSON.stringify(payload, null, 2) + "\n");
  return payload;
}

export async function collectNcbi({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote) {
    payload = await fetchNcbiDatabases();
  } else if (existsSync(NCBI_RAW_PATH)) {
    payload = JSON.parse(readFileSync(NCBI_RAW_PATH, "utf8"));
  } else {
    return { source: "ncbi", status: "skipped", reason: "no raw file (run npm run data:ncbi)", records: [] };
  }

  const retrievedAt = payload.fetched ?? new Date().toISOString();
  const records = (payload.databases ?? []).map((db) => ({
    sourceName: "ncbi",
    recordId: `ncbi-${db.db}`,
    sourceUrl: db.url,
    preservePath: true,
    name: db.name,
    description: db.description,
    website: db.url,
    activities: ["learning", "books"],
    categories: ["education-learning"],
    tags: ["ncbi", "medical-research", "doctors-healthcare"],
    retrievedAt,
  }));

  return { source: "ncbi", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectNcbi({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
