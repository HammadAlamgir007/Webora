"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, Sparkles, TrendingUp, X } from "lucide-react";
import type { CategoryItem } from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";

export interface CategoryDirectoryEntry {
  category: CategoryItem;
  listedCount: number;
  trendingCount: number;
}

export function CategoriesDirectoryClient({
  entries,
  totalListedTools,
}: {
  entries: CategoryDirectoryEntry[];
  totalListedTools: number;
}) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    if (!normalizedQuery) return entries;
    return entries.filter(({ category }) => {
      const inName = category.name.toLowerCase().includes(normalizedQuery);
      const inDesc = category.shortDesc.toLowerCase().includes(normalizedQuery);
      const inSubs = category.subcategories
        .slice(1)
        .some((sub) => sub.toLowerCase().includes(normalizedQuery));
      return inName || inDesc || inSubs;
    });
  }, [entries, normalizedQuery]);

  const totalSubcategories = useMemo(
    () =>
      entries.reduce(
        (sum, { category }) => sum + Math.max(0, category.subcategories.length - 1),
        0
      ),
    [entries]
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-6">
      <header className="pb-5 border-b border-black/[0.06] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11.5px] font-medium text-[#414753] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>
              {entries.length} categories · {totalSubcategories} subcategories ·{" "}
              {totalListedTools} evaluated tools
            </span>
          </div>
          <h1 className="text-display-hero text-[#1D1D1F] mb-1.5">
            Software categories
          </h1>
          <p className="text-[14px] text-[#414753] max-w-2xl">
            Browse every category and jump into any subcategory to compare tools
            and pricing models.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories or subcategories..."
            aria-label="Filter categories or subcategories"
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-[#E5E5EA] text-body-sm text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:border-[#0D9488] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#1D1D1F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {filteredEntries.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-headline-md text-[#1D1D1F] mb-2">
            No matching categories
          </p>
          <p className="text-body-sm text-[#414753] mb-5">
            Try another keyword or clear your filter to view all{" "}
            {entries.length} categories.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md cursor-pointer"
          >
            Show all categories
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4">
          {filteredEntries.map(({ category, listedCount, trendingCount }) => {
            const subs = category.subcategories.slice(1);
            return (
              <li
                key={category.slug}
                className={`flex flex-col justify-between gap-2.5 rounded-2xl border p-3.5 hover-lift shadow-[0_2px_6px_rgba(0,0,0,0.02)] ${
                  category.isFeatured
                    ? "border-[#0D9488]/35 bg-gradient-to-br from-[#F0FDFA]/70 via-white to-[#FFF7ED]/40 sm:col-span-2 lg:col-span-4"
                    : "border-[#E5E5EA] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/categories/${category.slug}`}
                        className={`w-9 h-9 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center flex-shrink-0`}
                        aria-label={category.name}
                      >
                        <CategoryIcon icon={category.icon} className="w-4 h-4" />
                      </Link>
                      {category.priorityLabel && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-[10.5px] font-semibold text-white">
                          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                          {category.priorityLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {trendingCount > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[10.5px] font-medium text-[#EA580C]">
                          <TrendingUp className="w-2.5 h-2.5" />
                          {trendingCount}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[10.5px] font-medium text-[#0F766E]">
                        {listedCount > 0 ? listedCount : category.toolCount} tools
                      </span>
                    </div>
                  </div>

                  <Link href={`/categories/${category.slug}`} className="group block">
                    <h2 className="text-[15.5px] font-semibold text-[#1D1D1F] group-hover:text-[#0D9488] transition-colors mb-1">
                      {category.name}
                    </h2>
                  </Link>
                  <p className="text-[12px] leading-snug text-[#414753] line-clamp-2 mb-2.5">
                    {category.shortDesc}
                  </p>

                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {subs.map((sub) => {
                        const isMatch =
                          normalizedQuery.length > 0 &&
                          sub.toLowerCase().includes(normalizedQuery);
                        return (
                          <Link
                            key={sub}
                            href={`/categories/${category.slug}?sub=${encodeURIComponent(sub)}`}
                            className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                              isMatch
                                ? "bg-[#CCFBF1] text-[#0F766E]"
                                : "bg-[#F5F5F7] text-[#414753] hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
                            }`}
                          >
                            {sub}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="pt-3.5 border-t border-black/[0.05] flex items-center justify-between text-[12px]">
                  <span className="text-neutral-400">{category.updatedAgo}</span>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0D9488] hover:underline"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
