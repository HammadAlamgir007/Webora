import type { MetadataRoute } from "next";
import { CATEGORIES, WEBSITES } from "@/data/webora-data";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://webora.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/collections`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/directory`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/compare`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/utilities`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/search`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/sources`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/phases`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/submit`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${baseUrl}/categories/${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const websiteRoutes: MetadataRoute.Sitemap = WEBSITES.map((site) => ({
    url: `${baseUrl}/website/${site.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const discoveryRoutes: MetadataRoute.Sitemap = [
    "/do",
    "/countries",
    ...ACTIVITIES.map((activity) => `/do/${activity.slug}`),
    ...COUNTRIES.map((country) => `/countries/${country.code}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...discoveryRoutes, ...categoryRoutes, ...websiteRoutes];
}
