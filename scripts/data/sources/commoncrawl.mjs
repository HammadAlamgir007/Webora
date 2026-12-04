/**
 * Common Crawl URL index adapter.
 * Reads local JSONL files under `data/raw/commoncrawl/` or queries the CDX index API
 * when `--fetch` is supplied (metadata/URL discovery only; never copies page contents).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { formatNameFromDomain, normalizeUrl } from "../normalize/normalize-domain.mjs";
import { fetchWithRetry } from "./http.mjs";

export const COMMONCRAWL_DIR = "data/raw/commoncrawl";

export async function fetchCommonCrawlIndex({
  indexId = "CC-MAIN-2026-47",
  pattern = "*.org/*",
  limit = 200,
} = {}) {
  const url = `https://index.commoncrawl.org/${indexId}-index?url=${encodeURIComponent(
    pattern
  )}&output=json&limit=${limit}`;
  const response = await fetchWithRetry(url, {}, { retries: 1, timeoutMs: 25_000 });
  const text = await response.text();
  mkdirSync(COMMONCRAWL_DIR, { recursive: true });
  const filePath = join(COMMONCRAWL_DIR, `${indexId}.jsonl`);
  writeFileSync(filePath, text);
  return filePath;
}

export async function collectCommonCrawl({ fetchRemote = false } = {}) {
  if (fetchRemote) {
    await fetchCommonCrawlIndex();
  }
  if (!existsSync(COMMONCRAWL_DIR)) {
    return { source: "commoncrawl", status: "skipped", reason: "no raw directory", records: [] };
  }

  const files = readdirSync(COMMONCRAWL_DIR).filter((f) => f.endsWith(".jsonl"));
  if (files.length === 0) {
    return { source: "commoncrawl", status: "skipped", reason: "no jsonl files", records: [] };
  }

  const seenDomains = new Set();
  const records = [];
  for (const file of files) {
    const lines = readFileSync(join(COMMONCRAWL_DIR, file), "utf8").split(/\r?\n/);
    for (const line of lines) {
      if (!line.trim()) continue;
      let entry;
      try {
        entry = JSON.parse(line);
      } catch {
        continue;
      }
      if (entry.status && String(entry.status) !== "200") continue;
      const parsed = normalizeUrl(entry.url);
      if (!parsed || seenDomains.has(parsed.domain)) continue;
      seenDomains.add(parsed.domain);

      records.push({
        sourceName: "commoncrawl",
        recordId: `${entry.urlkey ?? parsed.domain}`,
        name: formatNameFromDomain(parsed.domain),
        description: "",
        website: parsed.originUrl,
        tags: ["commoncrawl-index", ...(entry.languages ? [entry.languages] : [])],
      });
    }
  }

  return { source: "commoncrawl", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectCommonCrawl({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
