"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES,
  WEBSITES,
  type WebsiteItem,
} from "@/data/webora-data";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

type SortMode = "name" | "score" | "category";

function initialOf(site: WebsiteItem) {
  const first = site.name.trim().charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : "#";
}

export function DirectoryView() {
  const [letter, setLetter] = useState<string>("All");
  const [category, setCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortMode>("name");
  const [view, setView] = useState<"list" | "grid">("list");
  const [query, setQuery] = useState("");

  const base = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WEBSITES.filter((site) => {
      const matchesCategory =
        category === "all" || site.categorySlug === category;
      const matchesQuery =
        !q ||
        [site.name, site.domain, site.categoryName, site.subcategory, ...site.tags]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const lettersWithEntries = useMemo(
    () => new Set(base.map(initialOf)),
    [base]
  );

  const filtered = useMemo(() => {
    const list =
      letter === "All" ? [...base] : base.filter((s) => initialOf(s) === letter);
    if (sortBy === "score") {
      list.sort((a, b) => b.curatorScore - a.curatorScore);
    } else if (sortBy === "category") {
      list.sort(
        (a, b) =>
          a.categoryName.localeCompare(b.categoryName) ||
          a.name.localeCompare(b.name)
      );
    } else {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [base, letter, sortBy]);

  const grouped = useMemo(() => {
    const map = new Map<string, WebsiteItem[]>();
    filtered.forEach((site) => {
      const key = initialOf(site);
      const bucket = map.get(key) ?? [];
      bucket.push(site);
      map.set(key, bucket);
    });
    return Array.from(map.entries()).sort(([a], [b]) =>
      a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b)
    );
  }, [filtered]);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full pt-10 pb-6 px-5 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-gradient-to-b from-[#d7e2ff]/35 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-label-caps uppercase tracking-wider text-neutral-500 mb-4">
            <Link href="/" className="hover:text-[#1D1D1F]">
              Index
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-[#1D1D1F]">Directory</span>
          </nav>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
                The complete A–Z index.
              </h1>
              <p className="text-body-lg text-[#414753] leading-relaxed">
                Every verified entry in the registry, in one alphabetical
                surface. Filter by category, jump to a letter, or sort by
                curator score.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/[0.06] text-[11px] text-[#414753] shadow-sm self-start">
              <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
              {WEBSITES.length} entries · {CATEGORIES.length} categories
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-4">
        <div className="bg-white rounded-[22px] border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] p-3 flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`px-3 py-1.5 rounded-full text-label-md whitespace-nowrap transition-colors ${
                  category === "all"
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-[#F9F9FB] text-[#414753] hover:bg-[#F5F5F7]"
                }`}
              >
                All categories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-full text-label-md whitespace-nowrap transition-colors ${
                    category === cat.slug
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-[#F9F9FB] text-[#414753] hover:bg-[#F5F5F7]"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="relative flex-1 lg:flex-none">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter the directory..."
                  className="w-full lg:w-56 pl-9 pr-3 py-1.5 rounded-full bg-[#F9F9FB] border border-black/[0.05] text-body-sm text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white"
                />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="appearance-none pl-3 pr-8 py-1.5 rounded-full bg-[#F9F9FB] border border-black/[0.05] text-label-md text-[#1D1D1F] focus:outline-none cursor-pointer"
                >
                  <option value="name">A → Z</option>
                  <option value="score">Highest score</option>
                  <option value="category">Category</option>
                </select>
                <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="inline-flex p-0.5 rounded-full bg-[#F9F9FB] border border-black/[0.05]">
                <button
                  type="button"
                  onClick={() => setView("list")}
                  aria-label="List view"
                  className={`p-1.5 rounded-full ${
                    view === "list"
                      ? "bg-white text-[#1D1D1F] shadow-sm"
                      : "text-neutral-400"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-full ${
                    view === "grid"
                      ? "bg-white text-[#1D1D1F] shadow-sm"
                      : "text-neutral-400"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Alphabet */}
          <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-black/[0.05]">
            <button
              type="button"
              onClick={() => setLetter("All")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                letter === "All"
                  ? "bg-[#0071E3] text-white"
                  : "text-neutral-500 hover:bg-[#F5F5F7]"
              }`}
            >
              All
            </button>
            {ALPHABET.map((char) => {
              const enabled = lettersWithEntries.has(char);
              return (
                <button
                  key={char}
                  type="button"
                  disabled={!enabled}
                  onClick={() => setLetter(char)}
                  className={`w-7 h-7 rounded-lg text-[11px] font-semibold transition-colors ${
                    letter === char
                      ? "bg-[#1D1D1F] text-white"
                      : enabled
                        ? "text-[#414753] hover:bg-[#F5F5F7]"
                        : "text-neutral-300 cursor-not-allowed"
                  }`}
                >
                  {char}
                </button>
              );
            })}
            {lettersWithEntries.has("#") && (
              <button
                type="button"
                onClick={() => setLetter("#")}
                className={`w-7 h-7 rounded-lg text-[11px] font-semibold ${
                  letter === "#"
                    ? "bg-[#1D1D1F] text-white"
                    : "text-[#414753] hover:bg-[#F5F5F7]"
                }`}
              >
                #
              </button>
            )}
            <span className="ml-auto font-mono text-[10px] text-neutral-400">
              {filtered.length} shown
            </span>
          </div>
        </div>
      </section>

      {/* Entries */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-[#E5E5EA] p-10 text-center">
            <Search className="w-6 h-6 text-neutral-300 mx-auto mb-3" />
            <p className="text-body-md font-medium text-[#1D1D1F]">
              No entries match this combination
            </p>
            <p className="text-body-sm text-neutral-500 mt-1">
              Try another letter, category, or a shorter query.
            </p>
          </div>
        ) : view === "list" ? (
          <div className="flex flex-col gap-6">
            {grouped.map(([groupLetter, sites]) => (
              <div key={groupLetter}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-lg bg-[#1D1D1F] text-white text-[11px] font-semibold flex items-center justify-center">
                    {groupLetter}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    {sites.length} {sites.length === 1 ? "entry" : "entries"}
                  </span>
                  <span className="flex-1 h-px bg-black/[0.06]" />
                </div>
                <div className="bg-white rounded-[20px] border border-[#E5E5EA] overflow-hidden divide-y divide-black/[0.04]">
                  {sites.map((site) => (
                    <Link
                      key={site.slug}
                      href={`/website/${site.slug}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#F9F9FB] transition-colors group"
                    >
                      <span
                        className={`w-9 h-9 rounded-xl ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-[10px] flex-shrink-0`}
                      >
                        {site.iconText}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-body-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                            {site.name}
                          </span>
                          <span className="font-mono text-[10px] text-neutral-400">
                            {site.domain}
                          </span>
                        </span>
                        <span className="block text-[11px] text-neutral-500 truncate">
                          {site.subcategory} · {site.categoryName}
                        </span>
                      </span>
                      <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] font-medium text-[#414753] flex-shrink-0">
                        {site.pricingBadge}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#1D1D1F] w-8 text-right flex-shrink-0">
                        {site.curatorScore.toFixed(1)}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#0071E3] flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((site) => (
              <Link
                key={site.slug}
                href={`/website/${site.slug}`}
                className="bg-white rounded-[20px] border border-[#E5E5EA] p-4 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow group"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span
                    className={`w-10 h-10 rounded-xl ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs`}
                  >
                    {site.iconText}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#0071E3]">
                    {site.curatorScore.toFixed(1)}
                  </span>
                </div>
                <h3 className="text-headline-md text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                  {site.name}
                </h3>
                <p className="text-[11px] text-neutral-400 font-mono">
                  {site.domain}
                </p>
                <p className="text-[12px] text-[#414753] leading-relaxed mt-2 line-clamp-2">
                  {site.tagline}
                </p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-black/[0.05]">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                    {site.subcategory}
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    {site.pricingBadge}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-neutral-500">
            Looking for a specific task instead of a name? Use the search index.
          </p>
          <Link
            href="/search"
            className="text-label-md text-[#0071E3] font-medium hover:underline"
          >
            Search by task →
          </Link>
        </div>
      </section>
    </div>
  );
}
