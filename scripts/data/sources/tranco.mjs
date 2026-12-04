/**
 * Tranco domain ranking adapter.
 * Reads `data/raw/tranco/domains.csv` (format: `rank,domain`).
 * Commercial redistribution requires reviewing Tranco's current provider terms, so
 * records remain `commercialUseAllowed: null` until explicitly cleared.
 */
import { createReadStream, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";
import { formatNameFromDomain } from "../normalize/normalize-domain.mjs";
import { fetchWithRetry } from "./http.mjs";

export const TRANCO_RAW_PATH = "data/raw/tranco/domains.csv";

export async function fetchTrancoTopCsv({ limit = 50_000 } = {}) {
  const response = await fetchWithRetry("https://tranco-list.eu/top-1m.csv.zip", {}, { retries: 1, timeoutMs: 30_000 });
  if (!response.ok) throw new Error(`Tranco download returned ${response.status}`);
  // Note: zipped CSV requires unzip; API list metadata is preferred if fetching directly.
  mkdirSync("data/raw/tranco", { recursive: true });
  const buf = Buffer.from(await response.arrayBuffer());
  writeFileSync("data/raw/tranco/top-1m.csv.zip", buf);
  return { downloadedBytes: buf.length, limit };
}

export async function collectTranco({ maxRank = 50_000 } = {}) {
  if (!existsSync(TRANCO_RAW_PATH)) {
    return {
      source: "tranco",
      status: "skipped",
      reason: `missing ${TRANCO_RAW_PATH} (download CSV after license review)`,
      records: [],
    };
  }

  const records = [];
  const lines = createInterface({ input: createReadStream(TRANCO_RAW_PATH), crlfDelay: Infinity });
  for await (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.toLowerCase().startsWith("rank,")) continue;
    const [rawRank, rawDomain] = trimmed.replaceAll('"', "").split(",");
    const rank = Number(rawRank);
    const domain = rawDomain?.trim().toLowerCase();
    if (!Number.isFinite(rank) || rank <= 0 || rank > maxRank || !domain) continue;

    records.push({
      sourceName: "tranco",
      recordId: `${rank}:${domain}`,
      name: formatNameFromDomain(domain),
      description: "",
      website: `https://${domain}/`,
      rank,
      tags: ["tranco-ranked"],
    });
  }

  return { source: "tranco", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await collectTranco();
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
