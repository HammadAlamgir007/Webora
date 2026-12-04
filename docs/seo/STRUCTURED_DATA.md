# Siftly — Structured Data (JSON-LD) Specification

All JSON-LD blocks on Siftly reflect strictly visible, verified page content. Fake aggregate ratings, invented review counts, and unverified prices are prohibited.

| Route | Schema Types | Key Properties Included | File |
| --- | --- | --- | --- |
| Root (`/*`) | `WebSite`, `Organization` | `name: "Siftly"`, `alternateName: "The Internet, Curated."`, `url`, `logo`, `SearchAction` (`/search?q={search_term_string}`) | `src/app/layout.tsx` |
| `/website/[slug]` | `BreadcrumbList`, `SoftwareApplication` | `name`, `url`, `mainEntityOfPage`, `description`, `applicationCategory`, `operatingSystem` (`platforms`), `isAccessibleForFree` | `src/app/website/[slug]/page.tsx` |
| `/categories/[slug]` | `BreadcrumbList`, `CollectionPage` + `ItemList` | Category name, description, absolute canonical `url`, curated `ListItem` array | `src/app/categories/[slug]/page.tsx` |
| `/do/[activity]` | `BreadcrumbList`, `CollectionPage` + `ItemList` | Activity title, summary, curated activity `ListItem` array only (excludes unchecked open-data rows) | `src/app/do/[activity]/page.tsx` |
| `/countries/[code]` | `BreadcrumbList`, `CollectionPage` + `ItemList` | Country title, summary, verified regional `ListItem` array only | `src/app/countries/[code]/page.tsx` |
| `/collections` | `BreadcrumbList`, `CollectionPage` + `ItemList` | Editorial stack titles, descriptions, absolute URLs | `src/app/collections/layout.tsx` |

## Validation Rules
- Run `npm run seo:check-schema` to verify required schemas exist and confirm zero `aggregateRating` or `reviewCount` properties are injected.
- After deployment, validate live rendered HTML using Google Rich Results Test and the Schema Markup Validator.
