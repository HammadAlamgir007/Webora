/**
 * Writes `supabase/seed.sql` with all curated places, curated websites,
 * open-data listings (with downloaded local `/icons/...` URLs), and
 * Professional Toolkits relational tables (`professions`, `websites`,
 * `professional_categories`, `website_professions`).
 *
 *   npm run supabase:seed
 *
 * Apply migrations in `supabase/migrations/` first:
 *   20261130000000_init.sql
 *   20261205000000_professional_toolkits.sql
 *   20261205010000_listings_icons.sql
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { PLACES } from "../../src/data/places.ts";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const OUT = "supabase/seed.sql";
const BATCH = 100;

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const localIcons = existsSync("src/data/local-icons.json")
  ? readJson("src/data/local-icons.json")
  : {};
const hidden = new Set(readJson("data/moderation.json").hidden);
const open = readJson("data/seed/open-listings.json").listings;

/** Lightweight TS module evaluator so extensionless TS imports inside src/data work in Node. */
function loadTsModule(entryPath) {
  const cache = new Map();
  function load(filePath) {
    const abs = filePath.endsWith(".ts") ? filePath : `${filePath}.ts`;
    if (cache.has(abs)) return cache.get(abs).exports;
    const mod = { exports: {} };
    cache.set(abs, mod);
    const source = readFileSync(abs, "utf8");
    const transpiled = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    }).outputText;
    const localRequire = (spec) => {
      if (spec.startsWith("@/")) {
        return load(resolve(ROOT, "src", spec.slice(2)));
      }
      if (spec.startsWith(".")) {
        return load(resolve(dirname(abs), spec));
      }
      return require(spec);
    };
    const fn = vm.runInThisContext(`(function(exports, require, module) {\n${transpiled}\n})`, {
      filename: abs,
    });
    fn(mod.exports, localRequire, mod);
    return mod.exports;
  }
  return load(resolve(ROOT, entryPath));
}

const { WEBSITES } = loadTsModule("src/data/webora-data.ts");
const { PROFESSIONS } = loadTsModule("src/data/professions.ts");

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cleanDomain = (d) =>
  String(d ?? "")
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/^www\./, "");

const cleanSiteKey = (d) =>
  String(d ?? "")
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

const iconFor = (domain) => localIcons[cleanDomain(domain)] ?? null;

const CATEGORY_TO_ACTIVITIES = {
  "ai-machine-intelligence": ["coding"],
  "developer-tooling": ["coding"],
  "software-downloads": ["coding"],
  "design-typography": ["fun"],
  "productivity-focus": ["documents"],
  "documents-knowledge": ["documents"],
  "everyday-micro-utilities": ["documents"],
  "media-video-production": ["streaming", "movies"],
  "education-learning": ["learning"],
  "business-ledger": ["documents"],
  "privacy-encryption": ["privacy"],
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["fun"],
};

const PRICING_TO_COST = {
  Free: "Free",
  "Open Source": "Free",
  Freemium: "Free + paid",
  Commercial: "Paid",
  "One-time Buy": "Paid",
};

const websiteListings = WEBSITES.map((w) => ({
  slug: `webora:tool:${w.slug}`,
  source: "webora",
  name: w.name,
  domain: cleanDomain(w.domain),
  url: w.url,
  summary: w.tagline,
  cost: PRICING_TO_COST[w.pricingModel] ?? null,
  downloads: null,
  offers: w.tags.slice(0, 4),
  activities: CATEGORY_TO_ACTIVITIES[w.categorySlug] ?? ["coding"],
  countries: [],
  rank: null,
  icon_url: iconFor(w.domain),
}));

const placeListings = PLACES.map((p) => ({
  ...p,
  slug: `webora:${p.domain}:${slugify(p.name)}`,
  source: "webora",
  icon_url: iconFor(p.domain),
}));

const curatedDomainSet = new Set([
  ...websiteListings.map((w) => w.domain),
  ...placeListings.map((p) => cleanDomain(p.domain)),
]);

const openListingsRows = open
  .filter((l) => !curatedDomainSet.has(cleanDomain(l.domain)))
  .map((l) => ({
    ...l,
    slug: `wikidata:${l.id}`,
    source: "wikidata",
    offers: [],
    icon_url: iconFor(l.domain),
  }));

const listings = [...placeListings, ...websiteListings, ...openListingsRows].filter(
  (listing) => !hidden.has(listing.domain)
);

const text = (value) => (value ? `'${String(value).replace(/'/g, "''")}'` : "null");
const array = (values = []) => `array[${values.map(text).join(", ")}]::text[]`;
const number = (value) => (Number.isInteger(value) ? String(value) : "null");

// 1. public.listings
const LISTING_COLS = [
  "slug", "source", "name", "domain", "url", "summary", "cost", "downloads",
  "offers", "activities", "countries", "rank", "position", "icon_url",
];
const listingRow = (l, position) =>
  `(${[
    text(l.slug), text(l.source), text(l.name), text(l.domain), text(l.url), text(l.summary),
    text(l.cost), text(l.downloads), array(l.offers), array(l.activities), array(l.countries),
    number(l.rank), number(position), text(l.icon_url),
  ].join(", ")})`;
const listingUpdates = LISTING_COLS.slice(1).map((c) => `${c} = excluded.${c}`).join(", ");
const statements = [];

for (let start = 0; start < listings.length; start += BATCH) {
  const rows = listings.slice(start, start + BATCH).map((l, i) => listingRow(l, start + i));
  statements.push(
    `insert into public.listings (${LISTING_COLS.join(", ")}) values\n${rows.join(",\n")}\n` +
      `on conflict (slug) do update set ${listingUpdates}, updated_at = now();`
  );
}

// 2. public.websites (keep path-qualified site keys so sub-products share host cleanly without drops)
const seenWebsiteDomains = new Set();
const uniqueWebsites = [];
for (const w of WEBSITES) {
  const dom = cleanSiteKey(w.domain);
  if (!dom || seenWebsiteDomains.has(dom)) continue;
  seenWebsiteDomains.add(dom);
  uniqueWebsites.push({ ...w, cleanDomain: dom, hostDomain: cleanDomain(w.domain) });
}

const bool = (v) => (v ? "true" : "false");

const WEBSITE_COLS = [
  "name", "slug", "domain", "official_url", "description", "pricing_model",
  "free_plan_note", "platform", "logo_url", "website_status",
  "source_type", "source_url", "verification_method", "editorial_notes",
  "dev_categories", "languages", "frameworks", "hosting_mode", "experience_level",
  "docs_url", "repo_url", "package_registry", "is_open_source",
];
const websiteRow = (w) =>
  `(${[
    text(w.name), text(w.slug), text(w.cleanDomain), text(w.url),
    text(w.description || w.tagline), text(w.pricingModel), text(w.pricingBadge),
    array(w.platforms ?? ["Web"]), text(iconFor(w.hostDomain)),
    text(w.websiteStatus ?? (w.isVerified ? "verified" : "candidate")),
    text(w.sourceType ?? "curated-official-site"), text(w.sourceUrl ?? w.url),
    text(w.verificationMethod ?? "official-url-review"), text(w.editorialNotes ?? null),
    array(w.devCategories ?? []), array(w.languages ?? []), array(w.frameworks ?? []),
    text(w.hostingMode ?? null), text(w.experienceLevel ?? null),
    text(w.docsUrl ?? null), text(w.repoUrl ?? null),
    text(w.packageRegistry ?? null), bool(w.isOpenSource ?? w.pricingModel === "Open Source"),
  ].join(", ")})`;
const websiteUpdates = WEBSITE_COLS.filter((c) => c !== "slug").map((c) => `${c} = excluded.${c}`).join(", ");

for (let start = 0; start < uniqueWebsites.length; start += BATCH) {
  const rows = uniqueWebsites.slice(start, start + BATCH).map(websiteRow);
  statements.push(
    `insert into public.websites (${WEBSITE_COLS.join(", ")}) values\n${rows.join(",\n")}\n` +
      `on conflict (slug) do update set ${websiteUpdates};`
  );
}

// 3. public.professions
const profRows = PROFESSIONS.map(
  (p) => `(${[text(p.name), text(p.slug), text(p.description)].join(", ")})`
);
statements.push(
  `insert into public.professions (name, slug, description) values\n${profRows.join(",\n")}\n` +
    `on conflict (slug) do update set name = excluded.name, description = excluded.description;`
);

// 4. public.professional_categories
const profCatStatements = [];
for (const p of PROFESSIONS) {
  for (const sub of p.subcategories) {
    const subSlug = slugify(sub.name);
    profCatStatements.push(
      `insert into public.professional_categories (profession_id, name, slug, description)\n` +
        `select id, ${text(sub.name)}, ${text(subSlug)}, ${text(sub.description)} from public.professions where slug = ${text(p.slug)}\n` +
        `on conflict (profession_id, slug) do update set name = excluded.name, description = excluded.description;`
    );
  }
}
statements.push(...profCatStatements);

// 5. public.website_professions
const websiteProfessionPairs = new Set();
const slugToCleanDomain = new Map(WEBSITES.map((w) => [w.slug, cleanSiteKey(w.domain)]));
const slugForUniqueDomain = new Map(uniqueWebsites.map((w) => [w.cleanDomain, w.slug]));

for (const w of WEBSITES) {
  const canonicalSlug = slugForUniqueDomain.get(cleanSiteKey(w.domain)) ?? w.slug;
  for (const profSlug of w.professions ?? []) {
    websiteProfessionPairs.add(`${canonicalSlug}::${profSlug}`);
  }
}
for (const p of PROFESSIONS) {
  for (const sub of p.subcategories) {
    for (const ts of sub.toolSlugs) {
      const dom = slugToCleanDomain.get(ts);
      const canonicalSlug = (dom && slugForUniqueDomain.get(dom)) || ts;
      websiteProfessionPairs.add(`${canonicalSlug}::${p.slug}`);
    }
  }
}

const wpValues = [...websiteProfessionPairs].map((pair) => {
  const [ws, ps] = pair.split("::");
  return `(${text(ws)}, ${text(ps)})`;
});
if (wpValues.length > 0) {
  statements.push(
    `insert into public.website_professions (website_id, profession_id)\n` +
      `select w.id, p.id from (values\n  ${wpValues.join(",\n  ")}\n) as v(website_slug, profession_slug)\n` +
      `join public.websites w on w.slug = v.website_slug\n` +
      `join public.professions p on p.slug = v.profession_slug\n` +
      `on conflict do nothing;`
  );
}

mkdirSync("supabase", { recursive: true });
writeFileSync(
  OUT,
  [
    "-- Generated by scripts/supabase/make-seed.mjs. Do not edit by hand.",
    "-- Apply migrations 20261130000000_init.sql, 20261205000000_professional_toolkits.sql, 20261205010000_listings_icons.sql, and 20261207000000_dev_toolkit_metadata.sql first.",
    "begin;",
    ...statements,
    "commit;",
    "",
  ].join("\n\n")
);
console.log(
  `wrote ${OUT}: ${listings.length} listings, ${uniqueWebsites.length} websites, ${PROFESSIONS.length} professions, ${websiteProfessionPairs.size} website_professions links`
);
