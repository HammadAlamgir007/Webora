# Siftly — Brand & Domain Migration Guide (Webora → Siftly)

## Current Status
- **Brand Identity:** Updated across UI, metadata, Open Graph cards, favicon (`src/app/icon.svg`), structured data, and documentation from **Webora** to **Siftly** (*"The Internet, Curated."*).
- **Production Domain:** Currently retains `https://webora-tau-red.vercel.app` as the fallback when `NEXT_PUBLIC_SITE_URL` is unset, preserving all existing indexed paths until a custom domain (e.g., `https://siftly.app`) is purchased and attached.

## Configured Route Redirects (`next.config.ts`)
Permanent (`308`) path-preserving redirects are active for legacy/singular path variants:
- `/category/:slug` → `/categories/:slug`
- `/websites/:slug` → `/website/:slug`
- `/tools/:slug` → `/website/:slug`
- `/explore` → `/categories`

## Procedure When Connecting the Custom Siftly Domain
1. **Attach Domain in Vercel:** Add the new primary domain (e.g., `siftly.app`) and keep `webora-tau-red.vercel.app` (and any old domain) issuing **308 path-preserving redirects** (`https://old-domain/$1` → `https://new-domain/$1`)—never redirect deep URLs blindly to `/`.
2. **Set `NEXT_PUBLIC_SITE_URL`:** Set `NEXT_PUBLIC_SITE_URL=https://siftly.app` in Vercel Environment Variables and redeploy. `src/lib/seo.ts` automatically propagates the new origin across:
   - `metadataBase` & canonical URLs
   - `robots.txt` (`Host` & `Sitemap`)
   - `sitemap.xml`
   - All JSON-LD `WebSite`, `Organization`, `BreadcrumbList`, and `CollectionPage` URLs.
3. **Google Search Console Change of Address:** Keep the old domain property verified alongside the new domain property, submit the updated sitemap, and use Search Console's **Change of Address** tool once 308 redirects are live.
4. **Keep Redirects Active:** Maintain old-domain redirects indefinitely to preserve backlink equity.
