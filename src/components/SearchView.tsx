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
  Lightbulb,
  ChevronRight,
} from "lucide-react";
import {
  WEBSITES,
  CURATED_STACKS,
  searchWebsites,
} from "@/data/webora-data";

const SUGGESTED_INTENTS = [
  { label: "Client-side only (private)", filter: "client-side" },
  { label: "Compress PDF", query: "compress pdf" },
  { label: "Local AI models", query: "ollama" },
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
      q.includes("pdf") || q.includes("compress")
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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace(`/search?q=${encodeURIComponent(inputValue)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
      {/* Top breadcrumb & telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-label-md text-neutral-500">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Index
          </Link>
          <span>/</span>
          <span>Task Query</span>
          <span>/</span>
          <span className="text-[#0D9488] font-medium">
            {inputValue.trim() || "All Tools"}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFBF1]/60 text-[#0F766E] text-[11px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
          {results.length} verified utilities indexed in 12ms
        </span>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-white rounded-full px-5 py-3 border border-black/[0.08] shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex items-center gap-3 mb-4"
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
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <span className="text-label-caps uppercase text-neutral-400 mr-1">
          Suggested Intents:
        </span>
        {SUGGESTED_INTENTS.map((intent) => (
          <button
            key={intent.label}
            type="button"
            onClick={() => {
              if (intent.query) setInputValue(intent.query);
              if (intent.filter === "client-side") setActiveFilter("client-side");
              if (intent.filter === "open-source") setActiveFilter("open-source");
            }}
            className="apple-press px-3 py-1 rounded-full bg-white border border-black/[0.07] text-label-md text-[#414753] hover:text-[#1D1D1F] cursor-pointer"
          >
            {intent.label}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black/[0.06] mb-6">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: `All (${results.length})` },
            { id: "open-source", label: "Free & Open Source" },
            { id: "client-side", label: "Client-Side / Zero-Upload" },
            { id: "freemium", label: "Freemium" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveFilter(
                  tab.id as "all" | "open-source" | "client-side" | "freemium"
                )
              }
              className={`apple-press px-3.5 py-1.5 rounded-full text-label-md transition-colors cursor-pointer ${activeFilter === tab.id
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

      {/* Main 2-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Top Match Card */}
          {topMatch && (
            <div className="bg-white rounded-[26px] p-6 border-2 border-[#0D9488]/30 shadow-[0_6px_24px_rgba(13,148,136,0.07)]">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <ToolLogo site={topMatch} size="md" verified={topMatch.isVerified} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#0D9488] text-white text-[10px] font-semibold uppercase tracking-wider">
                        {topMatch.rankLabel ?? "TOP MATCH • VERIFIED 100%"}
                      </span>
                      {topMatch.isClientSide && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F766E]">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Audited Local Execution
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <h2 className="text-headline-md text-[#1D1D1F]">
                        {topMatch.name}
                      </h2>
                      <span className="text-body-sm text-neutral-400 font-mono">
                        {topMatch.domain}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md font-medium text-[#1D1D1F]">
                  {topMatch.pricingBadge}
                </span>
              </div>

              <div className="rounded-2xl bg-[#F2F7FF] border border-[#0D9488]/15 p-4 mb-4">
                <p className="text-label-caps uppercase text-[#0F766E] mb-1">
                  Curator Task Fit
                </p>
                <p className="text-body-md text-[#1D1D1F] leading-relaxed">
                  {topMatch.tagline}
                </p>
              </div>

              {topMatch.benchmarks && (
                <div className="rounded-2xl bg-[#F9F9FB] border border-black/[0.05] p-4 mb-4">
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="font-semibold uppercase tracking-wider text-neutral-500">
                      {topMatch.benchmarks.title}
                    </span>
                    <span className="font-mono font-semibold text-[#0D9488]">
                      {topMatch.benchmarks.subtitle}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {topMatch.benchmarks.bars.map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-xs text-neutral-600 mb-1">
                          <span>{bar.label}</span>
                          <span
                            className={`font-mono ${bar.highlight
                              ? "text-[#0D9488] font-semibold"
                              : ""
                              }`}
                          >
                            {bar.valueLabel}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-neutral-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${bar.highlight ? "bg-[#0D9488]" : "bg-neutral-500"
                              }`}
                            style={{ width: `${bar.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-5">
                {topMatch.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-medium"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-black/[0.05] flex flex-wrap items-center justify-between gap-3">
                <span className="text-label-md text-neutral-400">
                  Vetted: {topMatch.lastChecked} • {topMatch.footerNote}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/website/${topMatch.slug}`}
                    className="apple-press px-4 py-2 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                  >
                    Inspect Tech Specs
                  </Link>
                  <a
                    href={topMatch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D9488] text-white text-label-md font-medium hover:bg-[#005bb5]"
                  >
                    <span>Open {topMatch.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Ranked Results */}
          {secondaryResults.map((tool) => (
            <div
              key={tool.slug}
              className="apple-card-hover bg-white rounded-[22px] p-5 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/website/${tool.slug}`}
                        className="text-headline-sm text-[#1D1D1F] hover:text-[#0D9488]"
                      >
                        {tool.name}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-[#414753]">
                        {tool.pricingBadge}
                      </span>
                    </div>
                    <p className="text-body-sm text-neutral-400 font-mono mb-2">
                      {tool.domain}
                    </p>
                    <p className="text-body-md text-[#414753] leading-relaxed mb-3">
                      {tool.tagline}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] text-[#414753]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 flex-shrink-0">
                  <span className="text-[11px] font-mono text-neutral-500 text-right">
                    {tool.footerNote}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/website/${tool.slug}`}
                      aria-label={`Inspect ${tool.name}`}
                      className="p-2 rounded-full border border-black/[0.08] text-neutral-500 hover:text-[#1D1D1F]"
                    >
                      <Info className="w-4 h-4" />
                    </Link>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-label-md font-medium text-[#1D1D1F]"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {inputValue.trim() && indexMatches && indexMatches.items.length > 0 && (
            <div className="pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-headline-md text-[#1D1D1F]">
                  Matching websites from open index ({indexMatches.total})
                </h3>
                <Link
                  href="/sources"
                  className="text-[12px] text-[#71717a] underline hover:text-[#1D1D1F]"
                >
                  Data sources
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {indexMatches.items.slice(0, 6).map((place) => (
                  <PlaceCard
                    key={`${place.source}:${place.domain}:${place.name}`}
                    place={place}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-headline-sm text-[#1D1D1F]">
                How Siftly Vets Tools
              </h3>
            </div>
            <p className="text-body-sm text-[#414753] leading-relaxed mb-4">
              Unlike generic ad-supported directories, Siftly engineers inspect
              network traffic, verify data purge claims, and test output quality
              under laboratory conditions.
            </p>
            <ul className="space-y-3 text-body-sm text-[#414753] mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-[#1D1D1F]">No Dark Patterns:</strong>{" "}
                  Excludes sites that hide downloads behind subscription traps.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-[#1D1D1F]">
                    Telemetry Verification:
                  </strong>{" "}
                  Client-side badges undergo network capture verification.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-[#1D1D1F]">Output Integrity:</strong>{" "}
                  Retains selectable text, outlines, and high-DPI clarity.
                </span>
              </li>
            </ul>
            <Link
              href="/about"
              className="text-label-md font-medium text-[#0D9488] hover:underline"
            >
              Read our full curation handbook →
            </Link>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-headline-sm text-[#1D1D1F]">
                Related Collections
              </h3>
              <Link
                href="/collections"
                className="text-[11px] font-semibold uppercase text-[#0D9488]"
              >
                All
              </Link>
            </div>
            <div className="space-y-2.5">
              {CURATED_STACKS.slice(0, 3).map((stack) => (
                <Link
                  key={stack.slug}
                  href="/collections"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#F9F9FB] hover:bg-[#F1F1F4] transition-colors group"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                      {stack.toolCount} Tools Curated
                    </p>
                    <p className="text-body-sm font-semibold text-[#1D1D1F] truncate">
                      {stack.title}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0D9488] flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFBEB] rounded-[24px] p-5 border border-amber-200/70">
            <p className="text-label-caps uppercase text-amber-800 flex items-center gap-1.5 mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" /> Curator Tip
            </p>
            <p className="text-body-sm text-amber-950/80 leading-relaxed">
              If your PDF is primarily text and vector shapes, selecting
              standard Ghostscript downsampling preserves all selectable text
              while reducing sizes by up to 85%.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
