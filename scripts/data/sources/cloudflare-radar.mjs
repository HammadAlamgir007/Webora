/**
 * Cloudflare Radar domain ranking adapter.
 * Uses `CLOUDFLARE_API_TOKEN` when `--fetch` is passed, or reads `data/raw/cloudflare/domains.json`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { formatNameFromDomain } from "../normalize/normalize-domain.mjs";
import { fetchWithRetry } from "./http.mjs";

export const CLOUDFLARE_RAW_PATH = "data/raw/cloudflare/domains.json";

export async function fetchCloudflareRadar({ limit = 1000 } = {}) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) {
    throw new Error("CLOUDFLARE_API_TOKEN is not set");
  }
  const response = await fetchWithRetry(
    `https://api.cloudflare.com/client/v4/radar/ranking/top?name=top&limit=${limit}`,
    { headers: { Authorization: `Bearer ${token}` } },
    { retries: 1, timeoutMs: 20_000 }
  );
  const data = await response.json();
  const payload = { fetched: new Date().toISOString(), result: data.result ?? {} };
  mkdirSync("data/raw/cloudflare", { recursive: true });
  writeFileSync(CLOUDFLARE_RAW_PATH, JSON.stringify(payload, null, 1) + "\n");
  return payload;
}

export async function collectCloudflareRadar({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote) {
    payload = await fetchCloudflareRadar();
  } else if (existsSync(CLOUDFLARE_RAW_PATH)) {
    payload = JSON.parse(readFileSync(CLOUDFLARE_RAW_PATH, "utf8"));
  } else {
    return { source: "cloudflare_radar", status: "skipped", reason: "no raw file", records: [] };
  }

  const list = payload.result?.top_0 ?? payload.domains ?? [];
  const retrievedAt = payload.fetched ?? new Date().toISOString();
  const records = list
    .filter((item) => item?.domain)
    .map((item) => ({
      sourceName: "cloudflare_radar",
      recordId: `${item.rank ?? "0"}:${item.domain}`,
      name: formatNameFromDomain(String(item.domain).toLowerCase()),
      description: "",
      website: `https://${String(item.domain).toLowerCase()}/`,
      rank: Number(item.rank) || null,
      tags: ["cloudflare-radar"],
      retrievedAt,
    }));

  return { source: "cloudflare_radar", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectCloudflareRadar({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
