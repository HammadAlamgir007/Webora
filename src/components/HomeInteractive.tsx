"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bookmark,
  ChevronRight,
  Search,
  Sparkles,
} from "lucide-react";
import { WEBSITES, type WebsiteItem } from "@/data/webora-data";
import { ToolLogo } from "./ToolLogo";

const TRENDING_PILLS = [
  { label: "Write", query: "writing" },
  { label: "Focus", query: "focus" },
  { label: "Design", query: "design" },
  { label: "Code", query: "developer" },
  { label: "Privacy", query: "privacy" },
  { label: "Learn", query: "learning" },
];

const FILTER_TABS = [
  "All",
  "Free",
  "Freemium",
  "Open Source",
  "New",
] as const;

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    if (!query.trim()) {
      return [
        WEBSITES.find((w) => w.slug === "linear"),
        WEBSITES.find((w) => w.slug === "perplexity"),
        WEBSITES.find((w) => w.slug === "raycast"),
      ].filter((w): w is WebsiteItem => Boolean(w));
    }
    const q = query.trim().toLowerCase();
    return WEBSITES.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.tagline.toLowerCase().includes(q) ||
        w.categoryName.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim()
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search";
    router.push(target);
  };

  return (
    <div className="w-full">
      <div className="relative w-full max-w-xl z-20">
        <form
          onSubmit={handleSearch}
          className={`relative bg-white rounded-full p-1.5 pl-4 flex items-center gap-2 border border-black/[0.09] shadow-[0_12px_36px_-12px_rgba(20,20,22,0.18)] transition-all duration-300 ${
            focused ? "search-spotlight-active" : ""
          }`}
        >
          <Search
            className="w-4.5 h-4.5 text-[#0071E3] flex-shrink-0"
            strokeWidth={2}
          />
          <input
            type="text"
            autoComplete="off"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 160)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you need to do?"
            aria-label="Search Webora by task, name, or category"
            className="w-full bg-transparent text-[#141416] text-[14px] placeholder:text-[#a1a1aa] focus:outline-none py-2"
          />
          <div className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-black/[0.04] text-[#a1a1aa] font-mono text-[10px] mr-1">
            <span>⌘</span>
            <span>K</span>
          </div>
          <button
            type="submit"
            className="apple-press px-4 py-2.5 rounded-full bg-[#141416] text-white text-[12px] font-semibold hover:bg-black flex items-center gap-1.5 shadow-sm cursor-pointer flex-shrink-0"
          >
            <span className="hidden sm:inline">Search</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.4} />
          </button>
        </form>

        {focused && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl shadow-[0_24px_56px_-16px_rgba(20,20,22,0.22)] p-2 text-left z-30 animate-apple-fade-up">
            <div className="px-3 py-1.5 text-label-caps text-[#a1a1aa]">
              {query.trim() ? "Matches" : "Suggested launches"}
            </div>
            {suggestions.map((site) => (
              <Link
                key={site.slug}
                href={`/website/${site.slug}`}
                className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-black/[0.04] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ToolLogo site={site} size="xs" />
                  <span className="text-[13px] font-medium text-[#141416] truncate">
                    {site.name}
                  </span>
                  <span className="text-[10px] text-[#a1a1aa] truncate hidden sm:inline">
                    {site.subcategory}
                  </span>
                </div>
                <span className="text-[10px] font-medium text-[#0071E3] flex items-center gap-0.5 flex-shrink-0">
                  Open <ArrowUpRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
            {suggestions.length === 0 && (
              <p className="px-3 py-3 text-[12px] text-[#71717a]">
                No matches yet. Press Enter to search the full index.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mt-4 max-w-xl">
        <span className="text-[11px] text-[#a1a1aa] mr-1">Try:</span>
        {TRENDING_PILLS.map((pill) => (
          <Link
            key={pill.label}
            href={`/search?q=${encodeURIComponent(pill.query)}`}
            className="apple-press px-2.5 py-1 rounded-full bg-[#f6f6f7] text-[11px] font-medium text-[#55555e] hover:bg-[#ececee] hover:text-[#141416] border border-black/[0.04] transition-colors"
          >
            {pill.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function TrendingToolsGrid({
  initialTools,
}: {
  initialTools: WebsiteItem[];
}) {
  const [activeTab, setActiveTab] =
    useState<(typeof FILTER_TABS)[number]>("All");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const filteredTools = useMemo(() => {
    if (activeTab === "All") return initialTools;
    if (activeTab === "Free") {
      return WEBSITES.filter(
        (w) => w.pricingModel === "Free" || w.pricingModel === "Open Source"
      ).slice(0, 6);
    }
    if (activeTab === "Freemium") {
      return WEBSITES.filter((w) => w.pricingModel === "Freemium").slice(0, 6);
    }
    if (activeTab === "Open Source") {
      return WEBSITES.filter((w) => w.pricingModel === "Open Source").slice(0, 6);
    }
    return WEBSITES.filter((w) => w.isTrending || w.recentlyAdded).slice(0, 6);
  }, [activeTab, initialTools]);

  const toggleSave = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 border-t border-black/[0.06]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-label-caps text-[#a1a1aa] mb-2">Trending now</p>
          <h2 className="text-display-section text-[#141416]">
            What people are opening.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`apple-press px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#141416] text-white shadow-sm"
                    : "bg-white text-[#55555e] border border-black/[0.07] hover:text-[#141416] hover:bg-[#fafafa]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {filteredTools.map((tool) => {
          const isSaved = savedSlugs.includes(tool.slug);
          return (
            <div
              key={tool.slug}
              className="group flex flex-col rounded-[24px] border border-black/[0.06] bg-white overflow-hidden hover-lift"
            >
              <div className="relative h-24 bg-[#f6f6f7] overflow-hidden">
                <div className="absolute inset-0 dot-grid opacity-60" />
                <span className="absolute -right-4 -bottom-7 font-display text-[7rem] leading-none text-black/[0.045] select-none">
                  {tool.name.charAt(0)}
                </span>
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                  <div>
                    <p className="text-[13px] font-semibold text-[#141416] leading-tight">
                      {tool.name}
                    </p>
                    <p className="text-[10px] text-[#a1a1aa] font-mono">
                      {tool.domain}
                    </p>
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-md text-[9px] font-semibold text-[#55555e]">
                    {tool.pricingBadge}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSave(tool.slug)}
                    aria-label={`Save ${tool.name}`}
                    className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                      isSaved
                        ? "bg-[#0071E3] border-[#0071E3] text-white"
                        : "bg-white/80 backdrop-blur-md border-black/[0.06] text-[#71717a] hover:text-[#141416]"
                    }`}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      fill={isSaved ? "currentColor" : "none"}
                    />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-md text-[9px] font-medium text-[#55555e]">
                  <Sparkles className="w-2.5 h-2.5 text-[#0071E3]" />
                  {tool.footerNote}
                </div>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <p className="text-[12px] text-[#55555e] leading-relaxed line-clamp-2 mb-3">
                  {tool.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {tool.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={tag}
                      className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${
                        idx === 0
                          ? "bg-[#f0f5ff] text-[#0059b5]"
                          : "bg-[#f6f6f7] text-[#55555e]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-3 border-t border-black/[0.05] flex items-center justify-between">
                  <span className="inline-flex items-baseline gap-1">
                    <span className="text-[15px] font-semibold text-[#141416]">
                      {tool.curatorScore.toFixed(1)}
                    </span>
                    <span className="text-[9px] text-[#a1a1aa]">/ 10</span>
                  </span>
                  <Link
                    href={`/website/${tool.slug}`}
                    className="apple-press inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#f6f6f7] hover:bg-[#ececee] text-[10px] font-semibold text-[#141416] transition-colors"
                  >
                    View <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
