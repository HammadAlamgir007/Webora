"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  UserCheck,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
  Plus,
} from "lucide-react";
import type { CategoryItem, WebsiteItem } from "@/data/webora-data";

const LICENSE_FILTERS = [
  "All Models",
  "Free",
  "Freemium",
  "Open Source",
  "Commercial",
] as const;

export function CategoryView({
  category,
  tools,
}: {
  category: CategoryItem;
  tools: WebsiteItem[];
}) {
  const [selectedSub, setSelectedSub] = useState(category.subcategories[0]);
  const [license, setLicense] =
    useState<(typeof LICENSE_FILTERS)[number]>("All Models");
  const [sortBy, setSortBy] = useState<"editorial" | "score" | "name">(
    "editorial"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const spotlightTools = tools.slice(0, 2);

  const filteredTools = useMemo(() => {
    let list = [...tools];
    if (selectedSub !== category.subcategories[0]) {
      const subMatches = list.filter(
        (t) => t.subcategory.toLowerCase() === selectedSub.toLowerCase()
      );
      if (subMatches.length > 0) list = subMatches;
    }
    if (license !== "All Models") {
      list = list.filter((t) => t.pricingModel === license);
    }
    if (sortBy === "score") {
      list.sort((a, b) => b.curatorScore - a.curatorScore);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [tools, selectedSub, category.subcategories, license, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-label-md text-neutral-500 mb-5">
        <Link href="/" className="hover:text-[#1D1D1F]">
          Explore
        </Link>
        <span>›</span>
        <Link href="/categories" className="hover:text-[#1D1D1F]">
          Categories
        </Link>
        <span>›</span>
        <span className="text-[#1D1D1F] font-medium">{category.name}</span>
      </div>

      {/* Category Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-black/[0.06]">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d7e2ff]/70 text-[#0059b5] text-[10px] font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
            {category.volumeLabel}
          </div>
          <h1 className="text-display-hero text-[#1D1D1F] mb-3">
            {category.name}
          </h1>
          <p className="text-body-lg text-[#414753] leading-relaxed mb-5">
            {category.longDesc}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-body-sm text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0071E3]" />
              {category.toolCount} Vetted Tools
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-neutral-400" />
              {category.updatedAgo}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-neutral-400" />
              Curated by {category.curator}
            </span>
          </div>
        </div>

        {/* Benchmark Pass Rate Card */}
        <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] min-w-[260px] flex items-center justify-between gap-4">
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Benchmark Pass Rate
            </p>
            <p className="text-headline-md text-[#1D1D1F]">
              {category.benchmarkPassRate}
            </p>
            <p className="text-label-md text-[#0071E3] mt-0.5">
              ↑ {category.benchmarkDelta}
            </p>
          </div>
          <svg
            className="w-16 h-10 text-[#0071E3]"
            viewBox="0 0 64 40"
            fill="none"
          >
            <path
              d="M4 34 L20 26 L36 28 L50 14 L60 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Subcategory & License Filter Bar */}
      <div className="py-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {category.subcategories.map((sub) => {
            const active = selectedSub === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className={`apple-press px-3.5 py-1.5 rounded-full text-label-md transition-all cursor-pointer ${
                  active
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-label-caps uppercase text-neutral-400 mr-1">
              License:
            </span>
            {LICENSE_FILTERS.map((lf) => (
              <button
                key={lf}
                type="button"
                onClick={() => setLicense(lf)}
                className={`px-3 py-1 rounded-full text-label-md transition-colors cursor-pointer ${
                  license === lf
                    ? "bg-[#d7e2ff] text-[#0059b5] font-semibold"
                    : "text-neutral-600 hover:bg-black/5"
                }`}
              >
                {lf}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "editorial" | "score" | "name")
              }
              className="px-3 py-1.5 rounded-full bg-white border border-black/[0.08] text-label-md text-[#1D1D1F] focus:outline-none"
            >
              <option value="editorial">SORT: Editorial Pick</option>
              <option value="score">SORT: Curator Score</option>
              <option value="name">SORT: Alphabetical</option>
            </select>

            <div className="inline-flex rounded-full bg-white border border-black/[0.08] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-full cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-[#F5F5F7] text-[#1D1D1F]"
                    : "text-neutral-400"
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-full cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#F5F5F7] text-[#1D1D1F]"
                    : "text-neutral-400"
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Curator's Vanguard Spotlight */}
      {spotlightTools.length > 0 && (
        <section className="py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-headline-sm text-[#1D1D1F] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
              Curator&apos;s Vanguard Spotlight
            </h2>
            <span className="text-label-caps uppercase text-neutral-400">
              Issue #42 Selection
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {spotlightTools.map((tool, idx) => (
              <div
                key={tool.slug}
                className="bg-white rounded-[26px] p-6 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs`}
                      >
                        {tool.iconText}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-headline-sm text-[#1D1D1F]">
                            {tool.name}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-[#0071E3] text-white text-[10px] font-semibold">
                            Rank 0{idx + 1}
                          </span>
                        </div>
                        <p className="text-body-sm text-neutral-400 font-mono">
                          {tool.domain} • {tool.subcategory}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-neutral-600">
                      {tool.pricingBadge}
                    </span>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-black/[0.06] h-44 mb-4">
                    <Image
                      src={tool.previewImage}
                      alt={`${tool.name} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <p className="text-body-md text-[#414753] italic mb-5">
                    &ldquo;{tool.description}&rdquo;
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-3 gap-3 py-3 px-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.04] mb-4">
                    {tool.specs.slice(0, 3).map((sp) => (
                      <div key={sp.label}>
                        <p className="text-[11px] text-neutral-400">
                          {sp.label}
                        </p>
                        <p className="text-body-sm font-semibold text-[#1D1D1F]">
                          {sp.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-label-md text-neutral-500">
                      {tool.footerNote}
                    </span>
                    <Link
                      href={`/website/${tool.slug}`}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071E3] text-white text-label-md font-medium hover:bg-[#005bb5]"
                    >
                      <span>Inspect Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Evaluated Directory Grid */}
      <section className="py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Evaluated Directory
            </p>
            <h2 className="text-headline-md text-[#1D1D1F]">
              Curated Systems ({filteredTools.length} of {category.toolCount})
            </h2>
          </div>
          <p className="text-body-sm text-neutral-400">
            Tested against the Webora Sovereign Integrity Benchmark for zero
            telemetry leakage.
          </p>
        </div>

        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              : "flex flex-col gap-4"
          }
        >
          {filteredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/website/${tool.slug}`}
              className="apple-card-hover bg-white rounded-[22px] p-5 border border-[#E5E5EA] flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs`}
                  >
                    {tool.iconText}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-[#0059b5]">
                    {tool.pricingBadge}
                  </span>
                </div>
                <h3 className="text-headline-sm text-[#1D1D1F] mb-0.5">
                  {tool.name}
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 mb-2">
                  {tool.subcategory}
                </p>
                <p className="text-body-sm text-[#414753] leading-relaxed line-clamp-3 mb-4">
                  {tool.tagline}
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between text-label-md">
                <span className="text-[#0071E3] font-medium">
                  Score: {tool.curatorScore}/10
                </span>
                <span className="text-neutral-400">{tool.footerNote}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Evaluation Criteria Charter */}
      <section className="py-8">
        <div className="bg-white rounded-[28px] p-6 md:p-10 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
          <p className="text-label-caps uppercase text-[#0071E3] mb-1">
            Webora Editorial Charter
          </p>
          <h2 className="text-headline-md text-[#1D1D1F] mb-2">
            Evaluation Criteria for {category.name}
          </h2>
          <p className="text-body-md text-[#414753] max-w-3xl mb-8">
            Unlike automated scrapers, every system listed on Webora undergoes
            direct empirical testing by human curators prior to inclusion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {category.evaluationCriteria.map((crit) => (
              <div
                key={crit.title}
                className="p-5 rounded-2xl bg-[#F9F9FB] border border-black/[0.04]"
              >
                <h3 className="text-headline-md text-[#1D1D1F] mb-2">
                  {crit.title}
                </h3>
                <p className="text-body-sm text-[#414753] leading-relaxed">
                  {crit.description}
                </p>
              </div>
            ))}
          </div>

          {category.faqs.length > 0 && (
            <div>
              <p className="text-label-caps uppercase text-neutral-400 mb-3">
                Frequently Inquired
              </p>
              <div className="divide-y divide-black/[0.06] border-t border-black/[0.06]">
                {category.faqs.map((faq, idx) => (
                  <div key={faq.question} className="py-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-left text-body-md font-medium text-[#1D1D1F] py-1 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 transition-transform ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <p className="mt-2 text-body-sm text-[#414753] leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Submission Banner */}
      <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-label-caps uppercase text-[#0071E3] mb-1">
            Community Submissions
          </p>
          <h3 className="text-headline-sm text-[#1D1D1F]">
            Building a novel tool in {category.name}?
          </h3>
          <p className="text-body-sm text-neutral-500">
            Submit your application or repository for human review within 72
            hours.
          </p>
        </div>
        <Link
          href="/submit"
          className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Tool to Index</span>
        </Link>
      </div>
    </div>
  );
}
