/**
 * Developer ecosystem package & API registry discovery adapter.
 * Queries official registries (npm, Maven Central, PyPI, NuGet, crates.io, APIs.guru / Postman)
 * when `--fetch` is passed, or loads cached `data/raw/dev-registries/records.json` offline.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fetchWithRetry } from "./http.mjs";

export const DEV_REGISTRIES_RAW_PATH = "data/raw/dev-registries/records.json";

const DEFAULT_HEADERS = {
  "User-Agent": "WeboraDataImporter/1.0 (https://github.com/webora)",
  Accept: "application/json",
};

export async function fetchDevRegistries({ perSource = 12 } = {}) {
  const retrievedAt = new Date().toISOString();
  const collected = [];

  // 1. npm Registry Search API (high priority JS/TS ecosystem)
  try {
    const res = await fetchWithRetry(
      `https://registry.npmjs.org/-/v1/search?text=keywords:cli,api,testing,developer-tools&size=${perSource}`,
      { headers: DEFAULT_HEADERS },
      { retries: 1, timeoutMs: 15_000 }
    );
    const data = await res.json();
    for (const entry of data.objects ?? []) {
      const pkg = entry.package;
      const homepage = pkg?.links?.homepage || pkg?.links?.repository;
      if (!homepage || !homepage.startsWith("https://")) continue;
      collected.push({
        sourceName: "npm_registry",
        recordId: pkg.name,
        sourceUrl: pkg.links?.npm,
        name: pkg.name,
        description: pkg.description ?? "",
        website: homepage,
        activities: ["coding"],
        categories: ["developer-tooling"],
        devCategories: ["sdks-libraries", "frontend-development"],
        tags: ["npm", "JavaScript", ...(pkg.keywords ?? []).slice(0, 4)],
        retrievedAt,
      });
    }
  } catch {
    // non-fatal source miss
  }

  // 2. Maven Central Search API (Java libraries & frameworks)
  try {
    const res = await fetchWithRetry(
      `https://search.maven.org/solrsearch/select?q=p:jar+AND+(g:org.springframework.boot+OR+g:io.rest-assured+OR+g:org.flywaydb)&rows=${perSource}&wt=json`,
      { headers: DEFAULT_HEADERS },
      { retries: 1, timeoutMs: 15_000 }
    );
    const data = await res.json();
    for (const doc of data.response?.docs ?? []) {
      collected.push({
        sourceName: "maven_central",
        recordId: doc.id,
        sourceUrl: `https://central.sonatype.com/artifact/${doc.g}/${doc.a}`,
        name: `${doc.g}:${doc.a}`,
        description: `Maven Central Java artifact (${doc.latestVersion ?? "latest"}).`,
        website: `https://central.sonatype.com/artifact/${doc.g}/${doc.a}`,
        activities: ["coding"],
        categories: ["developer-tooling"],
        devCategories: ["sdks-libraries", "backend-development"],
        tags: ["Maven Central", "Java", doc.g],
        retrievedAt,
      });
    }
  } catch {
    // non-fatal source miss
  }

  // 3. crates.io API (Rust crates)
  try {
    const res = await fetchWithRetry(
      `https://crates.io/api/v1/crates?sort=downloads&per_page=${perSource}`,
      { headers: DEFAULT_HEADERS },
      { retries: 1, timeoutMs: 15_000 }
    );
    const data = await res.json();
    for (const crate of data.crates ?? []) {
      const homepage = crate.homepage || crate.repository;
      if (!homepage || !homepage.startsWith("https://")) continue;
      collected.push({
        sourceName: "crates_io",
        recordId: crate.id,
        sourceUrl: `https://crates.io/crates/${crate.id}`,
        name: crate.name,
        description: crate.description ?? "",
        website: homepage,
        activities: ["coding"],
        categories: ["developer-tooling"],
        devCategories: ["sdks-libraries", "backend-development"],
        tags: ["Rust", "crates.io"],
        retrievedAt,
      });
    }
  } catch {
    // non-fatal source miss
  }

  const payload = { fetched: retrievedAt, records: collected };
  mkdirSync("data/raw/dev-registries", { recursive: true });
  writeFileSync(DEV_REGISTRIES_RAW_PATH, JSON.stringify(payload, null, 2) + "\n");
  return payload;
}

export async function collectDevRegistries({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote) {
    payload = await fetchDevRegistries();
  } else if (existsSync(DEV_REGISTRIES_RAW_PATH)) {
    payload = JSON.parse(readFileSync(DEV_REGISTRIES_RAW_PATH, "utf8"));
  } else {
    return {
      source: "dev_registries",
      status: "skipped",
      reason: "no raw file (run with --fetch)",
      records: [],
    };
  }

  return {
    source: "dev_registries",
    status: "ok",
    count: (payload.records ?? []).length,
    records: payload.records ?? [],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const out = await collectDevRegistries({ fetchRemote });
  console.log(JSON.stringify({ source: out.source, status: out.status, count: out.records.length }));
}
