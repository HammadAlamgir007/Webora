import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { CATEGORIES, WEBSITES } from "@/data/webora-data";

export const metadata: Metadata = {
  title: "About Siftly — The Internet, Curated",
  description:
    "Learn how Siftly evaluates, verifies, and curates useful websites, independent tools, and open-data internet resources.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Siftly — The Internet, Curated.",
    description:
      "How Siftly curates useful websites and tools with independent evaluations.",
    url: "/about",
  },
};

export default function AboutPage() {
  const fortnightly = WEBSITES.filter((w) =>
    ["ghostty", "typst", "zed", "excalidraw", "obsidian"].includes(w.slug)
  );
  const ledgerRows = WEBSITES.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      {/* Header */}
      <section className="max-w-4xl mb-14">
        <p className="text-label-caps uppercase text-neutral-500 mb-3">
          • Sovereign Web Repository — Vol. IV
        </p>
        <h1 className="text-display-hero text-[#1D1D1F] mb-5">
          An index of the web&apos;s most thoughtful tools and independent
          craft.
        </h1>
        <p className="text-body-lg text-[#414753] max-w-2xl leading-relaxed mb-6">
          Curating fast, sovereign, and privacy-respecting software engineered
          by independent practitioners and focused teams across the global
          internet.
        </p>
        <div className="flex flex-wrap items-center gap-2 text-label-md">
          <span className="text-neutral-400 uppercase text-[10px] tracking-wider mr-1">
            Notable Queries:
          </span>
          {["ghostty", "typst", "linear", "heptabase", "excalidraw"].map(
            (slug) => (
              <Link
                key={slug}
                href={`/website/${slug}`}
                className="px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[#1D1D1F] hover:border-[#0D9488] transition-colors capitalize"
              >
                {slug}
              </Link>
            )
          )}
        </div>
      </section>

      {/* Part 01 / The Curator's Ledger */}
      <section className="pt-8 border-t border-black/[0.08] mb-16">
        <div className="flex items-center justify-between text-label-caps uppercase text-neutral-400 mb-6">
          <span>PART 01 / The Curator&apos;s Ledger</span>
          <span>Issue 48 • March 2025</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-6 md:p-8 border border-[#E5E5EA]">
            <p className="text-label-caps uppercase text-neutral-400 mb-2">
              Dispatch • 7 Min Read • By Elena Rostova
            </p>
            <h2 className="text-headline-lg text-[#1D1D1F] mb-4">
              The quiet renaissance of single-purpose software craft.
            </h2>
            <p className="text-body-md text-[#414753] leading-relaxed mb-4">
              For a decade, digital tools aggregated inward. Every text editor
              grew into a collaborative database; every clipboard runner
              demanded a subscription team workspace; every drawing tool became
              an infinite spatial canvas with mandatory cloud synchronization.
            </p>
            <p className="text-body-md text-[#414753] leading-relaxed mb-6">
              Today, a disciplined counter-movement is accelerating. Sovereign
              practitioners are writing native, local-first utilities that do
              precisely one thing with surgical velocity. These tools respect
              RAM, ship zero telemetry, and function without internet
              connectivity.
            </p>

            <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-5 font-mono text-xs text-[#1D1D1F] mb-6 overflow-x-auto">
              <div className="flex items-center justify-between text-[10px] text-neutral-400 pb-3 mb-3 border-b border-black/[0.06]">
                <span>typst_specimen_renderer.typ</span>
                <span className="text-emerald-700 font-semibold">
                  COMPILED 14ms
                </span>
              </div>
              <pre className="leading-relaxed">
{`// Declarative Typesetting replacing 40 years of LaTeX friction
#set page(paper: "a4", margin: 2.5cm)
#set text(font: "Inter", size: 10pt)

= The Mechanics of Sovereign Software
Fast compilation, reproducible documents, zero runtime overhead.`}
              </pre>
            </div>

            <div className="flex items-center justify-between text-label-md">
              <span className="text-neutral-400">
                Archived in Permanent Monograph Ser. 48
              </span>
              <Link
                href="/collections"
                className="text-[#0D9488] font-medium hover:underline inline-flex items-center gap-1"
              >
                Explore Featured Stack <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-[28px] p-6 border border-[#E5E5EA]">
            <div className="flex items-center justify-between text-label-caps uppercase text-neutral-400 pb-3 border-b border-black/[0.06] mb-3">
              <span>Admitted Fortnightly</span>
              <span>{fortnightly.length} Utilities</span>
            </div>
            <div className="divide-y divide-black/[0.05]">
              {fortnightly.map((item) => (
                <Link
                  key={item.slug}
                  href={`/website/${item.slug}`}
                  className="py-3.5 flex items-start justify-between gap-3 group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-body-md font-semibold text-[#1D1D1F] group-hover:text-[#0D9488]">
                        {item.name}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400">
                        {item.indexedId}
                      </span>
                    </div>
                    <p className="text-body-sm text-[#414753] line-clamp-2 mt-0.5">
                      {item.tagline}
                    </p>
                    <p className="text-[11px] font-mono text-neutral-400 mt-1">
                      {item.domain}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0D9488] flex-shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Part 02 / Directory by Archetype */}
      <section className="pt-8 border-t border-black/[0.08] mb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              PART 02 / The Directory by Archetype
            </p>
            <p className="text-body-md text-[#414753]">
              A structured taxonomy of web utilities cataloged by system role
              rather than marketing pitch.
            </p>
          </div>
          <Link
            href="/categories"
            className="text-label-md text-[#0D9488] font-medium hover:underline"
          >
            All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.slice(0, 6).map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="apple-card-hover bg-white rounded-[22px] p-6 border border-[#E5E5EA]"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-3">
                <span>0{idx + 1}</span>
                <span>{cat.toolCount} ENTRIES</span>
              </div>
              <h3 className="text-headline-sm text-[#1D1D1F] mb-2">
                {cat.name}
              </h3>
              <p className="text-body-sm text-[#414753] leading-relaxed">
                {cat.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Part 04 / Permanent Index Activity Log */}
      <section className="pt-8 border-t border-black/[0.08] mb-16">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              PART 03 / Permanent Index Activity Log
            </p>
            <p className="text-body-sm text-neutral-500">
              Chronological admissions vetted and verified by the editorial
              review committee.
            </p>
          </div>
          <span className="text-[11px] font-mono text-emerald-700">
            ● INDEX SYNCHRONIZED
          </span>
        </div>

        <div className="bg-white rounded-[24px] border border-[#E5E5EA] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.06] text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                <th className="py-3.5 px-5">Indexed</th>
                <th className="py-3.5 px-4">Utility</th>
                <th className="py-3.5 px-4">Primary Purpose</th>
                <th className="py-3.5 px-4">Pricing</th>
                <th className="py-3.5 px-4">Curator</th>
                <th className="py-3.5 px-5 text-right">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-body-sm">
              {ledgerRows.map((row) => (
                <tr key={row.slug} className="hover:bg-[#F9F9FB]">
                  <td className="py-3.5 px-5 font-mono text-xs text-neutral-400">
                    {row.indexedId}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#1D1D1F]">{row.name}</p>
                    <p className="text-[11px] font-mono text-neutral-400">
                      {row.domain}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-[#414753] max-w-xs truncate">
                    {row.tagline}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600">
                    {row.pricingModel}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600">
                    {row.evaluatedBy.split(" ")[0]}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <Link
                      href={`/website/${row.slug}`}
                      className="font-mono text-xs text-[#0D9488] hover:underline"
                    >
                      LAUNCH ↗
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editorial Standards & Nomination CTA */}
      <section className="bg-white rounded-[28px] p-8 md:p-10 border border-[#E5E5EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-label-caps uppercase text-[#0D9488] mb-2">
            • Editorial Standards &amp; Policy
          </p>
          <h2 className="text-headline-lg text-[#1D1D1F] mb-3">
            Nominate exceptional software for the permanent index.
          </h2>
          <p className="text-body-md text-[#414753] mb-5">
            Siftly enforces strict editorial immunity: clearly labeled
            sponsorships and future display ads never influence Curator Scores or
            organic search rankings. We index software that displays
            craftsmanship, high performance, and clear user utility.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[11px] text-neutral-500">
            <div>
              <p className="font-semibold text-[#1D1D1F] uppercase">
                01 / No SEO Farms
              </p>
              <p>Zero content-mill aggregators admitted.</p>
            </div>
            <div>
              <p className="font-semibold text-[#1D1D1F] uppercase">
                02 / Human Review
              </p>
              <p>Every build tested on real hardware.</p>
            </div>
            <div>
              <p className="font-semibold text-[#1D1D1F] uppercase">
                03 / Respect RAM
              </p>
              <p>No invasive trackers or hidden scripts.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
          <Link
            href="/submit"
            className="apple-press px-5 py-3 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black"
          >
            Submit Nomination
          </Link>
          <Link
            href="/categories"
            className="px-5 py-3 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            Browse Categories
          </Link>
        </div>
      </section>
    </div>
  );
}
