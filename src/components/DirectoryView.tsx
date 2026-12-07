"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ToolLogo } from "./ToolLogo";
import { WebsiteCard } from "./WebsiteCard";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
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
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
                The complete A–Z index.
              </h1>
              <p className="text-body-lg text-[#414753] leading-relaxed">
                Filter by category, jump to a letter, or sort by score.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5">
        <div className="ds-panel p-4 flex flex-col gap-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`px-3 py-1.5 rounded-full text-label-md whitespace-nowrap transition-colors ${category === "all"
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
                  className={`px-3 py-1.5 rounded-full text-label-md whitespace-nowrap transition-colors ${category === cat.slug
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-[#F9F9FB] text-[#414753] hover:bg-[#F5F5F7]"
                    }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-shrink-0">
              <div className="relative w-full sm:w-auto sm:flex-1 lg:flex-none">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter the directory..."
                  className="ds-input w-full lg:w-60 pl-10 pr-3 py-2 text-[14.5px] placeholder:text-neutral-400"
                />
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="ds-input appearance-none pl-3.5 pr-8 py-2 text-[14px] font-medium cursor-pointer"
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
                  className={`p-1.5 rounded-full ${view === "list"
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
                  className={`p-1.5 rounded-full ${view === "grid"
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
          <div className="flex flex-wrap items-center gap-1 pt-3 border-t border-black/[0.06]">
            <button
              type="button"
              data-sound="key"
              onClick={() => setLetter("All")}
              className={`px-3 py-1.5 rounded-xl text-[12.5px] font-semibold cursor-pointer ${letter === "All"
                ? "bg-[#0D9488] text-white"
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
                  data-sound="key"
                  disabled={!enabled}
                  onClick={() => setLetter(char)}
                  className={`w-8 h-8 rounded-xl text-[12.5px] font-semibold transition-colors ${letter === char
                    ? "bg-[#171717] text-white"
                    : enabled
                      ? "text-[#404040] hover:bg-[#F5F5F7] cursor-pointer"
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
                data-sound="key"
                onClick={() => setLetter("#")}
                className={`w-8 h-8 rounded-xl text-[12.5px] font-semibold cursor-pointer ${letter === "#"
                  ? "bg-[#171717] text-white"
                  : "text-[#404040] hover:bg-[#F5F5F7]"
                  }`}
              >
                #
              </button>
            )}
            <span className="ml-auto font-mono text-[12px] text-neutral-500">
              {filtered.length} shown
            </span>
          </div>
        </div>
      </section>

      {/* Entries */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {filtered.length === 0 ? (
          <div className="ds-card p-8 text-center">
            <Search className="w-6 h-6 text-neutral-300 mx-auto mb-2.5" />
            <p className="text-body-md font-medium text-[#171717]">
              No entries match this combination
            </p>
            <p className="text-body-sm text-neutral-500 mt-1">
              Try another letter, category, or a shorter query.
            </p>
          </div>
        ) : view === "list" ? (
          <div className="flex flex-col gap-5">
            {grouped.map(([groupLetter, sites]) => (
              <div key={groupLetter}>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-xl bg-[#171717] text-white text-[12px] font-semibold flex items-center justify-center">
                    {groupLetter}
                  </span>
                  <span className="font-mono text-[12px] uppercase tracking-wider text-neutral-500">
                    {sites.length} {sites.length === 1 ? "entry" : "entries"}
                  </span>
                  <span className="flex-1 h-px bg-black/[0.06]" />
                </div>
                <div className="bg-white rounded-[20px] border border-black/[0.08] shadow-[var(--shadow-subtle)] overflow-hidden divide-y divide-black/[0.05]">
                  {sites.map((site) => (
                    <Link
                      key={site.slug}
                      href={`/website/${site.slug}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-[#FAFAF9] transition-colors group"
                    >
                      <ToolLogo site={site} size="xs" verified={site.isVerified} />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-semibold text-[#171717] group-hover:text-[#0D9488] transition-colors">
                            {site.name}
                          </span>
                          <span className="font-mono text-[12px] text-neutral-400">
                            {site.domain}
                          </span>
                        </span>
                        <span className="block text-[13px] text-neutral-500 truncate">
                          {site.subcategory} · {site.categoryName}
                        </span>
                      </span>
                      <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[12px] font-medium text-[#404040] flex-shrink-0">
                        {site.pricingBadge}
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-[#171717] w-8 text-right flex-shrink-0">
                        {site.curatorScore.toFixed(1)}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-[#0D9488] flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-3.5">
            {filtered.map((site, idx) => (
              <WebsiteCard key={site.slug} tool={site} index={idx} showScore />
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-body-sm text-neutral-500">
            Looking for a specific task instead of a name? Use the search index.
          </p>
          <Link
            href="/search"
            className="text-label-md text-[#0D9488] font-medium hover:underline"
          >
            Search by task →
          </Link>
        </div>
      </section>
    </div>
  );
}
