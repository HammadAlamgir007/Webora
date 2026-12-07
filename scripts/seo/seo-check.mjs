/**
 * Automated Siftly Technical & Data SEO Verification Suite.
 *
 *   npm run seo:audit
 *   npm run seo:check-links
 *   npm run seo:check-metadata
 *   npm run seo:check-sitemap
 *   npm run seo:check-schema
 *   npm run seo:check-listings
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";
import { PLACES } from "../../src/data/places.ts";

const modeArg = process.argv.find((a) => a.startsWith("--mode="));
const MODE = modeArg ? modeArg.split("=")[1] : "all";

function walkFiles(dir, predicate) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, predicate));
    } else if (predicate(full)) {
      out.push(full);
    }
  }
  return out;
}

function createReporter() {
  const errors = [];
  const warnings = [];
  const info = [];
  return {
    error: (msg) => errors.push(msg),
    warn: (msg) => warnings.push(msg),
    ok: (msg) => info.push(msg),
    summary() {
      return { errors, warnings, info };
    },
  };
}

function checkMetadata(rep) {
  const pages = walkFiles("src/app", (p) => p.endsWith("page.tsx"));
  const rootLayout = readFileSync("src/app/layout.tsx", "utf8");
  if (!rootLayout.includes("metadataBase") || !rootLayout.includes("DEFAULT_TITLE")) {
    rep.error("Root layout is missing metadataBase or DEFAULT_TITLE.");
  }

  const seenTitles = new Map();
  const seenDescs = new Map();

  for (const pagePath of pages) {
    const rel = relative("src/app", pagePath).replaceAll("\\", "/");
    const route = rel === "page.tsx" ? "/" : `/${rel.replace(/\/page\.tsx$/, "")}`;
    const pageSrc = readFileSync(pagePath, "utf8");
    const layoutPath = pagePath.replace(/page\.tsx$/, "layout.tsx");
    const layoutSrc = existsSync(layoutPath) ? readFileSync(layoutPath, "utf8") : "";
    const combined = `${pageSrc}\n${layoutSrc}`;

    if (route !== "/") {
      const hasMeta =
        /export\s+const\s+metadata\b/.test(combined) ||
        /export\s+(async\s+)?function\s+generateMetadata\b/.test(combined);
      if (!hasMeta) {
        rep.error(`Missing metadata/generateMetadata for route ${route}`);
      }
      if (!combined.includes("canonical") && !["/admin", "/saved"].includes(route)) {
        rep.warn(`Missing canonical URL declaration on route ${route}`);
      }
    }

    if (["/admin", "/saved", "/search"].includes(route)) {
      if (!/index:\s*false/.test(combined)) {
        rep.error(`Non-indexable route ${route} is missing robots index: false`);
      }
    }

    const titleMatch = combined.match(/title:\s*"([^"]+)"/);
    if (titleMatch) {
      const t = titleMatch[1];
      if (seenTitles.has(t)) {
        rep.error(`Duplicate static title "${t}" on ${route} and ${seenTitles.get(t)}`);
      } else {
        seenTitles.set(t, route);
      }
    }

    const descMatch = combined.match(/description:\s*\n?\s*"([^"]+)"/);
    if (descMatch) {
      const d = descMatch[1];
      if (seenDescs.has(d)) {
        rep.error(`Duplicate static description on ${route} and ${seenDescs.get(d)}`);
      } else {
        seenDescs.set(d, route);
      }
    }
  }

  rep.ok(`Checked metadata across ${pages.length} App Router pages.`);
}

function checkSitemapAndRobots(rep) {
  const sitemapSrc = readFileSync("src/app/sitemap.ts", "utf8");
  const robotsSrc = readFileSync("src/app/robots.ts", "utf8");

  for (const forbidden of ["/admin", "/api", "/saved", "/search"]) {
    if (sitemapSrc.includes(`"${forbidden}"`) || sitemapSrc.includes(`\`\${SITE_URL}${forbidden}\``)) {
      rep.error(`Sitemap must exclude non-indexable path "${forbidden}".`);
    }
  }

  if (/\bnew Date\(\)/.test(sitemapSrc)) {
    rep.warn("sitemap.ts uses dynamic new Date() instead of a deterministic modification date.");
  }

  for (const requiredDisallow of ["/admin", "/api/", "/saved"]) {
    if (!robotsSrc.includes(`"${requiredDisallow}"`)) {
      rep.error(`robots.ts is missing disallow rule for "${requiredDisallow}".`);
    }
  }

  if (!robotsSrc.includes("sitemap.xml")) {
    rep.error("robots.ts is missing sitemap URL declaration.");
  }

  rep.ok("Verified sitemap.ts exclusions and robots.ts directives.");
}

function checkSchema(rep) {
  const files = walkFiles("src/app", (p) => p.endsWith(".tsx"));
  let schemaFiles = 0;

  for (const file of files) {
    const src = readFileSync(file, "utf8");
    if (!src.includes("application/ld+json")) continue;
    schemaFiles += 1;
    if (/aggregateRating/i.test(src) || /"reviewCount"/i.test(src)) {
      rep.error(`Disallowed fake aggregateRating/reviewCount schema detected in ${file}`);
    }
  }

  const layoutSrc = readFileSync("src/app/layout.tsx", "utf8");
  if (!layoutSrc.includes('"WebSite"') || !layoutSrc.includes('"Organization"') || !layoutSrc.includes('"SearchAction"')) {
    rep.error("Root layout is missing WebSite, Organization, or SearchAction JSON-LD.");
  }

  const websiteSlugSrc = readFileSync("src/app/website/[slug]/page.tsx", "utf8");
  if (!websiteSlugSrc.includes('"SoftwareApplication"') || !websiteSlugSrc.includes("buildBreadcrumbJsonLd")) {
    rep.error("Website detail page is missing SoftwareApplication or BreadcrumbList JSON-LD.");
  }

  rep.ok(`Validated JSON-LD blocks across ${schemaFiles} route/layout files.`);
}

function checkLinks(rep) {
  const pages = walkFiles("src/app", (p) => p.endsWith("page.tsx"));
  const staticRoutes = new Set(["/"]);
  const dynamicPrefixes = [];

  for (const pagePath of pages) {
    const rel = relative("src/app", pagePath).replaceAll("\\", "/");
    if (rel === "page.tsx") continue;
    const route = `/${rel.replace(/\/page\.tsx$/, "")}`;
    if (route.includes("[")) {
      dynamicPrefixes.push(route.split("[")[0]);
    } else {
      staticRoutes.add(route);
    }
  }

  // Redirect sources configured in next.config.ts are valid inbound targets
  const nextConfig = readFileSync("next.config.ts", "utf8");
  for (const m of nextConfig.matchAll(/source:\s*"([^"]+)"/g)) {
    const srcRoute = m[1];
    if (srcRoute.includes(":")) dynamicPrefixes.push(srcRoute.split(":")[0]);
    else staticRoutes.add(srcRoute);
  }

  const tsxFiles = [
    ...walkFiles("src/app", (p) => p.endsWith(".tsx")),
    ...walkFiles("src/components", (p) => p.endsWith(".tsx")),
  ];

  let checkedLinks = 0;
  for (const file of tsxFiles) {
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(/href="(\/[^"{}?#]*)(?:[?#][^"]*)?"/g)) {
      const target = m[1];
      checkedLinks += 1;
      const valid =
        staticRoutes.has(target) ||
        dynamicPrefixes.some((prefix) => target.startsWith(prefix));
      if (!valid) {
        rep.error(`Broken internal href="${target}" in ${file}`);
      }
    }
  }

  rep.ok(`Validated ${checkedLinks} static internal href links across app & components.`);
}

function checkListings(rep) {
  // Collect category slugs from CATEGORIES
  const weboraData = readFileSync("src/data/webora-data.ts", "utf8");
  const categoryBlock = weboraData.slice(
    weboraData.indexOf("export const CATEGORIES"),
    weboraData.indexOf("const CORE_WEBSITES")
  );
  const categorySlugs = new Set(
    [...categoryBlock.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
  );

  // Collect tool slugs across all three files (excluding CATEGORIES & CURATED_STACKS)
  const coreOnly = weboraData.slice(
    weboraData.indexOf("const CORE_WEBSITES"),
    weboraData.indexOf("export const WEBSITES")
  );
  const aiCatalog = readFileSync("src/data/ai-tools-catalog.ts", "utf8");
  const expansion = readFileSync("src/data/webora-expansion.ts", "utf8");
  const quickCatalog = existsSync("src/data/quick-catalog.ts")
    ? readFileSync("src/data/quick-catalog.ts", "utf8")
    : "";
  const proCatalog = existsSync("src/data/pro-catalog.ts")
    ? readFileSync("src/data/pro-catalog.ts", "utf8")
    : "";
  const devCatalog = existsSync("src/data/dev-catalog.ts")
    ? readFileSync("src/data/dev-catalog.ts", "utf8")
    : "";
  const deepCatalog = existsSync("src/data/categories-deep-catalog.ts")
    ? readFileSync("src/data/categories-deep-catalog.ts", "utf8")
    : "";

  const toolSources = [
    { name: "CORE_WEBSITES", text: coreOnly },
    { name: "AI_CATALOG_WEBSITES", text: aiCatalog },
    { name: "EXPANSION_WEBSITES", text: expansion },
    ...(quickCatalog ? [{ name: "QUICK_CATALOG_WEBSITES", text: quickCatalog }] : []),
    ...(proCatalog ? [{ name: "PRO_CATALOG_WEBSITES", text: proCatalog }] : []),
    ...(devCatalog ? [{ name: "DEV_CATALOG_WEBSITES", text: devCatalog }] : []),
    ...(deepCatalog ? [{ name: "DEEP_CATEGORY_WEBSITES", text: deepCatalog }] : []),
  ];

  const seenSlugs = new Map();
  let totalCuratedTools = 0;

  for (const { name, text } of toolSources) {
    const slugs = [...text.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
    for (const slug of slugs) {
      totalCuratedTools += 1;
      if (seenSlugs.has(slug)) {
        rep.error(`Duplicate website slug "${slug}" found in ${name} and ${seenSlugs.get(slug)}`);
      } else {
        seenSlugs.set(slug, name);
      }
    }
    for (const m of text.matchAll(/categorySlug:\s*"([^"]+)"/g)) {
      if (!categorySlugs.has(m[1])) {
        rep.error(`Unknown categorySlug "${m[1]}" in ${name}`);
      }
    }
  }

  // Validate open-listings.json
  const seed = JSON.parse(readFileSync("data/seed/open-listings.json", "utf8"));
  const seenOpenDomains = new Set();
  for (const item of seed.listings ?? []) {
    if (!item.domain || !item.url?.startsWith("https://")) {
      rep.error(`Invalid URL/domain in open-listings.json: ${item.domain}`);
    }
    if (!item.summary) {
      rep.warn(`Missing summary in open-listings.json for ${item.domain}`);
    }
    if (!Array.isArray(item.activities) || item.activities.length === 0) {
      rep.error(`Missing activities in open-listings.json for ${item.domain}`);
    }
    if (seenOpenDomains.has(item.domain)) {
      rep.error(`Duplicate domain in open-listings.json: ${item.domain}`);
    }
    seenOpenDomains.add(item.domain);
  }

  // Validate curated PLACES
  for (const place of PLACES) {
    if (!place.domain || !place.url?.startsWith("https://")) {
      rep.error(`Invalid URL/domain in PLACES: ${place.name}`);
    }
    if (!place.summary) {
      rep.error(`Missing summary in PLACES: ${place.name}`);
    }
    if (!Array.isArray(place.activities) || place.activities.length === 0) {
      rep.error(`Missing activities in PLACES: ${place.name}`);
    }
  }

  rep.ok(
    `Validated ${totalCuratedTools} curated tool profiles, ${PLACES.length} curated places, and ${seed.listings.length} open-listings entries.`
  );
}

const reporter = createReporter();
const runners = {
  metadata: () => checkMetadata(reporter),
  sitemap: () => checkSitemapAndRobots(reporter),
  schema: () => checkSchema(reporter),
  links: () => checkLinks(reporter),
  listings: () => checkListings(reporter),
};

if (MODE === "all" || MODE === "audit") {
  for (const run of Object.values(runners)) run();
} else if (runners[MODE]) {
  runners[MODE]();
} else {
  console.error(`Unknown mode: ${MODE}`);
  process.exit(1);
}

const { errors, warnings, info } = reporter.summary();
for (const line of info) console.log(`✓ ${line}`);
for (const line of warnings) console.warn(`⚠ ${line}`);
for (const line of errors) console.error(`✗ ${line}`);

console.log(
  `\nSEO summary (${MODE}): ${errors.length} error(s), ${warnings.length} warning(s).`
);
if (errors.length > 0 && process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(1);
}
