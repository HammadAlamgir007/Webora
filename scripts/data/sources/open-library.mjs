/**
 * Open Library dump adapter (uses local dump extracts under `data/raw/open-library/`).
 * Never hammers Open Library's live API for bulk commercial ingestion.
 */
import { createReadStream, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";

export const OPEN_LIBRARY_DIR = "data/raw/open-library";

export async function collectOpenLibrary({ maxRecords = 2000 } = {}) {
  if (!existsSync(OPEN_LIBRARY_DIR)) {
    return { source: "open_library", status: "skipped", reason: "no raw directory", records: [] };
  }

  const files = readdirSync(OPEN_LIBRARY_DIR).filter((f) => f.endsWith(".txt") || f.endsWith(".jsonl"));
  if (files.length === 0) {
    return { source: "open_library", status: "skipped", reason: "no dump extracts found", records: [] };
  }

  const records = [];
  for (const file of files) {
    const lines = createInterface({ input: createReadStream(join(OPEN_LIBRARY_DIR, file)), crlfDelay: Infinity });
    for await (const line of lines) {
      if (records.length >= maxRecords) break;
      const parts = line.split("\t");
      const jsonStr = parts.length >= 5 ? parts[4] : line;
      let doc;
      try {
        doc = JSON.parse(jsonStr);
      } catch {
        continue;
      }
      const links = Array.isArray(doc.links) ? doc.links : [];
      const officialUrl = links.find((l) => typeof l?.url === "string" && l.url.startsWith("https://"))?.url;
      if (!officialUrl || !doc.name && !doc.title) continue;

      records.push({
        sourceName: "open_library",
        recordId: String(doc.key ?? officialUrl),
        sourceUrl: doc.key ? `https://openlibrary.org${doc.key}` : null,
        name: doc.name ?? doc.title,
        description: typeof doc.bio === "string" ? doc.bio : doc.bio?.value ?? "Open Library reading resource",
        website: officialUrl,
        activities: ["books", "learning"],
        categories: ["education-learning"],
        tags: ["open-library"],
      });
    }
  }

  return { source: "open_library", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await collectOpenLibrary();
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
