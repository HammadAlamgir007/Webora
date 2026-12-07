"use client";

import React, { useState, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  List,
} from "lucide-react";
import type { CategoryItem, WebsiteItem } from "@/data/webora-data";
import { WebsiteCard } from "./WebsiteCard";

const LICENSE_FILTERS = [
  "All Models",
  "Free",
  "Freemium",
  "Open Source",
  "One-time Buy",
  "Commercial",
  "Verify",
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

  const availableSubcategories = useMemo(() => {
    const allLabel = category.subcategories[0] ?? "All";
    const populatedFromCategory = category.subcategories
      .slice(1)
      .filter((s) =>
        tools.some((t) => t.subcategory.toLowerCase() === s.toLowerCase())
      );
    const seen = new Set(populatedFromCategory.map((s) => s.toLowerCase()));
    const dynamicExtras: string[] = [];
    for (const t of tools) {
      const sub = t.subcategory.trim();
      if (sub && !seen.has(sub.toLowerCase())) {
        seen.add(sub.toLowerCase());
        dynamicExtras.push(sub);
      }
    }
    return [allLabel, ...populatedFromCategory, ...dynamicExtras];
  }, [category.subcategories, tools]);

  const subParam = searchParams.get("sub");
  const selectedSub = useMemo(() => {
    if (!subParam) return availableSubcategories[0];
    const matched = availableSubcategories.find(
      (s) => s.toLowerCase() === subParam.toLowerCase()
    );
    return matched ?? category.subcategories[0];
  }, [subParam, availableSubcategories, category.subcategories]);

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
    if (selectedSub !== availableSubcategories[0]) {
      list = list.filter(
        (t) => t.subcategory.toLowerCase() === selectedSub.toLowerCase()
      );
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
  }, [tools, selectedSub, availableSubcategories, license, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <header className="pb-5 border-b border-black/[0.06]">
        <h1 className="text-display-hero text-[#171717] mb-2">{category.name}</h1>
        <p className="text-[16px] leading-relaxed text-[#52525b] max-w-2xl">{category.shortDesc}</p>
      </header>

      {tools.length > 0 && (
        <>
          {/* Subcategory & License Filter Bar */}
          <div className="py-3.5 space-y-2.5">
            <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0">
              {availableSubcategories.map((sub) => {
                const active = selectedSub === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    data-sound="key"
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
                    data-sound="key"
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
                    data-sound="key"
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
                    data-sound="key"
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
                  data-sound="remove"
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
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-3.5"
                    : "flex flex-col gap-3"
                }
              >
                {filteredTools.map((tool, idx) => (
                  <WebsiteCard
                    key={tool.slug}
                    tool={tool}
                    index={idx}
                    inspectLabel="Details"
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
