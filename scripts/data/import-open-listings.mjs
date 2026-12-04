/**
 * Turns the downloaded open data into data/seed/open-listings.json, a file
 * reviewed in Git and uploaded to Supabase with `npm run supabase:seed`.
 *
 *   npm run data:import              (needs data/raw; checks every link)
 *   npm run data:import -- --offline (skips the link check)
 *
 * A website is kept only if it uses HTTPS, appears in the popularity ranking,
 * passes the blocklist, answers a request, and is not already curated.
 */
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { PLACES } from "../../src/data/places.ts";
import { checkUrl, inParallel } from "./check-url.mjs";
import { BLOCKED_DOMAINS, BLOCKED_TEXT, SHARED_HOSTS } from "./blocklist.mjs";
import { parseCsv } from "./csv.mjs";

const WIKIDATA = "data/raw/wikidata/websites.json";
const CLASSIFICATION_CSV = "data/raw/website_classification.csv";
const MAJESTIC = "data/raw/majestic/majestic_million.csv";
const OUT = "data/seed/open-listings.json";
const RANK_LIMIT = 500_000;

const CSV_CATEGORY_ACTIVITIES = {
  Education: ["learning"],
  "Computers and Technology": ["coding"],
  "Streaming Services": ["streaming", "movies"],
  Sports: ["sports"],
  "E-Commerce": ["shopping"],
  Games: ["games"],
  Photography: ["fun"],
  "Business/Corporate": ["documents"],
};

const offline = process.argv.includes("--offline");
const skipped = {};
const skip = (reason) => {
  skipped[reason] = (skipped[reason] ?? 0) + 1;
};

async function readRanks(wanted) {
  const ranks = new Map();
  const lines = createInterface({ input: createReadStream(MAJESTIC), crlfDelay: Infinity });
  for await (const line of lines) {
    const [rank, , domain] = line.split(",");
    if (wanted.has(domain)) ranks.set(domain, Number(rank));
  }
  return ranks;
}

function readAddress(value) {
  try {
    const url = new URL(value);
    return { url, domain: url.hostname.toLowerCase().replace(/^www\./, "") };
  } catch {
    return null;
  }
}

const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function nameFromDomain(domain) {
  const label = domain.split(".")[0] ?? domain;
  return label
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => sentence(part))
    .join(" ");
}

function readClassificationSites() {
  if (!existsSync(CLASSIFICATION_CSV)) return [];
  const rows = parseCsv(readFileSync(CLASSIFICATION_CSV, "utf8"));
  const items = [];
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const activities = CSV_CATEGORY_ACTIVITIES[row.Category];
    if (!activities || !row.website_url) continue;
    const parsed = readAddress(row.website_url);
    if (!parsed) continue;
    items.push({
      id: `csv-${i}`,
      name: nameFromDomain(parsed.domain),
      description: `${row.Category} resource (${parsed.domain})`,
      website: `${parsed.url.protocol}//${parsed.url.host}`,
      countries: [],
      types: [row.Category],
      activities,
    });
  }
  return items;
}

const source = JSON.parse(readFileSync(WIKIDATA, "utf8"));
const rawSites = [...source.sites, ...readClassificationSites()];
const addresses = rawSites.map((site) => ({ site, address: readAddress(site.website) }));
const ranks = await readRanks(new Set(addresses.map((a) => a.address?.domain)));
const curated = new Set(PLACES.map((place) => place.domain));

const kept = new Map();
for (const { site, address } of addresses) {
  if (!address || address.url.protocol !== "https:") { skip("not an https address"); continue; }
  const { url, domain } = address;
  const rank = ranks.get(domain);
  if (!rank || rank > RANK_LIMIT) { skip("not popular enough"); continue; }
  if (curated.has(domain)) { skip("already curated"); continue; }
  if (BLOCKED_DOMAINS.has(domain) || BLOCKED_TEXT.test(`${site.name} ${site.description} ${domain}`)) {
    skip("blocked");
    continue;
  }
  if (/^Q\d+$/.test(site.name) || !site.name) { skip("no name"); continue; }
  if (SHARED_HOSTS.has(domain) && url.pathname.replace(/\/$/, "") !== "") { skip("page on a shared host"); continue; }
  if (kept.has(domain)) { skip("duplicate domain"); continue; }

  kept.set(domain, {
    id: site.id,
    name: site.name,
    domain,
    url: url.href,
    summary: site.description ? sentence(site.description) : `Listed on Wikidata as a ${site.types[0]}.`,
    activities: site.activities,
    countries: site.countries,
    rank,
  });
}

let listings = [...kept.values()].sort((a, b) => a.rank - b.rank);

if (!offline) {
  console.log(`checking ${listings.length} links…`);
  const checks = await inParallel(listings, 10, (listing) => checkUrl(listing.url));
  listings = listings.filter((listing, i) => {
    const { result, finalUrl } = checks[i];
    if (result === "failed") { skip("link did not answer"); return false; }
    // A redirect can lead somewhere the blocklist would refuse.
    const landed = readAddress(finalUrl)?.domain;
    if (landed && (BLOCKED_DOMAINS.has(landed) || BLOCKED_TEXT.test(landed))) { skip("blocked"); return false; }
    return true;
  });
}

mkdirSync("data/seed", { recursive: true });
writeFileSync(
  OUT,
  JSON.stringify(
    {
      retrieved: source.fetched.slice(0, 10),
      linksChecked: !offline,
      credits: [
        "Website details: Wikidata (CC0)",
        "Popularity rank: Majestic Million (CC BY 3.0)",
      ],
      listings,
    },
    null,
    1
  ) + "\n"
);
console.log({ read: rawSites.length, kept: listings.length, skipped });
