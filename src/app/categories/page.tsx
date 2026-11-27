import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { CATEGORIES, WEBSITES } from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";

export const metadata: Metadata = {
  title: "All categories",
  description:
    "Browse every Webora category: AI, developer tools, design, productivity, media, documents, business, privacy, utilities, and learning.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "All categories · Webora",
    description:
      "Browse every Webora category, from AI and developer tools to privacy and learning.",
    url: "/categories",
  },
};

export default function CategoriesDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-label-md text-neutral-500 mb-3">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Explore
          </Link>
          <span>›</span>
          <span className="text-[#1D1D1F] font-medium">Categories</span>
        </div>
        <h1 className="text-display-hero text-[#1D1D1F] mb-3">
          All Curated Categories
        </h1>
        <p className="text-body-lg text-[#414753] max-w-2xl">
          Browse Webora&apos;s human-audited taxonomy across 9 core disciplines
          and {WEBSITES.length}+ deeply benchmarked flagship tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => {
          const sampleTools = WEBSITES.filter(
            (w) => w.categorySlug === cat.slug
          ).slice(0, 3);
          return (
            <div
              key={cat.slug}
              className="apple-card-hover bg-white rounded-[24px] p-6 border border-[#E5E5EA] flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-2xl ${cat.accentBg} ${cat.accentText} flex items-center justify-center`}
                  >
                    <CategoryIcon icon={cat.icon} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-neutral-600">
                    {cat.toolCount} tools
                  </span>
                </div>

                <Link href={`/categories/${cat.slug}`}>
                  <h2 className="text-headline-md text-[#1D1D1F] hover:text-[#0071E3] transition-colors mb-2">
                    {cat.name}
                  </h2>
                </Link>
                <p className="text-body-sm text-[#414753] mb-4 leading-relaxed">
                  {cat.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cat.subcategories.slice(1, 5).map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] text-[#414753]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.05] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-label-md text-neutral-500">
                  {sampleTools.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/website/${t.slug}`}
                      className="hover:text-[#0071E3] underline-offset-2 hover:underline"
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="inline-flex items-center gap-1 text-label-md font-semibold text-[#0071E3] hover:underline flex-shrink-0"
                >
                  <span>Open</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-label-caps uppercase text-[#0071E3] mb-1">
            Missing a Discipline?
          </p>
          <h3 className="text-headline-sm text-[#1D1D1F]">
            Suggest a new category or submit an independent tool
          </h3>
        </div>
        <Link
          href="/submit"
          className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black"
        >
          <span>Submit Tool to Index</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
