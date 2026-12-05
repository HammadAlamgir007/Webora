"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  List,
} from "lucide-react";
import type { CategoryItem, WebsiteItem } from "@/data/webora-data";
import { ToolLogo } from "./ToolLogo";

const LICENSE_FILTERS = [
  "All Models",
  "Free",
  "Freemium",
  "Open Source",
  "Commercial",
] as const;

export function CategoryView({
  category,
  tools,
}: {
  category: CategoryItem;
  tools: WebsiteItem[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const subParam = searchParams.get("sub");
  const selectedSub = useMemo(() => {
    if (!subParam) return category.subcategories[0];
    const matched = category.subcategories.find(
      (s) => s.toLowerCase() === subParam.toLowerCase()
    );
    return matched ?? category.subcategories[0];
  }, [subParam, category.subcategories]);

  const handleSelectSub = (sub: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sub === category.subcategories[0]) {
      params.delete("sub");
    } else {
      params.set("sub", sub);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const [license, setLicense] =
    useState<(typeof LICENSE_FILTERS)[number]>("All Models");
  const [sortBy, setSortBy] = useState<"editorial" | "score" | "name">(
    "editorial"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredTools = useMemo(() => {
    let list = [...tools];
    if (selectedSub !== category.subcategories[0]) {
      const subMatches = list.filter(
        (t) => t.subcategory.toLowerCase() === selectedSub.toLowerCase()
      );
      if (subMatches.length > 0) list = subMatches;
    }
    if (license !== "All Models") {
      list = list.filter((t) => t.pricingModel === license);
    }
    if (sortBy === "score") {
      list.sort((a, b) => b.curatorScore - a.curatorScore);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [tools, selectedSub, category.subcategories, license, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-6">
      <header className="pb-4 border-b border-black/[0.06]">
        <h1 className="text-display-hero text-[#1D1D1F] mb-1.5">{category.name}</h1>
        <p className="text-[14px] text-[#414753] max-w-2xl">{category.shortDesc}</p>
      </header>

      {tools.length > 0 && (
        <>
          {/* Subcategory & License Filter Bar */}
          <div className="py-3.5 space-y-2.5">
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0">
          {category.subcategories.map((sub) => {
            const active = selectedSub === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => handleSelectSub(sub)}
                className={`apple-press shrink-0 px-3.5 py-1.5 rounded-full text-label-md transition-all cursor-pointer ${active
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
                  }`}
              >
                {sub}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0">
            <span className="shrink-0 text-label-caps uppercase text-neutral-400 mr-1">
              License:
            </span>
            {LICENSE_FILTERS.map((lf) => (
              <button
                key={lf}
                type="button"
                onClick={() => setLicense(lf)}
                className={`apple-press shrink-0 px-3 py-1 rounded-full text-label-md transition-colors cursor-pointer ${license === lf
                    ? "bg-[#CCFBF1] text-[#0F766E] font-semibold"
                    : "text-neutral-600 hover:bg-black/5"
                  }`}
              >
                {lf}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "editorial" | "score" | "name")
              }
              className="px-3 py-1.5 rounded-full bg-white border border-black/[0.08] text-label-md text-[#1D1D1F] focus:outline-none"
            >
              <option value="editorial">SORT: Editorial Pick</option>
              <option value="score">SORT: Curator Score</option>
              <option value="name">SORT: Alphabetical</option>
            </select>

            <div className="inline-flex rounded-full bg-white border border-black/[0.08] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-full cursor-pointer ${viewMode === "grid"
                    ? "bg-[#F5F5F7] text-[#1D1D1F]"
                    : "text-neutral-400"
                  }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-full cursor-pointer ${viewMode === "list"
                    ? "bg-[#F5F5F7] text-[#1D1D1F]"
                    : "text-neutral-400"
                  }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Evaluated Directory Grid */}
      <section className="py-4">
        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-6 text-center">
            <p className="text-headline-md text-[#1D1D1F] mb-1.5">
              No tools match this filter
            </p>
            <p className="text-body-sm text-[#414753] mb-4">
              Try switching the license model or resetting the subcategory filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setLicense("All Models");
                handleSelectSub(category.subcategories[0]);
              }}
              className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3"
                : "flex flex-col gap-2.5"
            }
          >
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/website/${tool.slug}`}
                className="apple-card-hover bg-white rounded-2xl p-3 sm:p-3.5 border border-[#E5E5EA] flex flex-col justify-between gap-2 shadow-[0_2px_6px_rgba(0,0,0,0.02)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                      <div className="min-w-0">
                        <h3 className="text-[14.5px] font-semibold leading-snug text-[#1D1D1F] truncate">
                          {tool.name}
                        </h3>
                        <p className="text-[10.5px] uppercase tracking-wider text-neutral-400 truncate">
                          {tool.subcategory}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] font-medium text-[#0F766E] shrink-0">
                      {tool.pricingBadge}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#414753] leading-snug line-clamp-2">
                    {tool.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px]">
                  <span className="text-[#71717a] truncate font-mono">{tool.domain}</span>
                  <span className="text-[#0D9488] font-medium shrink-0">Details →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
        </>
      )}
    </div>
  );
}
