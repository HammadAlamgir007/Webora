# Siftly — Complete Technical SEO Audit

**Audit baseline:** Repository inspection of `d:\webora` (`Next.js 16.4.6`, `React 19.3.0`, `Tailwind CSS 4.3.3`, App Router with `cacheComponents: true`).

## 1. Indexable Page Inventory (21 App Router Routes)

| Route | Render Mode | Index Policy | Notes |
| --- | --- | --- | --- |
| `/` | Static (1h revalidate) | Index | Homepage with hero, AI Tools Hub, Featured Websites, Categories, Discover, Activities, Collections, Countries |
| `/categories` | Static | Index | Categories & subcategories directory |
| `/categories/[slug]` | Static + Partial Prerender (`10` paths) | Index | Curated software + local open-data category listings |
| `/do` | Static (1h) | Index | Activities directory |
| `/do/[activity]` | Static + Partial Prerender (`12` paths) | Index | Activity-based discovery pages |
| `/countries` | Static (1h) | Index | Regional discovery directory |
| `/countries/[code]` | Static + Partial Prerender (`6` paths) | Index | Country-verified resources (`pk`, `us`, `gb`, `jp`, `ae`, `de`) |
| `/website/[slug]` | Static + Partial Prerender (`82` paths) | Index | Individual tool reviews, pricing, strengths, limitations, alternatives |
| `/collections` | Static | Index | Curated toolkits and stacks |
| `/directory` | Static | Index | Full A–Z curated index |
| `/compare` | Partial Prerender | Index (canonical `/compare`) | Tool comparison workbench |
| `/utilities` | Static | Index | Client-side micro-utilities |
| `/about` | Static | Index | Editorial policy and curation standards |
| `/phases` | Static | Index | Platform roadmap |
| `/sources` | Static | Index | Open-data attribution and licensing transparency |
| `/submit` | Static | Index | Submission portal |
| `/privacy` | Static | Index | Privacy Policy |
| `/terms` | Static | Index | Terms of Use |
| `/search` | Static shell + client query | **Noindex, follow** | Internal search results excluded from index |
| `/saved` | Static | **Noindex, nofollow** | Device-local `localStorage` bookmarks/history |
| `/admin` | Static | **Noindex, nofollow** | Internal curation & moderation console |
| `/api/*` | Dynamic API routes | **Disallowed / non-HTML** | `/api/listings`, `/api/submissions`, `/api/suggest`, `/api/admin` |

## 2. Issues Found During Initial Audit (Pre-Fix) & Resolutions

1. **Missing Metadata on High-Value Dynamic & Static Routes:**
   - *Finding:* `/website/[slug]` (82 pages), `/about`, `/collections`, `/submit`, `/search`, `/saved`, and `/admin` lacked `metadata` or `generateMetadata` exports, falling back to generic homepage metadata and lacking page-specific canonicals.
   - *Resolution:* Added `generateMetadata` (with unique titles, descriptions, canonical URLs, Open Graph, and Twitter cards) on `/website/[slug]`, `metadata` on `/about`, `collections/layout.tsx`, `submit/layout.tsx`, and strict `noindex` metadata on `/admin`, `/saved`, and `/search`.
2. **Robots & Sitemap Gaps:**
   - *Finding:* `robots.ts` had no `disallow` rules for `/admin`, `/api/`, `/saved`, or `/search?*`; `sitemap.ts` included `/search` and emitted `new Date()` as `lastModified` on every request.
   - *Resolution:* Configured `robots.ts` to disallow `/admin`, `/api/`, `/saved`, `/search?*`; removed `/search` from `sitemap.ts` and replaced `new Date()` with deterministic `CATALOG_LAST_MODIFIED`.
3. **Structured Data Coverage:**
   - *Finding:* `/website/[slug]`, `/do/[activity]`, `/countries/[code]`, and `/collections` lacked JSON-LD; `/categories/[slug]` emitted relative item URLs.
   - *Resolution:* Added `BreadcrumbList` + `SoftwareApplication` JSON-LD on `/website/[slug]`, `BreadcrumbList` + `CollectionPage`/`ItemList` on `/categories/[slug]`, `/do/[activity]`, `/countries/[code]`, and `/collections`, using absolute URLs and verified attributes only (no fake ratings or review counts).
4. **Canonical & Domain Consistency:**
   - *Finding:* Multiple files still referenced `https://webora.app` and `Webora` branding; legacy aliases (`/category/:slug`, `/explore`, etc.) had no redirects.
   - *Resolution:* Centralized branding and `SITE_URL` (`NEXT_PUBLIC_SITE_URL` with fallback `https://webora-tau-red.vercel.app`) in `src/lib/seo.ts`, and added permanent `308` redirects in `next.config.ts`.
5. **Image Optimization Warnings:**
   - *Finding:* Raw `<img>` elements on `/website/[slug]` and `/admin` triggered `@next/next/no-img-element` warnings and skipped Next.js responsive `srcset` optimization.
   - *Resolution:* Replaced local preview images with `next/image` (`<Image fill sizes="..." />`).
6. **Thin-Content & Internal Linking Audit:**
   - *Finding:* `/do/[activity]` and `/countries/[code]` lacked breadcrumbs and cross-links to related activities, categories, and collections.
   - *Resolution:* Added visible `<nav aria-label="Breadcrumb">` and related-discovery modules without cluttering existing layouts.
