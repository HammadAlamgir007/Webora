import React from "react";
import type { Metadata } from "next";
import { CATEGORIES, getWebsitesByCategory, WEBSITES } from "@/data/webora-data";
import { PLACES } from "@/data/places";
import type { ActivitySlug } from "@/data/activities";
import { openCategoryCounts } from "@/server/listings";
import {
  CategoriesDirectoryClient,
  type CategoryDirectoryEntry,
} from "@/components/CategoriesDirectoryClient";

const EXTRA_PLACE_ACTIVITIES: Record<string, ActivitySlug[]> = {
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["sports", "games", "fun"],
};

export const metadata: Metadata = {
  title: "All categories",
  description:
    "Browse every Siftly website category: AI tools, developer tools, design, productivity, documents, utilities, media, education, business, privacy, shopping, and news.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "All categories · Siftly",
    description:
      "Explore curated websites and open listings grouped into clear everyday categories.",
    url: "/categories",
  },
};

export default function CategoriesDirectoryPage() {
  const openCounts = openCategoryCounts();

  const entries: CategoryDirectoryEntry[] = CATEGORIES.map((category) => {
    const tools = getWebsitesByCategory(category.slug);
    const placeActs = EXTRA_PLACE_ACTIVITIES[category.slug] ?? [];
    const extraCurated =
      placeActs.length > 0
        ? PLACES.filter((p) => p.activities.some((a) => placeActs.includes(a))).length
        : 0;
    const openCount = openCounts[category.slug] ?? 0;
    return {
      category,
      listedCount: tools.length + extraCurated + openCount,
      trendingCount: tools.filter((t) => t.isTrending).length,
    };
  });

  const totalOpenInCategories = CATEGORIES.reduce(
    (sum, category) => sum + (openCounts[category.slug] ?? 0),
    0
  );

  return (
    <CategoriesDirectoryClient
      entries={entries}
      totalListedTools={WEBSITES.length + totalOpenInCategories}
    />
  );
}
