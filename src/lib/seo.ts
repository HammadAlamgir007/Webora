export const SITE_NAME = "Siftly";
export const SITE_TAGLINE = "The Internet, Curated.";
export const DEFAULT_TITLE = "Siftly — Discover the Best Websites and Online Tools";
export const DEFAULT_DESCRIPTION =
  "Discover useful websites, online tools, digital resources, and services. Siftly helps you explore the internet through carefully curated destinations.";

/**
 * Resolves the canonical production base URL from NEXT_PUBLIC_SITE_URL,
 * falling back to the current verified deployment URL until a custom domain is configured.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://webora-tau-red.vercel.app";

/** Deterministic release timestamp for sitemap entries based on curated catalog updates. */
export const CATALOG_LAST_MODIFIED = "2026-12-04T00:00:00.000Z";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
