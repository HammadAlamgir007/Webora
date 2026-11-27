import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CompareView } from "@/components/CompareView";
import { getWebsiteBySlug } from "@/data/webora-data";

export const metadata: Metadata = {
  title: "Compare tools",
  description:
    "Put two to four tools side by side. Compare price, privacy, platforms, and editor scores in one clean table.",
  alternates: { canonical: "/compare" },
  openGraph: {
    title: "Compare tools · Webora",
    description:
      "Put two to four tools side by side and see the trade-offs clearly.",
    url: "/compare",
  },
};

const DEFAULT_TOOLS = ["linear", "perplexity", "bitwarden"];

function CompareFallback() {
  return (
    <div className="w-full">
      <section className="w-full pt-10 pb-6 px-5 md:px-8">
        <div className="max-w-7xl mx-auto animate-pulse">
          <div className="h-3 w-36 bg-black/[0.06] rounded-full mb-4" />
          <div className="h-10 w-96 max-w-full bg-black/[0.08] rounded-2xl mb-3" />
          <div className="h-4 w-[30rem] max-w-full bg-black/[0.05] rounded-full" />
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <div className="h-72 rounded-[26px] bg-white border border-[#E5E5EA] animate-pulse" />
      </section>
    </div>
  );
}

async function CompareResults({
  searchParams,
}: {
  searchParams: PageProps<"/compare">["searchParams"];
}) {
  const params = await searchParams;
  const raw = typeof params.tools === "string" ? params.tools : "";
  const slugs = raw
    .split(",")
    .map((slug) => slug.trim())
    .filter((slug) => Boolean(getWebsiteBySlug(slug)))
    .slice(0, 4);

  return (
    <CompareView
      key={slugs.join(",") || "default"}
      initialSlugs={slugs.length > 0 ? slugs : DEFAULT_TOOLS}
    />
  );
}

export default function ComparePage({ searchParams }: PageProps<"/compare">) {
  return (
    <Suspense fallback={<CompareFallback />}>
      <CompareResults searchParams={searchParams} />
    </Suspense>
  );
}
