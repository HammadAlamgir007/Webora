"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
} from "lucide-react";
import {
  CURATED_STACKS,
  getWebsiteBySlug,
  type StackItem,
} from "@/data/webora-data";

const FILTERS = [
  "All Collections",
  "Developer Stacks",
  "AI Workbenches",
  "Privacy & Offline",
  "Student & Academic",
] as const;

type Filter = (typeof FILTERS)[number];

const TONE_CLASSES: Record<StackItem["badgeTone"], string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  blue: "bg-[#d7e2ff]/60 text-[#0059b5] border-[#0071E3]/10",
  slate: "bg-[#F5F5F7] text-[#414753] border-black/[0.05]",
  amber: "bg-amber-50 text-amber-800 border-amber-100",
};

function stackTools(stack: StackItem) {
  return stack.toolSlugs
    .map((slug) => getWebsiteBySlug(slug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));
}

export function CollectionsView() {
  const [filter, setFilter] = useState<Filter>("All Collections");
  const [sortBy, setSortBy] = useState<"curator" | "tools" | "name">("curator");
  const stacks = useMemo(() => {
    const list =
      filter === "All Collections"
        ? [...CURATED_STACKS]
        : CURATED_STACKS.filter((s) => s.category === filter);

    if (sortBy === "tools") {
      list.sort((a, b) => b.toolCount - a.toolCount);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [filter, sortBy]);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-2">
        <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
          Curated Collections &amp; Stacks
        </h1>
        <p className="text-body-lg text-[#414753] max-w-3xl leading-relaxed">
          Sets of tools that work well together.
        </p>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FILTERS.map((f) => {
              const active = filter === f;
              const count =
                f === "All Collections"
                  ? CURATED_STACKS.length
                  : CURATED_STACKS.filter((s) => s.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`apple-press px-4 py-2 rounded-full text-label-md whitespace-nowrap transition-all ${
                    active
                      ? "bg-[#1D1D1F] text-white shadow-sm"
                      : "bg-white text-neutral-600 border border-black/[0.08] hover:text-[#1D1D1F]"
                  }`}
                >
                  {f}{" "}
                  <span className="ml-1 font-mono text-[11px] opacity-70">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto">
            <span className="text-label-caps uppercase tracking-wider text-neutral-400">
              Sorted by
            </span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "curator" | "tools" | "name")
              }
              className="px-3 py-1.5 rounded-full bg-white border border-black/[0.08] text-label-md text-[#1D1D1F] focus:outline-none cursor-pointer"
            >
              <option value="curator">Curator Score</option>
              <option value="tools">Most Tools</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </section>

      {/* Collection grid */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 pb-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stacks.map((stack) => {
            const tools = stackTools(stack);
            return (
              <article
                key={stack.slug}
                className="bg-white rounded-[24px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] transition-shadow flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border inline-flex items-center gap-1 ${TONE_CLASSES[stack.badgeTone]}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                      {stack.badge}
                    </span>
                  </div>
                  <h3 className="text-headline-sm text-[#1D1D1F] leading-snug group-hover:text-[#0071E3] transition-colors">
                    {stack.title}
                  </h3>
                  <p className="text-body-sm text-[#414753] leading-relaxed mt-2 line-clamp-3">
                    {stack.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool.slug}
                        className="px-2 py-1 rounded bg-[#F5F5F7] text-[11px] text-[#414753]"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-5 mt-5 border-t border-black/[0.05] flex items-center justify-end">
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/search?q=${encodeURIComponent(stack.tags[0] ?? "")}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[#1D1D1F] text-label-md font-medium transition-colors"
                    >
                      View stack
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {stacks.length === 0 && (
          <div className="bg-white rounded-[24px] p-10 border border-[#E5E5EA] text-center">
            <Layers className="w-6 h-6 text-neutral-400 mx-auto mb-3" />
            <p className="text-body-md text-neutral-500">
              No stacks in this category yet. Try another filter.
            </p>
          </div>
        )}
      </section>


    </div>
  );
}
