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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <header className="pb-6 border-b border-black/[0.06] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[12.5px] font-medium text-[#404040] mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>
              {entries.length} categories · {totalSubcategories} subcategories ·{" "}
              {totalListedTools} evaluated tools
            </span>
          </div>
          <h1 className="text-display-hero text-[#171717] mb-2">
            Software categories
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#52525b] max-w-2xl">
            Browse every category and jump into any subcategory to compare tools
            and pricing models.
          </p>
        </div>

        <div className="relative w-full lg:w-84">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories or subcategories..."
            aria-label="Filter categories or subcategories"
            className="ds-input w-full pl-10 pr-9 py-2.5 text-[14.5px] placeholder:text-neutral-400"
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
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 pt-5">
          {filteredEntries.map(({ category, listedCount, trendingCount }) => {
            const subs = category.subcategories.slice(1);
            return (
              <li
                key={category.slug}
                className={`flex flex-col justify-between gap-3 rounded-[20px] border p-4 hover-lift ${
                  category.isFeatured
                    ? "border-[#0D9488]/35 bg-gradient-to-br from-[#F0FDFA]/80 via-white to-[#FFF7ED]/40 sm:col-span-2 lg:col-span-4"
                    : "border-black/[0.08] bg-white"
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
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-[12px] font-semibold text-white">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          {category.priorityLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {trendingCount > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[12px] font-medium text-[#EA580C]">
                          <TrendingUp className="w-3 h-3" />
                          {trendingCount}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[12px] font-medium text-[#0F766E]">
                        {listedCount > 0 ? listedCount : category.toolCount} tools
                      </span>
                    </div>
                  </div>

                  <Link href={`/categories/${category.slug}`} className="group block">
                    <h2 className="text-[16.5px] font-semibold text-[#171717] group-hover:text-[#0D9488] transition-colors mb-1">
                      {category.name}
                    </h2>
                  </Link>
                  <p className="text-[14px] leading-relaxed text-[#52525b] line-clamp-2 mb-3">
                    {category.shortDesc}
                  </p>

                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-1">
                      {subs.map((sub) => {
                        const isMatch =
                          normalizedQuery.length > 0 &&
                          sub.toLowerCase().includes(normalizedQuery);
                        return (
                          <Link
                            key={sub}
                            href={`/categories/${category.slug}?sub=${encodeURIComponent(sub)}`}
                            className={`px-2.5 py-0.5 rounded-full text-[12px] font-medium transition-colors ${
                              isMatch
                                ? "bg-[#CCFBF1] text-[#0F766E]"
                                : "bg-[#F5F5F7] text-[#404040] hover:bg-[#E5E5EA] hover:text-[#171717]"
                            }`}
                          >
                            {sub}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between text-[13px]">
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
