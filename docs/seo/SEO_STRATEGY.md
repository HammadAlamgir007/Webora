# Siftly — Technical & Content SEO Strategy

**Brand Positioning:** *Siftly — The Internet, Curated.*  
**Goal:** Attract sustainable, high-intent organic search traffic by pairing genuine human-curated evaluations with cleanly structured programmatic discovery hubs.

## Core Pillars

1. **Dual Discovery Architecture (Intent + Taxonomy):**
   - **Task/Activity Intent (`/do/[activity]`):** Targets users searching by what they want to accomplish (e.g., *read free books*, *compress PDFs*, *learn online*).
   - **Software & AI Categories (`/categories/[slug]`):** Targets users browsing tools by discipline, led by the featured **AI Tools** hub (`ai-machine-intelligence`) across 11 specialized subcategories.
   - **Regional Availability (`/countries/[code]`):** Targets country-specific services only where verified country data exists.
2. **Quality-Gated Programmatic SEO:**
   - Curated profiles (`WEBSITES`, `82` detailed pages) are statically rendered (`generateStaticParams`) with full reviews, specs, strengths, limitations, pricing tiers, and alternatives.
   - Imported open-data listings (`1,023` commercially cleared entries in `data/seed/open-listings.json`) enrich activity, category, and country pages under clear *"Not yet checked"* attribution—never masquerading as human-reviewed picks and never spawning thin standalone pages.
3. **Editorial Immunity & Trust Signals:**
   - Independent Curator Scores and organic rankings remain strictly insulated from display ads and labeled sponsorships.
   - Open-data attribution (`/sources`), privacy (`/privacy`), and terms (`/terms`) reinforce trust for both users and search evaluators.
4. **Zero-Waste Crawl Budget:**
   - Internal search (`/search`), personal bookmarks (`/saved`), `/admin`, and `/api/*` are blocked from indexing so search engines concentrate crawl budget on canonical discovery pages.
