import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SearchView } from "@/components/SearchView";
import { searchListings } from "@/server/listings";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search the Webora index by task, name, or category. Find a tool that fits the job and respects your time.",
  alternates: { canonical: "/search" },
  openGraph: {
    title: "Search · Webora",
    description:
      "Search the Webora index by task, name, or category.",
    url: "/search",
  },
};

function SearchFallback() {
  return (
    <div className="w-full">
      <section className="w-full pt-10 pb-6 px-5 md:px-8">
        <div className="max-w-4xl mx-auto text-center animate-pulse">
          <div className="h-3 w-40 bg-black/[0.06] rounded-full mx-auto mb-5" />
          <div className="h-10 w-80 max-w-full bg-black/[0.08] rounded-2xl mx-auto mb-3" />
          <div className="h-4 w-[28rem] max-w-full bg-black/[0.05] rounded-full mx-auto mb-6" />
          <div className="h-14 w-full max-w-2xl bg-white border border-black/[0.06] rounded-full mx-auto" />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-40 rounded-[22px] bg-white border border-[#E5E5EA] animate-pulse"
            />
          ))}
        </div>
        <div className="lg:col-span-4 h-64 rounded-[22px] bg-white border border-[#E5E5EA] animate-pulse" />
      </section>
    </div>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: PageProps<"/search">["searchParams"];
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const { intent, curated, open, openFilter } = await searchListings(q.slice(0, 200));
  const openParams = {
    activity: openFilter.activities?.join(",") ?? "",
    country: openFilter.country ?? "",
    words: openFilter.words?.join(",") ?? "",
  };
  return (
    <SearchView
      key={q}
      initialQuery={q}
      intent={intent}
      places={curated}
      open={open}
      openParams={openParams}
    />
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}
