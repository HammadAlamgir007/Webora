"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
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
  const [saved, setSaved] = useState<string[]>([]);

  const featured =
    CURATED_STACKS.find((s) => s.slug === "essential-modern-developers") ??
    CURATED_STACKS[0];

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

  const toggleSave = (slug: string) => {
    setSaved((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const featuredTools = stackTools(featured);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-2">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[640px] h-[280px] bg-gradient-to-b from-[#d7e2ff]/35 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />
        <nav className="flex items-center gap-2 text-label-caps uppercase tracking-wider text-neutral-500 mb-4">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Index
          </Link>
          <span className="text-neutral-300">/</span>
          <span className="text-[#1D1D1F]">Discovery</span>
          <span className="text-neutral-300">/</span>
          <span className="text-[#0059b5] font-semibold">Curated Stacks</span>
        </nav>
        <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
          Curated Collections &amp; Stacks
        </h1>
        <p className="text-body-lg text-[#414753] max-w-3xl leading-relaxed">
          Opinionated digital workbenches, sovereign developer toolkits, and
          human-vetted website bundles curated by independent practitioners.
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

      {/* Featured spotlight */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 mt-8 mb-14">
        <div className="bg-white rounded-[28px] p-6 md:p-10 border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.04)] relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#d7e2ff]/30 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#d7e2ff] text-[#0059b5] text-[10px] font-semibold uppercase tracking-wider">
                  Featured Stack
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#414753] text-[10px] font-semibold inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Verified zero-telemetry
                </span>
                <span className="font-mono text-[11px] text-neutral-400">
                  {featured.updatedLabel}
                </span>
              </div>
              <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight mb-2">
                {featured.title}
              </h2>
              <p className="text-body-md text-[#414753] leading-relaxed">
                {featured.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0 bg-[#F9F9FB]/80 backdrop-blur-md p-4 rounded-2xl border border-black/[0.04]">
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-start sm:items-end">
                  <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                    Curation Score
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-headline-md text-[#0071E3] font-bold">
                      9.9
                    </span>
                    <span className="text-body-sm text-neutral-400">/ 10</span>
                  </div>
                </div>
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 36 36"
                    fill="none"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="15.9"
                      stroke="#E2E2E4"
                      strokeWidth="3"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15.9"
                      stroke="#0071E3"
                      strokeWidth="3"
                      strokeDasharray="99, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <ShieldCheck className="w-4 h-4 text-[#0071E3] absolute" />
                </div>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => toggleSave(featured.slug)}
                  className={`apple-press flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-label-md font-medium shadow-sm transition-colors ${
                    saved.includes(featured.slug)
                      ? "bg-[#d7e2ff] text-[#0059b5]"
                      : "bg-white border border-black/[0.08] text-[#1D1D1F] hover:bg-[#F5F5F7]"
                  }`}
                >
                  <Bookmark
                    className="w-4 h-4"
                    fill={
                      saved.includes(featured.slug) ? "currentColor" : "none"
                    }
                  />
                  {saved.includes(featured.slug) ? "Saved" : "Save Stack"}
                </button>
                <Link
                  href={`/search?q=${encodeURIComponent(featured.tags[0] ?? "")}`}
                  className="apple-press flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#0071E3] hover:bg-[#005bb5] text-white text-label-md font-medium shadow-sm"
                >
                  Explore All {featured.toolCount} Tools
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {featuredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/website/${tool.slug}`}
                className="p-4 rounded-2xl bg-[#F9F9FB] hover:bg-[#F5F5F7] border border-black/[0.03] transition-colors group flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-[11px]`}
                  >
                    {tool.iconText}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white text-[10px] text-neutral-500 border border-black/[0.04]">
                    {tool.subcategory}
                  </span>
                </div>
                <div>
                  <h4 className="text-body-md font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                    {tool.name}
                  </h4>
                  <p className="text-body-sm text-neutral-500 line-clamp-2 mt-1">
                    {tool.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Collection grid */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="text-headline-md text-[#1D1D1F]">
              Specialized Workbenches
            </h2>
            <p className="text-body-sm text-neutral-500 mt-1">
              Hand-picked by software architects, researchers, and digital
              minimalists.
            </p>
          </div>
          <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
            Showing {stacks.length} bundles
          </span>
        </div>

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
                    <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400 font-mono">
                      <Star className="w-3 h-3" />
                      {stack.savesLabel}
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
                    {stack.toolCount > tools.length && (
                      <span className="px-2 py-1 rounded bg-[#F5F5F7] text-[11px] text-neutral-400">
                        +{stack.toolCount - tools.length} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="pt-5 mt-5 border-t border-black/[0.05] flex items-center justify-between">
                  <span className="text-[11px] text-neutral-400">
                    {stack.updatedLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleSave(stack.slug)}
                      aria-label={`Save ${stack.title}`}
                      className={`p-1.5 rounded-full transition-colors ${
                        saved.includes(stack.slug)
                          ? "text-[#0071E3] bg-[#d7e2ff]/50"
                          : "text-neutral-400 hover:text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={
                          saved.includes(stack.slug) ? "currentColor" : "none"
                        }
                      />
                    </button>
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

      {/* Deep dive banner */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="bg-white rounded-[28px] p-6 md:p-10 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
              <span className="text-label-caps uppercase tracking-wider text-[#0071E3] font-bold">
                Curator Deep Dive
              </span>
            </div>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight mb-2">
              The Distraction-Free Knowledge Stack
            </h2>
            <p className="text-body-md text-[#414753] leading-relaxed">
              A side-by-side audit of four foundational tools for researchers,
              essayists, and digital architects — all built on durable,
              local-first file formats.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F9F9FB] max-w-xs">
              <div className="w-9 h-9 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center font-bold font-mono text-[11px] flex-shrink-0">
                KL
              </div>
              <p className="text-[12px] text-[#414753] leading-snug">
                &ldquo;Zero vendor lock-in; your archive stays legible in
                Markdown 40 years from now.&rdquo;
              </p>
            </div>
            <Link
              href="/search?q=markdown"
              className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black whitespace-nowrap"
            >
              Read the audit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
