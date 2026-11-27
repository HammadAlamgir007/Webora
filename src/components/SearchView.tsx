"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShieldCheck,
  ArrowUpRight,
  Info,
  CheckCircle2,
  SlidersHorizontal,
  Sparkles,
  BookOpen,
} from "lucide-react";
import {
  CURATED_STACKS,
  searchWebsites,
  type WebsiteItem,
} from "@/data/webora-data";

const FILTERS = [
  "All",
  "Free & Open Source",
  "Client-Side / Zero-Upload",
  "Freemium",
  "Paid / Commercial",
] as const;

type Filter = (typeof FILTERS)[number];

const SUGGESTED_INTENTS = [
  { label: "Client-side only (private)", query: "client side" },
  { label: "Batch compression", query: "compress" },
  { label: "Local AI models", query: "local ai" },
  { label: "Free open-source", query: "open source" },
];

function matchesFilter(site: WebsiteItem, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Free & Open Source") {
    return site.pricingModel === "Free" || site.pricingModel === "Open Source";
  }
  if (filter === "Client-Side / Zero-Upload") return Boolean(site.isClientSide);
  if (filter === "Freemium") return site.pricingModel === "Freemium";
  return (
    site.pricingModel === "Commercial" || site.pricingModel === "One-time Buy"
  );
}

export function SearchView({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>("All");
  const [strictPrivacy, setStrictPrivacy] = useState(false);
  const [sortBy, setSortBy] = useState<"curator" | "score" | "name">("curator");

  const baseResults = useMemo(
    () => searchWebsites(initialQuery),
    [initialQuery]
  );

  const results = useMemo(() => {
    let list = baseResults.filter((site) => matchesFilter(site, filter));
    if (strictPrivacy) list = list.filter((site) => site.zeroTrackers);
    if (sortBy === "score") {
      list = [...list].sort((a, b) => b.curatorScore - a.curatorScore);
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort(
        (a, b) =>
          Number(Boolean(b.zeroTrackers)) - Number(Boolean(a.zeroTrackers)) ||
          b.curatorScore - a.curatorScore
      );
    }
    return list;
  }, [baseResults, filter, strictPrivacy, sortBy]);

  const topMatch = results[0];
  const rest = results.slice(1);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      All: baseResults.length,
      "Free & Open Source": 0,
      "Client-Side / Zero-Upload": 0,
      Freemium: 0,
      "Paid / Commercial": 0,
    };
    baseResults.forEach((site) => {
      FILTERS.slice(1).forEach((f) => {
        if (matchesFilter(site, f)) c[f] += 1;
      });
    });
    return c;
  }, [baseResults]);

  const submitSearch = (value: string) => {
    const next = value.trim();
    router.push(next ? `/search?q=${encodeURIComponent(next)}` : "/search");
  };

  return (
    <div className="w-full">
      {/* Search hero */}
      <section className="relative w-full pt-10 pb-6 px-5 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-gradient-to-b from-[#d7e2ff]/35 via-[#e8e8ea]/20 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <nav className="flex items-center justify-center gap-2 text-label-md text-neutral-500 mb-4">
            <Link href="/" className="hover:text-[#1D1D1F]">
              Index
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-[#1D1D1F] font-medium">Discovery Search</span>
          </nav>
          <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-2">
            Search the Webora Index
          </h1>
          <p className="text-body-lg text-[#414753] max-w-2xl mx-auto mb-6">
            Query verified utilities by task, privacy posture, license, or
            platform. Every result is human-audited.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch(query);
            }}
            className="relative max-w-2xl mx-auto bg-white/95 backdrop-blur-xl rounded-full p-2 pl-4 flex items-center gap-2 border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.06)] focus-within:search-spotlight-active transition-all"
          >
            <Search
              className="w-5 h-5 text-[#0071E3] flex-shrink-0"
              strokeWidth={1.8}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, tasks, or categories..."
              className="w-full bg-transparent text-[#1D1D1F] text-body-md placeholder:text-neutral-400 focus:outline-none"
            />
            <div className="hidden sm:flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-500 font-mono text-[11px] border border-black/[0.05] mr-1">
              <span>↵</span>
            </div>
            <button
              type="submit"
              className="apple-press px-4 py-2.5 rounded-full bg-[#0071E3] text-white text-label-md font-medium hover:bg-[#005bb5] transition-all shadow-sm flex-shrink-0"
            >
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="text-label-caps uppercase tracking-wider text-neutral-400">
              Suggested Intents:
            </span>
            {SUGGESTED_INTENTS.map((intent) => (
              <button
                key={intent.label}
                type="button"
                onClick={() => submitSearch(intent.query)}
                className="apple-press px-3 py-1 rounded-full bg-white text-neutral-700 text-body-sm hover:text-[#1D1D1F] hover:bg-neutral-100 border border-black/[0.06] transition-all"
              >
                {intent.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="w-full bg-white/80 backdrop-blur-md sticky top-16 z-40 border-y border-black/[0.05] py-3">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`apple-press px-3.5 py-1.5 rounded-full text-label-md whitespace-nowrap transition-all ${
                    active
                      ? "bg-[#1D1D1F] text-white shadow-sm"
                      : "bg-white text-neutral-600 border border-black/[0.08] hover:text-[#1D1D1F]"
                  }`}
                >
                  {f} ({counts[f]})
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={strictPrivacy}
                onChange={(e) => setStrictPrivacy(e.target.checked)}
                className="sr-only peer"
              />
              <span className="relative w-9 h-5 rounded-full bg-[#E2E2E4] peer-checked:bg-[#0071E3] transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-full" />
              <span className="text-body-sm text-[#414753] inline-flex items-center gap-1">
                Zero trackers only
                <ShieldCheck className="w-3.5 h-3.5 text-[#0071E3]" />
              </span>
            </label>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "curator" | "score" | "name")
                }
                className="appearance-none pl-3 pr-8 py-1.5 rounded-full bg-white border border-black/[0.08] text-label-md text-[#1D1D1F] focus:outline-none cursor-pointer"
              >
                <option value="curator">Sort: Curator &amp; Privacy</option>
                <option value="score">Sort: Highest Rated</option>
                <option value="name">Sort: Alphabetical</option>
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <p className="text-label-caps uppercase tracking-wider text-neutral-400 mb-1">
              {initialQuery ? "Query Results" : "Full Index Browse"}
            </p>
            <h2 className="text-headline-md text-[#1D1D1F]">
              {initialQuery ? (
                <>
                  Results for &ldquo;{initialQuery}&rdquo;
                </>
              ) : (
                "All verified tools"
              )}
            </h2>
          </div>
          <p className="text-body-sm text-neutral-500">
            {results.length} vetted {results.length === 1 ? "entry" : "entries"}
            {strictPrivacy ? " • zero-tracker filtered" : ""}
          </p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-[28px] p-10 border border-[#E5E5EA] text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mx-auto mb-4">
              <Search className="w-5 h-5 text-neutral-400" />
            </div>
            <h3 className="text-headline-sm text-[#1D1D1F] mb-2">
              No exact matches in the index
            </h3>
            <p className="text-body-md text-neutral-500 max-w-md mx-auto mb-5">
              Try a broader task description, remove the privacy filter, or
              browse the curated categories instead.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFilter("All");
                  setStrictPrivacy(false);
                }}
                className="px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium"
              >
                Reset filters
              </button>
              <Link
                href="/categories"
                className="px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA]"
              >
                Browse categories
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-4">
              {topMatch && (
                <article className="relative p-6 md:p-8 rounded-[26px] bg-white border border-[#E5E5EA] shadow-[0_8px_28px_rgba(0,0,0,0.06)] overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0071E3] via-[#4a6bff] to-[#7b35ff]" />
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-14 h-14 rounded-2xl ${topMatch.iconBg} ${topMatch.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-lg shadow-sm flex-shrink-0`}
                      >
                        {topMatch.iconText}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-[#d7e2ff] text-[#0059b5] text-[10px] font-semibold uppercase tracking-wider">
                            {topMatch.rankLabel ?? "Top Match"}
                          </span>
                          {topMatch.zeroTrackers && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0071E3]">
                              <ShieldCheck className="w-3.5 h-3.5" /> Zero
                              telemetry
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <h3 className="text-headline-md text-[#1D1D1F]">
                            {topMatch.name}
                          </h3>
                          <span className="text-body-sm text-neutral-400 font-mono">
                            {topMatch.domain}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md text-[#1D1D1F] font-medium self-start">
                      {topMatch.pricingBadge}
                    </span>
                  </div>

                  <div className="mt-4 p-4 rounded-2xl bg-[#F9F9FB]">
                    <p className="text-label-caps uppercase tracking-wider text-[#0071E3] font-semibold mb-1">
                      Curator Task Fit
                    </p>
                    <p className="text-body-md text-[#414753]">
                      <strong className="text-[#1D1D1F]">
                        {topMatch.tagline}
                      </strong>
                    </p>
                  </div>

                  {topMatch.benchmarks && (
                    <div className="mt-3 p-4 rounded-2xl bg-white border border-black/[0.05]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-label-caps uppercase tracking-wider text-[#1D1D1F] font-semibold">
                          {topMatch.benchmarks.title}
                        </span>
                        <span className="text-label-caps uppercase tracking-wider text-[#0071E3] font-mono font-bold">
                          {topMatch.benchmarks.subtitle}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {topMatch.benchmarks.bars.map((bar) => (
                          <div key={bar.label}>
                            <div className="flex justify-between text-body-sm mb-1">
                              <span
                                className={
                                  bar.highlight
                                    ? "font-medium text-[#1D1D1F]"
                                    : "text-neutral-500"
                                }
                              >
                                {bar.label}
                              </span>
                              <span className="font-mono text-[#1D1D1F]">
                                {bar.valueLabel}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#E2E2E4] overflow-hidden">
                              <div
                                className={`h-full rounded-full ${bar.highlight ? "bg-[#0071E3]" : "bg-[#717785]"}`}
                                style={{ width: `${bar.percent}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mt-4">
                    {topMatch.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-[#F5F5F7] text-label-md text-[#414753]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-black/[0.06]">
                    <span className="text-body-sm text-neutral-500">
                      Vetted: {topMatch.lastChecked}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/website/${topMatch.slug}`}
                        className="apple-press px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[#1D1D1F] text-label-md font-medium"
                      >
                        Inspect Profile
                      </Link>
                      <a
                        href={topMatch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apple-press inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#0071E3] hover:bg-[#005bb5] text-white text-label-md font-medium shadow-sm"
                      >
                        Open Tool <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {rest.map((site) => (
                <article
                  key={site.slug}
                  className="p-5 md:p-6 rounded-[22px] bg-white border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0`}
                      >
                        {site.iconText}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-headline-sm text-[#1D1D1F]">
                            {site.name}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] font-medium text-[#414753]">
                            {site.pricingBadge}
                          </span>
                          {site.zeroTrackers && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[#0071E3]">
                              <ShieldCheck className="w-3 h-3" /> Zero
                              trackers
                            </span>
                          )}
                        </div>
                        <p className="text-body-sm text-neutral-400 font-mono mt-0.5">
                          {site.domain}
                        </p>
                        <p className="text-body-md text-[#414753] mt-2 leading-relaxed">
                          {site.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {site.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-[#F5F5F7] text-[11px] text-[#414753]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 flex-shrink-0">
                      <span className="text-[11px] uppercase tracking-wider text-neutral-400">
                        Score {site.curatorScore}/10
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/website/${site.slug}`}
                          aria-label={`Inspect ${site.name}`}
                          className="p-2 rounded-full hover:bg-[#F5F5F7] text-neutral-500"
                        >
                          <Info className="w-4 h-4" />
                        </Link>
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="apple-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[#1D1D1F] text-label-md font-medium"
                        >
                          Visit <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {results.length > 1 && (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-body-sm text-neutral-500">
                    Showing {results.length} of {baseResults.length} matched
                    entries
                  </span>
                  <Link
                    href="/categories"
                    className="text-label-md text-[#0071E3] font-medium hover:underline"
                  >
                    Browse full taxonomy →
                  </Link>
                </div>
              )}
            </div>

            {/* Inspector sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-4">
              <div className="p-6 rounded-[22px] bg-white border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-full bg-[#0071E3] text-white flex items-center justify-center">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-headline-md text-[#1D1D1F]">
                    How Webora vets results
                  </h3>
                </div>
                <p className="text-body-sm text-[#414753] leading-relaxed mb-4">
                  Unlike ad-supported directories, Webora engineers inspect
                  network traffic, verify data-purge claims, and test real-world
                  performance under laboratory conditions.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "No dark patterns or forced account walls.",
                    "Zero-tracker claims verified with packet capture.",
                    "Pricing and license terms reviewed line by line.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-body-sm text-[#414753]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0071E3] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 mt-4 text-label-md text-[#0071E3] font-medium hover:underline"
                >
                  Read the curation handbook →
                </Link>
              </div>

              <div className="p-6 rounded-[22px] bg-white border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-headline-md text-[#1D1D1F]">
                    Related collections
                  </h3>
                  <Link
                    href="/collections"
                    className="text-[11px] uppercase tracking-wider text-[#0071E3] font-semibold"
                  >
                    All
                  </Link>
                </div>
                <div className="space-y-2">
                  {CURATED_STACKS.slice(0, 3).map((stack) => (
                    <Link
                      key={stack.slug}
                      href="/collections"
                      className="block p-3 rounded-xl bg-[#F9F9FB] hover:bg-[#F5F5F7] transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                          {stack.badge}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#0071E3] transition-colors" />
                      </div>
                      <p className="text-body-sm font-semibold text-[#1D1D1F] mt-1">
                        {stack.title}
                      </p>
                      <p className="text-[12px] text-neutral-500 line-clamp-1 mt-0.5">
                        {stack.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-[22px] bg-[#F9F9FB] border border-black/[0.04]">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-[#0071E3]" />
                  <span className="text-label-caps uppercase tracking-wider text-[#1D1D1F] font-semibold">
                    Curator tip
                  </span>
                </div>
                <p className="text-body-sm text-[#414753] leading-relaxed">
                  Combine a task query with the zero-tracker toggle to isolate
                  tools that process your files locally — the safest default for
                  contracts, medical records, and client data.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
