import React from "react";
import type { Metadata } from "next";
import { CATEGORIES, getWebsitesByCategory, WEBSITES } from "@/data/webora-data";
import { openCategoryCounts } from "@/server/listings";
import {
  CategoriesDirectoryClient,
  type CategoryDirectoryEntry,
} from "@/components/CategoriesDirectoryClient";

export const metadata: Metadata = {
  title: "All categories",
  description:
    "Browse every Siftly category and subcategory: AI, developer tools, design, productivity, media, documents, business, privacy, utilities, and learning.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "All categories · Siftly",
    description:
      "Browse every Siftly category and subcategory, from AI and developer tools to privacy and learning.",
    url: "/categories",
  },
};

export default function CategoriesDirectoryPage() {
  const openCounts = openCategoryCounts();

  const entries: CategoryDirectoryEntry[] = CATEGORIES.map((category) => {
    const tools = getWebsitesByCategory(category.slug);
    const openCount = openCounts[category.slug] ?? 0;
    return {
      category,
      listedCount: tools.length + openCount,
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
