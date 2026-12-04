# Siftly — SEO Maintenance & Automation Playbook

## Automated SEO Commands

Run these anytime before deploying or after updating data files:

- `npm run seo:audit` — Full audit (metadata, canonicals, noindex rules, sitemap/robots, JSON-LD, internal links, curated & open-data listing integrity).
- `npm run seo:check-metadata` — Verifies every route has metadata/canonical and checks for duplicate titles/descriptions.
- `npm run seo:check-sitemap` — Validates `sitemap.ts` exclusions (`/admin`, `/api`, `/saved`, `/search`) and `robots.ts` rules.
- `npm run seo:check-schema` — Checks JSON-LD blocks across routes and rejects disallowed `aggregateRating`/`reviewCount` properties.
- `npm run seo:check-links` — Checks all static internal `href="/..."` paths against App Router routes and `next.config.ts` redirects.
- `npm run seo:check-listings` — Audits curated profiles (`WEBSITES`), curated `PLACES`, and `data/seed/open-listings.json` for duplicate slugs/domains, non-HTTPS URLs, and missing summaries/categories.

## Periodic Maintenance Checklist
1. **Before Deploying Content or Catalog Updates:**
   - Run `npm run seo:audit`
   - Run `npm run test:data`
   - Run `npm run lint` and `npm run build`
2. **When Adding New Tools (`WEBSITES` or `AI_CATALOG_WEBSITES`):**
   - Ensure unique `slug`, accurate `description` & `tagline`, verified `url`, valid `categorySlug`, and update `CATALOG_LAST_MODIFIED` in `src/lib/seo.ts`.
3. **When Refreshing Open Data (`npm run data:ingest && npm run data:publish`):**
   - Verify commercial license clearance (`commercialUseAllowed === true`), run `npm run seo:check-listings`, and review `data/processed/ingestion-report.md`.
4. **Live Inspection (Post-Deploy):**
   - Inspect sample `/`, `/categories/ai-machine-intelligence`, `/do/learning`, `/countries/pk`, and `/website/[slug]` URLs in Google Search Console URL Inspection, Rich Results Test, and PageSpeed Insights.
