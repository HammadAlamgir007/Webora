import type { MetadataRoute } from "next";
import { CATEGORIES, WEBSITES } from "@/data/webora-data";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { PROFESSIONS } from "@/data/professions";
import { DEV_CATEGORIES } from "@/data/dev-toolkits";
import { CATALOG_LAST_MODIFIED, SITE_URL } from "@/lib/seo";

/**
 * Generates the canonical XML sitemap for Siftly.
 * Excludes admin, API, search result, and private local-storage routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/categories`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/collections`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/directory`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/compare`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/utilities`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/sources`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/about`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/phases`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/submit`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/privacy`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: CATALOG_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/categories/${category.slug}`,
    lastModified: CATALOG_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: category.isFeatured ? 0.95 : 0.85,
  }));

  const websiteRoutes: MetadataRoute.Sitemap = WEBSITES.map((site) => ({
    url: `${SITE_URL}/website/${site.slug}`,
    lastModified: CATALOG_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const discoveryRoutes: MetadataRoute.Sitemap = [
    "/do",
    "/countries",
    "/professions",
    "/dev",
    ...ACTIVITIES.map((activity) => `/do/${activity.slug}`),
    ...COUNTRIES.map((country) => `/countries/${country.code}`),
    ...PROFESSIONS.map((prof) => `/professions/${prof.slug}`),
    ...DEV_CATEGORIES.map((dc) => `/dev/${dc.slug}`),
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: CATALOG_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...discoveryRoutes, ...categoryRoutes, ...websiteRoutes];
}
