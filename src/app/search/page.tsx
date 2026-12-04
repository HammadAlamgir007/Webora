import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SearchView } from "@/components/SearchView";

export const metadata: Metadata = {
  title: "Search websites & tools",
  description:
    "Search Siftly by task, website name, pricing model, or category to find verified tools and resources.",
  alternates: { canonical: "/search" },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 text-body-md text-neutral-500">
          Loading Siftly Search Index...
        </div>
      }
    >
      <SearchView />
    </Suspense>
  );
}
