# Siftly — Indexing & Crawl Policy

## 1. Index (`index, follow`)
Routes allowed in `robots.txt`, declared in `sitemap.xml`, and carrying self-referencing canonical URLs:
- `/` (Homepage)
- `/categories` and `/categories/[slug]` (canonical strips `?sub=` filter variations so filtered states do not create duplicate URLs)
- `/do` and `/do/[activity]`
- `/countries` and `/countries/[code]`
- `/website/[slug]` (curated, verified profiles only)
- `/collections`
- `/directory`
- `/compare` (canonical `/compare`; `?tools=` comparison combinations resolve to `/compare`)
- `/utilities`
- `/about`, `/phases`, `/sources`, `/submit`, `/privacy`, `/terms`

## 2. Noindex (`noindex`)
Routes intentionally excluded from `sitemap.xml` and marked with robots directives:
- `/search` (`noindex, follow`): prevents infinite internal query permutations from bloating the index while letting bots follow links to listed tools.
- `/saved` (`noindex, nofollow`): user-specific `localStorage` state with zero shared public search value.
- `/admin` (`noindex, nofollow`): internal moderation and review console.

## 3. Robots.txt Disallows (`src/app/robots.ts`)
- Disallowed: `/admin`, `/api/`, `/saved`, `/search?*`
- Explicitly allowed: `/` (all CSS, JS, fonts, SVG icons, and `/images/` assets remain crawlable for full rendering).

## 4. Candidate & Open-Data Rule
- Entries in `data/processed/candidates.json` (including pending-license or unranked records) are **never** exposed as standalone `/website/[slug]` pages.
- Published open-data entries in `data/seed/open-listings.json` appear only as paginated supplementary lists (`OpenListings`) on activity, category, and country pages with explicit *"Not yet checked"* labeling.
