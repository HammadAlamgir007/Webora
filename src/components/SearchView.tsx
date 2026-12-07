"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import type { ListingPage } from "@/data/listing";
import { PlaceCard } from "./PlaceCard";
import { ToolLogo } from "./ToolLogo";
import {
  Search,
  X,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from "lucide-react";
import {
  WEBSITES,
  searchWebsites,
} from "@/data/webora-data";

const SUGGESTED_INTENTS = [
  { label: "Test a REST API", query: "api client rest postman bruno" },
  { label: "Check SSL certificate", query: "ssl tls certificate checker" },
  { label: "Find keywords", query: "find keywords for my website" },
  { label: "Audit 500 pages", query: "audit 500 pages" },
  { label: "Medical calculator", query: "medical calculator" },
  { label: "Record music online", query: "record music online" },
  { label: "Compress PDF", query: "compress pdf" },
  { label: "Compress video", query: "compress video handbrake" },
  { label: "Client-side only", filter: "client-side" },
  { label: "Free open-source", filter: "open-source" },
];

export function SearchView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get("q") ?? "Compress PDF without losing quality";

  const [inputValue, setInputValue] = useState(initialQ);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "open-source" | "client-side" | "freemium"
  >("all");
  const [zeroStorageOnly, setZeroStorageOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rank" | "score">("rank");
  const [indexMatches, setIndexMatches] = useState<ListingPage | null>(null);

  useEffect(() => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/listings?q=${encodeURIComponent(trimmed)}&includeCurated=1`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data: ListingPage = await res.json();
        setIndexMatches(data);
      } catch {
        // Ignore aborted or failed background lookups
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [inputValue]);

  const results = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    let list =
      /\bpdf\b/i.test(q) && /\b(compress|merge|split|edit)\b/i.test(q)
        ? WEBSITES.filter(
          (w) =>
            w.slug === "stirling-pdf" ||
            w.slug === "tinywow" ||
            w.slug === "pdfgear" ||
            w.slug === "ilovepdf"
        )
        : searchWebsites(inputValue);

    if (list.length === 0) {
      list = WEBSITES.slice(0, 6);
    }

    if (activeFilter === "open-source") {
      list = list.filter((w) => w.pricingModel === "Open Source");
    } else if (activeFilter === "client-side") {
      list = list.filter((w) => w.isClientSide);
    } else if (activeFilter === "freemium") {
      list = list.filter((w) => w.pricingModel === "Freemium");
    }

    if (zeroStorageOnly) {
      list = list.filter((w) => w.isClientSide || w.zeroTrackers);
    }

    if (sortBy === "score") {
      list = [...list].sort((a, b) => b.curatorScore - a.curatorScore);
    }
    return list;
  }, [inputValue, activeFilter, zeroStorageOnly, sortBy]);

  const topMatch = results[0];
  const secondaryResults = results.slice(1);
  const dedupedIndexMatches = useMemo(() => {
    if (!indexMatches?.items?.length) return [];
    const shownDomains = new Set(
      results.map((r) => r.domain.replace(/^www\./, "").toLowerCase())
    );
    const out = [];
    for (const item of indexMatches.items) {
      const dom = item.domain.replace(/^www\./, "").toLowerCase();
      if (shownDomains.has(dom)) continue;
      shownDomains.add(dom);
      out.push(item);
      if (out.length >= 6) break;
    }
    return out;
  }, [indexMatches, results]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace(`/search?q=${encodeURIComponent(inputValue)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
      {/* Top breadcrumb & telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div className="flex flex-wrap items-center gap-2 text-label-md text-neutral-500">
          <Link href="/" className="hover:text-[#171717] transition-colors">
            Index
          </Link>
          <span>/</span>
          <span>Task Query</span>
          <span>/</span>
          <span className="text-[#0D9488] font-medium">
            {inputValue.trim() || "All Tools"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFBF1]/60 text-[#0F766E] text-[12.5px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
          {results.length} matching destinations
        </span>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-white rounded-2xl px-5 py-3.5 border border-black/[0.1] shadow-[var(--shadow-subtle)] focus-within:border-[#0D9488] focus-within:search-spotlight-active flex items-center gap-3 mb-5 transition-all"
      >
        <Search className="w-5 h-5 text-[#0D9488] flex-shrink-0" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search by task, website name, or category..."
          className="w-full bg-transparent text-body-lg text-[#1D1D1F] focus:outline-none"
        />
        {inputValue && (
          <button
            type="button"
            data-sound="remove"
            onClick={() => setInputValue("")}
            className="p-1 text-neutral-400 hover:text-[#1D1D1F] cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="hidden sm:inline-flex px-2.5 py-1 rounded-lg bg-[#F5F5F7] text-[11px] font-mono text-neutral-500 border border-black/[0.06] cursor-pointer"
        >
          RETURN ↵
        </button>
      </form>

      {/* Suggested Intents */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3.5">
        <span className="text-label-caps uppercase text-neutral-400 mr-1">
          Suggested Intents:
        </span>
        {SUGGESTED_INTENTS.map((intent) => (
          <button
            key={intent.label}
            type="button"
            data-sound="key"
            onClick={() => {
              if (intent.query) {
                setInputValue(intent.query);
                setActiveFilter("all");
              }
              if (intent.filter === "client-side") setActiveFilter("client-side");
              if (intent.filter === "open-source") setActiveFilter("open-source");
            }}
            className="apple-press px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[13px] font-medium text-[#404040] hover:text-[#171717] hover:border-[#0D9488]/40 cursor-pointer"
          >
            {intent.label}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-black/[0.06] mb-4">
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pb-1 sm:pb-0">
          {[
            { id: "all", label: `All (${results.length})` },
            { id: "open-source", label: "Free & Open Source" },
            { id: "client-side", label: "Client-Side / Zero-Upload" },
            { id: "freemium", label: "Freemium" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-sound="key"
              onClick={() =>
                setActiveFilter(
                  tab.id as "all" | "open-source" | "client-side" | "freemium"
                )
              }
              className={`apple-press shrink-0 px-3.5 py-1.5 rounded-full text-label-md transition-colors cursor-pointer ${activeFilter === tab.id
                ? "bg-[#1D1D1F] text-white"
                : "bg-white text-[#414753] border border-black/[0.07] hover:text-[#1D1D1F]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-label-md text-[#414753] cursor-pointer select-none">
            <button
              type="button"
              role="switch"
              aria-checked={zeroStorageOnly}
              data-sound={zeroStorageOnly ? "remove" : "pop"}
              onClick={() => setZeroStorageOnly((v) => !v)}
              className={`w-9 h-5 rounded-full transition-colors p-0.5 cursor-pointer ${zeroStorageOnly ? "bg-[#0D9488]" : "bg-neutral-300"
                }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${zeroStorageOnly ? "translate-x-4" : "translate-x-0"
                  }`}
              />
            </button>
            <span>Zero server storage</span>
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "rank" | "score")}
            className="px-3 py-1.5 rounded-full bg-white border border-black/[0.08] text-label-md text-[#1D1D1F]"
          >
            <option value="rank">Sort: Curator &amp; Privacy Rank</option>
            <option value="score">Sort: Highest Curator Score</option>
          </select>
        </div>
      </div>

      {/* Search results stream */}
      <div className="space-y-3.5">
        {/* Top Match Card */}
        {topMatch && (
          <div className="bg-white rounded-2xl p-4 border-2 border-[#0D9488]/30 shadow-[0_6px_20px_rgba(13,148,136,0.06)]">
            <div className="flex flex-wrap items-start justify-between gap-2.5 mb-2.5">
              <div className="flex items-center gap-2.5">
                <ToolLogo site={topMatch} size="sm" verified={topMatch.isVerified} />
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#0D9488] text-white text-[10px] font-semibold uppercase tracking-wider">
                      {topMatch.rankLabel ?? "TOP MATCH • VERIFIED 100%"}
                    </span>
                    {topMatch.isClientSide && (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#0F766E]">
                        <ShieldCheck className="w-3 h-3" />
                        Audited Local Execution
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <h2 className="text-[17px] font-semibold text-[#1D1D1F]">
                      {topMatch.name}
                    </h2>
                    <span className="text-[11.5px] text-neutral-400 font-mono">
                      {topMatch.domain}
                    </span>
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-[#1D1D1F]">
                {topMatch.pricingBadge}
              </span>
            </div>

            <p className="text-[13px] text-[#414753] leading-snug mb-2.5">
              {topMatch.tagline}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {topMatch.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10.5px] font-medium"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2.5 border-t border-black/[0.05] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11.5px] text-neutral-400">
                {topMatch.categoryName} · {topMatch.subcategory}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/website/${topMatch.slug}`}
                  className="apple-press px-3 py-1.5 rounded-full border border-black/[0.1] text-[12px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  Details
                </Link>
                <a
                  href={topMatch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0D9488] text-white text-[12px] font-medium hover:bg-[#005bb5]"
                >
                  <span>Open {topMatch.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Ranked Results */}
        {secondaryResults.map((tool, idx) => (
          <div
            key={tool.slug}
            style={{ "--enter-delay": `${Math.min(idx, 8) * 30}ms` } as React.CSSProperties}
            className="animate-card-enter apple-card-hover bg-white rounded-2xl p-3 sm:p-3.5 border border-[#E5E5EA] shadow-[0_2px_6px_rgba(0,0,0,0.02)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Link
                      href={`/website/${tool.slug}`}
                      className="text-[14.5px] font-semibold text-[#1D1D1F] hover:text-[#0D9488]"
                    >
                      {tool.name}
                    </Link>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {tool.domain}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] font-medium text-[#414753]">
                      {tool.pricingBadge}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#414753] leading-snug mt-1 mb-2">
                    {tool.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {tool.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] text-[#414753]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 flex-shrink-0">
                <span className="text-[10.5px] font-mono text-neutral-500 text-right">
                  {tool.footerNote}
                </span>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/website/${tool.slug}`}
                    aria-label={`Inspect ${tool.name}`}
                    className="p-1.5 rounded-full border border-black/[0.08] text-neutral-500 hover:text-[#1D1D1F]"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-press inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[12px] font-medium text-[#1D1D1F]"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {inputValue.trim() && dedupedIndexMatches.length > 0 && (
          <div className="pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-headline-md text-[#171717]">
                More websites from open index ({indexMatches?.total ?? dedupedIndexMatches.length})
              </h3>
              <Link
                href="/sources"
                className="text-[13px] text-[#737373] underline hover:text-[#171717]"
              >
                Data sources
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {dedupedIndexMatches.map((place) => (
                <PlaceCard
                  key={`${place.source}:${place.domain}:${place.name}`}
                  place={place}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
