"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ChevronRight,
  ArrowUpRight,
  Bookmark,
  BadgeCheck,
} from "lucide-react";
import { WEBSITES, type WebsiteItem } from "@/data/webora-data";

const TRENDING_PILLS = [
  { label: "Claude 3.5 Sonnet", query: "claude" },
  { label: "Perplexity", query: "perplexity" },
  { label: "Figma", query: "mobbin" },
  { label: "Linear", query: "linear" },
  { label: "Raycast", query: "raycast" },
  { label: "Midjourney", query: "midjourney" },
];

const FILTER_TABS = [
  "All",
  "Free",
  "Freemium",
  "Open Source",
  "Recently Trending",
] as const;

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    if (!query.trim()) {
      return [
        WEBSITES.find((w) => w.slug === "linear")!,
        WEBSITES.find((w) => w.slug === "perplexity")!,
        WEBSITES.find((w) => w.slug === "raycast")!,
      ].filter(Boolean);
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
      : "/search?q=compress+pdf";
    router.push(target);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full max-w-2xl mx-auto mt-8 z-20">
        <form
          onSubmit={handleSearch}
          className={`relative bg-white/95 backdrop-blur-xl rounded-full p-2 pl-4 flex items-center gap-2 border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_42px_rgba(0,0,0,0.09)] transition-all duration-300 ${
            focused ? "search-spotlight-active" : ""
          }`}
        >
          <Search
            className="w-5 h-5 text-[#0071E3] flex-shrink-0"
            strokeWidth={1.8}
          />
          <input
            type="text"
            autoComplete="off"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for? (e.g. compress PDF, AI models, markdown...)"
            className="w-full bg-transparent text-[#1D1D1F] text-body-md placeholder:text-neutral-400 focus:outline-none"
          />
          <div className="hidden sm:flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-500 font-mono text-[11px] tracking-tight border border-black/[0.05] mr-1">
            <span>⌘</span>
            <span>K</span>
          </div>
          <button
            type="submit"
            className="apple-press px-4 py-2.5 rounded-full bg-[#0071E3] text-white text-label-md tracking-tight hover:bg-[#005bb5] transition-all flex items-center gap-1.5 shadow-sm cursor-pointer flex-shrink-0"
          >
            <span>Explore</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </button>
        </form>

        {focused && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_48px_rgba(0,0,0,0.12)] border border-black/[0.08] p-2 flex flex-col gap-1 text-left z-30">
            <div className="px-3 py-1 text-label-caps uppercase tracking-wider text-neutral-400">
              Suggested Direct Launches
            </div>
            {suggestions.map((site) => (
              <Link
                key={site.slug}
                href={`/website/${site.slug}`}
                className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-neutral-50 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-lg ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center text-[11px] font-bold shadow-sm flex-shrink-0`}
                  >
                    {site.iconText}
                  </div>
                  <span className="text-body-md font-medium text-[#1D1D1F] truncate">
                    {site.name}
                  </span>
                  <span className="text-label-md text-neutral-400 truncate hidden sm:inline">
                    {site.subcategory}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#0071E3] font-medium flex items-center gap-0.5 flex-shrink-0">
                  Jump <ArrowUpRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Popular Pill Tags */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4 max-w-2xl mx-auto">
        <span className="text-label-md text-neutral-500 mr-1">Trending:</span>
        {TRENDING_PILLS.map((pill) => (
          <Link
            key={pill.label}
            href={`/search?q=${encodeURIComponent(pill.query)}`}
            className="apple-press px-3 py-1 rounded-full bg-white text-neutral-700 text-label-md hover:text-[#1D1D1F] hover:bg-neutral-100/80 border border-black/[0.06] shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all"
          >
            {pill.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function TrendingToolsGrid({ initialTools }: { initialTools: WebsiteItem[] }) {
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
    <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <p className="text-label-caps uppercase tracking-wider text-neutral-500 mb-1">
            Live Spotlight
          </p>
          <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
            Trending across the index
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
                className={`apple-press px-3.5 py-1.5 rounded-full text-label-md transition-all cursor-pointer ${
                  active
                    ? "bg-[#1D1D1F] text-white shadow-sm"
                    : "bg-white text-neutral-600 border border-black/[0.06] hover:text-[#1D1D1F]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTools.map((tool) => {
          const isSaved = savedSlugs.includes(tool.slug);
          return (
            <div
              key={tool.slug}
              className="apple-card-hover bg-white rounded-[24px] p-6 border border-[#E5E5EA] flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <Link
                    href={`/website/${tool.slug}`}
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-semibold text-sm shadow-sm flex-shrink-0`}
                    >
                      {tool.iconText}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-headline-sm text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                          {tool.name}
                        </h3>
                        {tool.isVerified && (
                          <BadgeCheck className="w-4 h-4 text-[#0071E3] flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-body-sm text-neutral-400 font-mono">
                        {tool.domain}
                      </p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleSave(tool.slug)}
                    aria-label={`Save ${tool.name}`}
                    className={`p-2 rounded-full border transition-colors cursor-pointer ${
                      isSaved
                        ? "bg-[#0071E3]/10 border-[#0071E3]/30 text-[#0071E3]"
                        : "bg-transparent border-black/[0.06] text-neutral-400 hover:text-[#1D1D1F]"
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={isSaved ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <p className="text-body-md text-[#414753] leading-relaxed line-clamp-3 mb-5">
                  {tool.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tool.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        idx === 0
                          ? "bg-[#0071E3]/10 text-[#0059b5]"
                          : "bg-[#F5F5F7] text-[#414753]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.05] flex items-center justify-between">
                <span className="text-label-md text-neutral-400">
                  {tool.footerNote}
                </span>
                <Link
                  href={`/website/${tool.slug}`}
                  className="apple-press inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-label-md font-medium text-[#1D1D1F] transition-colors"
                >
                  <span>Visit Website</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
