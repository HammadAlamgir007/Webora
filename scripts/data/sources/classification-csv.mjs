/**
 * Local Website Classification CSV adapter (`data/raw/website_classification.csv`).
 * Filters out Adult entries and maps dataset categories to Webora activities & categories.
 */
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseCsv } from "../csv.mjs";
import { formatNameFromDomain, normalizeUrl } from "../normalize/normalize-domain.mjs";

export const CLASSIFICATION_RAW_PATH = "data/raw/website_classification.csv";

const LABEL_MAP = {
  Education: { activities: ["learning"], categories: ["education-learning"] },
  "Computers and Technology": { activities: ["coding"], categories: ["developer-tooling"] },
  "Streaming Services": { activities: ["streaming", "movies"], categories: ["media-video-production"] },
  Sports: { activities: ["sports"], categories: [] },
  "E-Commerce": { activities: ["shopping"], categories: [] },
  Games: { activities: ["games"], categories: [] },
  Photography: { activities: ["fun"], categories: ["design-typography"] },
  "Business/Corporate": { activities: ["documents"], categories: ["business-ledger"] },
  News: { activities: [], categories: [] },
  Travel: { activities: [], categories: [] },
  Food: { activities: [], categories: [] },
  "Health and Fitness": { activities: [], categories: [] },
  "Law and Government": { activities: [], categories: [] },
  "Social Networking and Messaging": { activities: [], categories: [] },
  Forums: { activities: [], categories: [] },
};

export async function collectClassificationCsv() {
  if (!existsSync(CLASSIFICATION_RAW_PATH)) {
    return { source: "classification_csv", status: "skipped", reason: "no raw file", records: [] };
  }

  const rows = parseCsv(readFileSync(CLASSIFICATION_RAW_PATH, "utf8"));
  const records = [];
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const label = (row.Category ?? "").trim();
    if (!label || label === "Adult") continue;
    const mapping = LABEL_MAP[label];
    if (!mapping) continue;
    const parsed = normalizeUrl(row.website_url);
    if (!parsed) continue;

    records.push({
      sourceName: "classification_csv",
      recordId: `csv-${i}`,
      name: formatNameFromDomain(parsed.domain),
      description: `${label} website (${parsed.domain})`,
      website: parsed.originUrl,
      activities: mapping.activities,
      categories: mapping.categories,
      tags: [label.toLowerCase()],
    });
  }

  return { source: "classification_csv", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await collectClassificationCsv();
  console.log({ source: result.source, status: result.status, count: result.records.length });
}
