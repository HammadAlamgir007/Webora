/**
 * Builds the human review queue from the downloaded datasets.
 *
 *   npm run data:candidates
 *   npm run data:candidates -- <classification.csv> <ranks.csv>
 *
 * Output in data/processed is regenerated on every run, so do not edit it.
 * Nothing here marks a website as verified; only a person can do that.
 */
import { createReadStream, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { parseCsv, toCsv } from "./csv.mjs";
import { isCandidate } from "./quality-filter.mjs";

const [
  classifiedPath = "data/raw/website_classification.csv",
  ranksPath = "top-1m.csv",
] = process.argv.slice(2);
const OUT_DIR = "data/processed";

/** Dataset label to Webora category. "new:" means the site has no such category yet. */
const CATEGORY_MAP = {
  Education: "education-learning",
  "Business/Corporate": "business-ledger",
  "Computers and Technology": "developer-tooling",
  Photography: "design-typography",
  "Streaming Services": "media-video-production",
  "E-Commerce": "new:shopping",
  Travel: "new:travel",
  News: "new:news",
  "Health and Fitness": "new:health",
  Food: "new:food",
  Games: "new:games",
  Sports: "new:sports",
  "Law and Government": "new:government",
  "Social Networking and Messaging": "new:community",
  Forums: "new:community",
};
const BLOCKED_LABELS = new Set(["Adult"]);
const DOMAIN = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]+)$/;

/** Columns follow the data model; empty ones are for the reviewer to fill in. */
const COLUMNS = [
  "status", "domain", "url", "name", "category", "dataset_category",
  "popularity_rank", "linking_domains", "keep_reason", "description",
  "features", "pricing", "free_plan", "platforms", "best_for",
  "alternatives", "privacy_notes", "last_verified", "reviewer",
];

function readHost(value) {
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`);
    return {
      domain: url.hostname.toLowerCase().replace(/^www\./, ""),
      deepLink: url.pathname !== "/" || url.search !== "",
    };
  } catch {
    return null;
  }
}

/** One entry per domain, however many rows the dataset has for it. */
function groupByDomain(rows) {
  const sites = new Map();
  let invalid = 0;
  for (const row of rows) {
    const host = readHost(row.website_url.trim());
    if (!host || !DOMAIN.test(host.domain)) {
      invalid += 1;
      continue;
    }
    const site = sites.get(host.domain) ?? { labels: new Set(), deepLink: true };
    site.labels.add(row.Category.trim());
    site.deepLink = site.deepLink && host.deepLink;
    sites.set(host.domain, site);
  }
  return { sites, invalid };
}

/** Streams the ranking file and keeps only the domains we asked about. */
async function readRanks(path, wanted) {
  const found = new Map();
  let header = null;
  const lines = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  for await (const line of lines) {
    const [rank, domain, linking] = line.replaceAll('"', "").split(",");
    if (header === null) {
      header = line.replaceAll('"', "");
      if (header !== "rank,domain,linking_domains") {
        throw new Error(`${path} must have the columns rank, domain, linking_domains`);
      }
    } else if (wanted.has(domain)) {
      found.set(domain, { rank: Number(rank), linkingDomains: Number(linking) });
    }
  }
  return found;
}

function countBy(items, key) {
  const counts = {};
  for (const item of items) counts[item[key]] = (counts[item[key]] ?? 0) + 1;
  return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]));
}

const rows = parseCsv(readFileSync(classifiedPath, "utf8"));
const { sites, invalid } = groupByDomain(rows);
const ranks = await readRanks(ranksPath, sites);

let blocked = 0;
const kept = [];
const dropped = [];

for (const [domain, site] of sites) {
  const labels = [...site.labels];
  if (labels.some((label) => BLOCKED_LABELS.has(label))) {
    blocked += 1;
    continue;
  }
  const popularity = ranks.get(domain);
  const record = {
    domain,
    category: CATEGORY_MAP[labels[0]] ?? "new:other",
    rank: popularity?.rank ?? null,
    linkingDomains: popularity?.linkingDomains ?? null,
    deepLink: site.deepLink,
  };
  const { keep, reason } = isCandidate(record);
  if (!keep) {
    dropped.push({ reason });
    continue;
  }
  kept.push({
    status: "candidate",
    domain,
    url: `https://${domain}/`,
    category: record.category,
    dataset_category: labels.join(" | "),
    popularity_rank: record.rank,
    linking_domains: record.linkingDomains,
    keep_reason: reason,
  });
}

kept.sort((a, b) => (a.popularity_rank ?? Infinity) - (b.popularity_rank ?? Infinity));

const summary = {
  datasetRows: rows.length,
  uniqueDomains: sites.size,
  invalidRows: invalid,
  blockedDomains: blocked,
  foundInRanking: [...sites.keys()].filter((domain) => ranks.has(domain)).length,
  candidates: kept.length,
  droppedByReason: countBy(dropped, "reason"),
  candidatesByCategory: countBy(kept, "category"),
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/candidates.csv`, toCsv(COLUMNS, kept));
writeFileSync(`${OUT_DIR}/summary.json`, JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
