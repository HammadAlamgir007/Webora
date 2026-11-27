"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { WEBSITES, getWebsiteBySlug, type WebsiteItem } from "@/data/webora-data";

const MAX_TOOLS = 4;

function priceLabel(site: WebsiteItem) {
  const tier = site.pricingTiers[0];
  return tier ? `${tier.name} · ${tier.price}` : site.pricingModel;
}

export function CompareView({ initialSlugs }: { initialSlugs: string[] }) {
  const [selected, setSelected] = useState<string[]>(
    initialSlugs.slice(0, MAX_TOOLS)
  );
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const tools = selected
    .map((slug) => getWebsiteBySlug(slug))
    .filter((site): site is WebsiteItem => Boolean(site));

  const available = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WEBSITES.filter((site) => {
      if (selected.includes(site.slug)) return false;
      if (!q) return true;
      return [site.name, site.categoryName, site.subcategory, ...site.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    }).slice(0, 9);
  }, [query, selected]);

  const bestScore = tools.reduce(
    (max, site) => Math.max(max, site.curatorScore),
    0
  );

  const toggle = (slug: string) => {
    setCopied(false);
    setSelected((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length >= MAX_TOOLS
          ? prev
          : [...prev, slug]
    );
  };

  const copyShareLink = async () => {
    const url = `${window.location.origin}/compare?tools=${selected.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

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
            <Link href="/phases" className="hover:text-[#1D1D1F]">
              Platform
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-[#0059b5] font-semibold">Compare</span>
          </nav>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
                Compare tools, side by side.
              </h1>
              <p className="text-body-lg text-[#414753] leading-relaxed">
                Put up to four verified entries on one bench. Scores, pricing,
                platforms, privacy posture, and capability counts — no sponsored
                ordering.
              </p>
            </div>
            <button
              type="button"
              onClick={copyShareLink}
              disabled={selected.length === 0}
              className="apple-press inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-black/[0.08] text-[#1D1D1F] text-label-md font-medium hover:bg-[#F5F5F7] disabled:opacity-40 disabled:cursor-not-allowed self-start"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" /> Link copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Share comparison
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Picker */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-6">
        <div className="bg-white rounded-[24px] border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] p-4 md:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-label-caps uppercase tracking-wider text-neutral-400 mr-1">
                Selected
              </span>
              {tools.map((site) => (
                <span
                  key={site.slug}
                  className="inline-flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.05]"
                >
                  <span
                    className={`w-5 h-5 rounded-md ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-[8px]`}
                  >
                    {site.iconText}
                  </span>
                  <span className="text-label-md font-medium text-[#1D1D1F]">
                    {site.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggle(site.slug)}
                    aria-label={`Remove ${site.name}`}
                    className="p-0.5 rounded-full text-neutral-400 hover:text-red-600 hover:bg-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {selected.length === 0 && (
                <span className="text-body-sm text-neutral-400">
                  Nothing selected yet.
                </span>
              )}
              <span className="font-mono text-[10px] text-neutral-400">
                {selected.length}/{MAX_TOOLS}
              </span>
            </div>

            <div className="relative w-full lg:w-72 flex-shrink-0">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search entries to add..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-[#F9F9FB] border border-black/[0.05] text-body-sm text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white"
              />
            </div>
          </div>

          {selected.length < MAX_TOOLS && (
            <div className="mt-3 pt-3 border-t border-black/[0.05]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
                  {query.trim() ? "Matching entries" : "Suggested additions"}
                </span>
                <span className="text-[11px] text-neutral-400">
                  Click to add
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {available.map((site) => (
                  <button
                    key={site.slug}
                    type="button"
                    onClick={() => toggle(site.slug)}
                    className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F9F9FB] hover:bg-[#F5F5F7] border border-black/[0.03] text-left transition-colors group"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-[10px] flex-shrink-0`}
                    >
                      {site.iconText}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-body-sm font-semibold text-[#1D1D1F] truncate">
                        {site.name}
                      </span>
                      <span className="block text-[10px] text-neutral-400 truncate">
                        {site.categoryName}
                      </span>
                    </span>
                    <Plus className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#0071E3] flex-shrink-0" />
                  </button>
                ))}
              </div>
              {available.length === 0 && (
                <p className="text-body-sm text-neutral-400 py-2">
                  No more entries match that query.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Comparison table */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        {tools.length === 0 ? (
          <div className="bg-white rounded-[26px] border border-[#E5E5EA] p-10 text-center">
            <Layers className="w-7 h-7 text-neutral-300 mx-auto mb-3" />
            <h2 className="text-headline-sm text-[#1D1D1F] mb-2">
              Add a tool to start comparing
            </h2>
            <p className="text-body-sm text-neutral-500 max-w-md mx-auto">
              Pick up to four entries above. The comparison updates instantly
              and can be shared as a link.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-[26px] border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-black/[0.06]">
                    <th className="sticky left-0 z-10 bg-white p-4 w-40 align-bottom">
                      <span className="text-label-caps uppercase tracking-wider text-neutral-400 font-semibold">
                        Bench
                      </span>
                    </th>
                    {tools.map((site) => (
                      <th
                        key={site.slug}
                        className="p-4 align-bottom min-w-[190px]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-10 h-10 rounded-xl ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                            >
                              {site.iconText}
                            </span>
                            <div className="min-w-0">
                              <Link
                                href={`/website/${site.slug}`}
                                className="block text-body-md font-semibold text-[#1D1D1F] hover:text-[#0071E3] truncate"
                              >
                                {site.name}
                              </Link>
                              <span className="block text-[10px] text-neutral-400 truncate">
                                {site.domain}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggle(site.slug)}
                            aria-label={`Remove ${site.name}`}
                            className="p-1 rounded-full text-neutral-300 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-body-sm">
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Curator Score
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4">
                        <span
                          className={`inline-flex items-baseline gap-1 ${
                            site.curatorScore === bestScore
                              ? "text-[#0071E3] font-bold"
                              : "text-[#1D1D1F] font-semibold"
                          }`}
                        >
                          {site.curatorScore.toFixed(1)}
                          <span className="text-[10px] font-normal text-neutral-400">
                            / 10
                          </span>
                          {site.curatorScore === bestScore && (
                            <span className="ml-1 text-[9px] uppercase tracking-wider text-emerald-600">
                              best
                            </span>
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Category
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4 text-[#414753]">
                        {site.categoryName}
                        <span className="block text-[10px] text-neutral-400">
                          {site.subcategory}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Pricing
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4">
                        <span className="inline-flex px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] font-medium text-[#414753]">
                          {site.pricingBadge}
                        </span>
                        <span className="block text-[11px] text-neutral-500 mt-1">
                          {priceLabel(site)}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Platforms
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4 text-[#414753]">
                        {site.platforms.join(" · ")}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Privacy posture
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4">
                        <div className="flex flex-col gap-1">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] ${
                              site.zeroTrackers
                                ? "text-emerald-700"
                                : "text-neutral-400"
                            }`}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {site.zeroTrackers
                              ? "Zero trackers verified"
                              : "Standard telemetry"}
                          </span>
                          {site.isClientSide && (
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#0071E3]">
                              <Lock className="w-3.5 h-3.5" />
                              Client-side execution
                            </span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Capability count
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4 text-[#414753]">
                        {site.features.length} pillars · {site.strengths.length}{" "}
                        strengths
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Core capabilities
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4 align-top">
                        <ul className="space-y-1.5">
                          {site.features.slice(0, 3).map((feature) => (
                            <li
                              key={feature.title}
                              className="flex items-start gap-1.5 text-[12px] text-[#414753]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0071E3] mt-0.5 flex-shrink-0" />
                              {feature.title}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Best for
                    </th>
                    {tools.map((site) => (
                      <td
                        key={site.slug}
                        className="p-4 text-[12px] text-[#414753] leading-relaxed"
                      >
                        {site.tagline}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-black/[0.04]">
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Last checked
                    </th>
                    {tools.map((site) => (
                      <td
                        key={site.slug}
                        className="p-4 font-mono text-[11px] text-neutral-500"
                      >
                        {site.lastChecked}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="sticky left-0 z-10 bg-white p-4 font-medium text-neutral-500">
                      Profile
                    </th>
                    {tools.map((site) => (
                      <td key={site.slug} className="p-4">
                        <div className="flex flex-wrap gap-2">
                          <Link
                            href={`/website/${site.slug}`}
                            className="apple-press inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[11px] font-medium hover:bg-black"
                          >
                            Inspect
                          </Link>
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="apple-press inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[11px] font-medium hover:bg-[#E8E8EA]"
                          >
                            Visit <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-neutral-500 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
            Scores are editorial, never sponsored. Pricing reflects the free
            tier where one exists.
          </p>
          <Link
            href="/search"
            className="text-label-md text-[#0071E3] font-medium hover:underline"
          >
            Find more entries →
          </Link>
        </div>
      </section>
    </div>
  );
}
