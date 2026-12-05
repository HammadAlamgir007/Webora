import React from "react";
import type { Metadata } from "next";
import { ActivityGrid } from "@/components/DiscoveryGrids";
import { ListingHeader } from "@/components/ListingHeader";

export const metadata: Metadata = {
  title: "What do you want to do? — Browse Websites by Activity",
  description:
    "Choose an activity and discover websites where you can do it: films, books, sport, games, shopping, coding, privacy, and learning.",
  alternates: { canonical: "/do" },
  openGraph: {
    title: "Browse Websites by Activity · Siftly",
    description:
      "Discover curated websites organized by what you want to do.",
    url: "/do",
  },
};

export default function ActivitiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-6">
      <ListingHeader
        title="What do you want to do?"
        summary="Pick an activity and discover where to do it online."
      />
      <ActivityGrid />

    </div>
  );
}
