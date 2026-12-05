"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { CURATED_STACKS, WEBSITES, getWebsiteBySlug } from "@/data/webora-data";

const STACK_FILTERS = [
  "All Collections",
  "Developer Stacks",
  "AI Workbenches",
  "Privacy & Offline",
  "Student & Academic",
] as const;

const SOVEREIGN_SLUGS = [
  "ghostty",
  "raycast",
  "zed",
  "supabase",
  "linear",
  "typst",
  "excalidraw",
  "bruno",
];

const KNOWLEDGE_SLUGS = [
  "obsidian",
  "ia-writer",
  "readwise-reader",
  "heptabase",
];

export default function CollectionsPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof STACK_FILTERS)[number]>("All Collections");
  const [savedStack, setSavedStack] = useState(false);

  const sovereignTools = useMemo(
    () =>
      SOVEREIGN_SLUGS.map((s) => getWebsiteBySlug(s)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const knowledgeTools = useMemo(
    () =>
      KNOWLEDGE_SLUGS.map((s) => getWebsiteBySlug(s)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  const filteredWorkbenches = useMemo(() => {
    if (activeFilter === "All Collections") return CURATED_STACKS;
    return CURATED_STACKS.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-label-md text-neutral-500 mb-3">
          <Link href="/" className="hover:text-[#1D1D1F]">
            INDEX
          </Link>
          <span>/</span>
          <span>DISCOVERY</span>
          <span>/</span>
          <span className="text-[#0D9488] font-semibold">CURATED STACKS</span>
        </div>
        <h1 className="text-display-hero text-[#1D1D1F] mb-3">
          Curated Collections &amp; Stacks
        </h1>
        <p className="text-body-lg text-[#414753] max-w-2xl">
          Opinionated digital workbenches, sovereign developer toolkits, and
          human-vetted website bundles curated by independent practitioners.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-black/[0.06] mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {STACK_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`apple-press px-3.5 py-1.5 rounded-full text-label-md transition-colors cursor-pointer ${
                activeFilter === f
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="text-label-md text-neutral-400">
          Showing {filteredWorkbenches.length} primary bundles
        </span>
      </div>

      {/* Featured Stack Hero: Sovereign Developer Toolkit */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E5EA] shadow-[0_2px_12px_rgba(0,0,0,0.03)] mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-[#CCFBF1] text-[#0F766E] text-[10px] font-semibold uppercase tracking-wider">
                Phase 2 Featured Stack
              </span>
              <span className="text-[11px] font-medium text-emerald-700">
                • Verified Zero-Telemetry
              </span>
              <span className="text-[11px] text-neutral-400">
                Updated Q1 2025
              </span>
            </div>
            <h2 className="text-headline-lg text-[#1D1D1F] mb-2">
              The Sovereign Developer Toolkit (2025 Edition)
            </h2>
            <p className="text-body-md text-[#414753] leading-relaxed">
              Eight uncompromising utilities assembled for high-throughput
              engineers. Eliminating SaaS lock-in, latency bloat, and persistent
              surveillance telemetry in modern development loops.
            </p>
          </div>

          <div className="bg-[#F9F9FB] rounded-2xl p-4 border border-black/[0.05] flex flex-col items-end gap-3 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Curation Score
                </p>
                <p className="text-headline-md text-[#0D9488]">
                  9.9 <span className="text-xs text-neutral-400">/ 10</span>
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSavedStack((s) => !s)}
                className={`apple-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-label-md font-medium cursor-pointer ${
                  savedStack
                    ? "bg-[#0D9488]/10 border-[#0D9488]/30 text-[#0F766E]"
                    : "bg-white border-black/[0.08] text-[#1D1D1F]"
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={savedStack ? "currentColor" : "none"}
                />
                <span>{savedStack ? "Saved" : "Save Stack"}</span>
              </button>
              <Link
                href="/search?q=developer"
                className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D9488] text-white text-label-md font-medium hover:bg-[#005bb5]"
              >
                <span>Explore All 8 Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sovereignTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/website/${tool.slug}`}
              className="apple-card-hover p-4 rounded-2xl bg-[#F9F9FB] hover:bg-white border border-black/[0.05] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs`}
                  >
                    {tool.iconText}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-black/[0.06] text-[10px] text-neutral-500">
                    {tool.tags[0]}
                  </span>
                </div>
                <h3 className="text-body-md font-semibold text-[#1D1D1F] mb-1">
                  {tool.name}
                </h3>
                <p className="text-body-sm text-neutral-500 line-clamp-2">
                  {tool.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Specialized Workbenches */}
      <section className="mb-14">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-headline-md text-[#1D1D1F]">
              Specialized Workbenches
            </h2>
            <p className="text-body-sm text-neutral-500">
              Hand-picked by software architects, researchers, and digital
              minimalists.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {filteredWorkbenches.map((stack) => (
            <div
              key={stack.slug}
              className="apple-card-hover bg-white rounded-2xl p-3.5 border border-[#E5E5EA] flex flex-col justify-between gap-2 shadow-[0_2px_6px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#CCFBF1]/60 text-[#0F766E] text-[10.5px] font-medium">
                    {stack.badge}
                  </span>
                  <span className="text-[10.5px] text-neutral-400">
                    {stack.savesLabel}
                  </span>
                </div>
                <h3 className="text-[15px] font-semibold text-[#1D1D1F]">
                  {stack.title}
                </h3>
                <p className="text-[12px] text-[#414753] leading-snug line-clamp-2">
                  {stack.subtitle}
                </p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {stack.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] text-[#414753]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px]">
                <span className="text-neutral-400">{stack.updatedLabel}</span>
                <Link
                  href={`/website/${stack.toolSlugs[0] ?? WEBSITES[0].slug}`}
                  className="text-[#0D9488] font-medium hover:underline inline-flex items-center gap-1"
                >
                  Inspect Stack <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curator Deep Dive: Distraction-Free Knowledge Stack */}
      <section className="bg-white rounded-[30px] p-6 md:p-10 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] mb-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <p className="text-label-caps uppercase text-[#0D9488] mb-1">
              • Curator Deep Dive
            </p>
            <h2 className="text-headline-lg text-[#1D1D1F] mb-2">
              The Distraction-Free Knowledge Stack
            </h2>
            <p className="text-body-md text-[#414753]">
              A comprehensive side-by-side audit of four foundational tools for
              researchers, essayists, and digital architects.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] max-w-sm">
            <p className="text-label-md font-semibold text-[#1D1D1F] mb-1">
              Curator Review: Kevin Lin
            </p>
            <p className="text-body-sm text-neutral-500 italic">
              &ldquo;Zero vendor lock-in; your cognitive archive remains fully
              legible in markdown 50 years from now.&rdquo;
            </p>
          </div>
        </div>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.08] text-label-caps uppercase text-neutral-400">
                <th className="py-3 pr-4">Tool &amp; Foundation</th>
                <th className="py-3 pr-4">Storage Architecture</th>
                <th className="py-3 pr-4">Sync Paradigm</th>
                <th className="py-3 pr-4">Telemetry Baseline</th>
                <th className="py-3 text-right">Direct Launch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-body-sm">
              {knowledgeTools.map((tool) => (
                <tr key={tool.slug} className="hover:bg-[#F9F9FB]">
                  <td className="py-4 pr-4">
                    <Link
                      href={`/website/${tool.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div
                        className={`w-9 h-9 rounded-full ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                      >
                        {tool.iconText}
                      </div>
                      <div>
                        <p className="font-semibold text-[#1D1D1F] group-hover:text-[#0D9488]">
                          {tool.name}
                        </p>
                        <p className="text-[11px] text-neutral-400">
                          {tool.footerNote}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="py-4 pr-4 font-mono text-xs text-neutral-600">
                    {tool.specs[0]?.value}
                  </td>
                  <td className="py-4 pr-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[11px] font-mono text-neutral-600">
                      {tool.specs[1]?.value}
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {tool.specs[2]?.value}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Link
                      href={`/website/${tool.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-black/[0.08] text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                    >
                      Launch <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-label-caps uppercase text-neutral-400 mb-3">
          Recommended Daily Ingestion Loop
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              stage: "STAGE 01",
              title: "Curate & RSS Read",
              desc: "Web feeds, PDFs, and newsletters ingested into Reader offline buffer.",
            },
            {
              stage: "STAGE 02",
              title: "Spatial Mapping",
              desc: "High-density visual card sorting inside Heptabase infinite canvases.",
            },
            {
              stage: "STAGE 03",
              title: "Atomic Archiving",
              desc: "Linked markdown files indexed forever within Obsidian file vaults.",
            },
            {
              stage: "STAGE 04",
              title: "Focused Composition",
              desc: "Long-form prose drafting in pure monospaced iA Writer focus mode.",
            },
          ].map((s) => (
            <div
              key={s.stage}
              className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.04]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0D9488] mb-1">
                {s.stage}
              </p>
              <h3 className="text-body-md font-semibold text-[#1D1D1F] mb-1">
                {s.title}
              </h3>
              <p className="text-body-sm text-[#414753]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-label-caps uppercase text-neutral-400 mb-1">
            Community Submissions
          </p>
          <h3 className="text-headline-sm text-[#1D1D1F]">
            Suggest a Collection or Workflow Workbench
          </h3>
          <p className="text-body-sm text-neutral-500">
            Independent curators review and verify toolchains against
            zero-tracking and craftsmanship standards.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Link
            href="/submit"
            className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black"
          >
            <Plus className="w-4 h-4" />
            <span>Submit New Stack</span>
          </Link>
          <Link
            href="/about"
            className="px-4 py-2.5 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            Standards
          </Link>
        </div>
      </div>
    </div>
  );
}
