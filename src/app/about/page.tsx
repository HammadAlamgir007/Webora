import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  Compass,
  Fingerprint,
  Gauge,
  Globe2,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { WEBSITES } from "@/data/webora-data";

export const metadata: Metadata = {
  title: "Our standards",
  description:
    "How Webora reviews software: privacy, pricing clarity, performance, and craft. No paid placement, no sponsored rankings, no noise.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Our standards · Webora",
    description:
      "How Webora reviews software: privacy, pricing clarity, performance, and craft.",
    url: "/about",
  },
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Sovereign by default",
    body: "We favour tools that run locally, export cleanly, and keep working when the network does not. Cloud is a feature, never a lock-in.",
  },
  {
    icon: Fingerprint,
    title: "Zero surveillance",
    body: "Every entry is inspected for third-party telemetry, hidden pixels, and dark-pattern cookie walls. Claims are verified, not repeated.",
  },
  {
    icon: Gauge,
    title: "Craft over growth",
    body: "We score latency, keyboard ergonomics, and typographic restraint. Marketing surface area counts against a product.",
  },
  {
    icon: Lock,
    title: "No paid placement",
    body: "Rankings and Curator Scores are never for sale. Fast-Track purchases review speed only — never position or praise.",
  },
  {
    icon: Layers,
    title: "One job, done well",
    body: "Single-purpose utilities outrank bloated suites. We reward tools that resist the gravitational pull of the all-in-one workspace.",
  },
  {
    icon: Globe2,
    title: "Independent first",
    body: "Solo practitioners and small teams get the same scrutiny and the same stage as venture-backed platforms.",
  },
];

const COMMITTEE = [
  {
    initials: "ER",
    name: "Elena Rostova",
    role: "Lead Curator",
    focus: "AI systems, sovereign inference, editorial standards",
    tone: "bg-[#1D1D1F] text-white",
  },
  {
    initials: "MT",
    name: "Marcus Thorne",
    role: "Developer Tooling",
    focus: "Terminals, API workbenches, edge runtimes",
    tone: "bg-[#0071E3] text-white",
  },
  {
    initials: "AK",
    name: "Aiko Kimura",
    role: "Privacy & Design",
    focus: "Client-side utilities, typography, document craft",
    tone: "bg-[#7B35FF] text-white",
  },
];

const TIMELINE = [
  {
    period: "2023",
    title: "A private reading list becomes a public index",
    body: "Webora began as a shared bookmark file between three practitioners who were tired of ad-supported directories.",
  },
  {
    period: "2024",
    title: "The verification protocol",
    body: "Packet-capture audits, pricing reviews, and a written independence guarantee replaced star ratings and affiliate links.",
  },
  {
    period: "2025",
    title: "Stacks, not lists",
    body: "Curated workbenches shipped so readers could adopt a coherent setup instead of assembling tools one review at a time.",
  },
  {
    period: "2026",
    title: "The permanent index",
    body: "Every admission is dated, attributed, and re-checked on a rolling schedule. Nothing disappears quietly.",
  },
];

export default function AboutPage() {
  const recent = WEBSITES.filter((w) => w.recentlyAdded).slice(0, 6);
  const log = (recent.length > 0 ? recent : WEBSITES.slice(0, 6)).map(
    (site) => site
  );

  return (
    <div className="w-full bg-[#FBFBFD]">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-12 border-b border-black/[0.06]">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Sovereign Web Repository · Vol. IV
            </span>
          </div>
          <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-5 max-w-4xl">
            An index of the web&rsquo;s most thoughtful tools and independent
            craft.
          </h1>
          <p className="text-body-lg text-[#6E6E73] max-w-2xl leading-relaxed mb-8">
            Webora curates fast, sovereign, privacy-respecting software built by
            independent practitioners and focused teams across the global
            internet. No sponsored placements. No affiliate cloaking. No noise.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Link
              href="/search"
              className="apple-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black shadow-sm"
            >
              <Search className="w-4 h-4" />
              Query the Index
            </Link>
            <Link
              href="/submit"
              className="apple-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/[0.08] text-[#1D1D1F] text-label-md font-medium hover:bg-[#F5F5F7]"
            >
              Nominate an Entry
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <span className="text-body-sm text-neutral-400 sm:ml-2">
              4,820 verified entries · re-audited weekly
            </span>
          </div>
        </div>
      </section>

      {/* Part 01 — Curator's ledger */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#1D1D1F] font-medium">
              PART 01
            </span>
            <span className="text-neutral-300">/</span>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              The Curator&rsquo;s Ledger
            </h2>
          </div>
          <span className="font-mono text-[11px] text-neutral-400">
            ISSUE 48 · NOVEMBER 2026
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-400 font-mono mb-3">
              <span>DISPATCH</span>
              <span>·</span>
              <span>7 MIN READ</span>
              <span>·</span>
              <span>BY ELENA ROSTOVA</span>
            </div>
            <h3 className="text-headline-lg text-[#1D1D1F] tracking-tight leading-tight mb-5">
              The quiet renaissance of single-purpose software craft.
            </h3>
            <p className="text-body-md text-[#424245] leading-relaxed mb-4">
              For a decade, digital tools aggregated inward. Every text editor
              grew into a collaborative database; every clipboard runner
              demanded a subscription team workspace; every drawing tool became
              an infinite canvas with mandatory cloud synchronization.
            </p>
            <p className="text-body-md text-[#6E6E73] leading-relaxed mb-7">
              Today a disciplined counter-movement is accelerating. Independent
              practitioners are shipping native, local-first utilities that do
              precisely one thing with surgical velocity. They respect memory,
              ship zero telemetry, and keep working without a connection. This
              page is the standing record of what we have verified.
            </p>

            <div className="rounded-2xl border border-black/[0.08] overflow-hidden bg-white mb-6">
              <div className="h-8 bg-[#F5F5F7] border-b border-black/[0.06] px-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                  <span className="w-2.5 h-2.5 rounded-full bg-black/10" />
                </div>
                <span className="font-mono text-[10px] text-neutral-400">
                  webora_standards.typ
                </span>
                <span className="font-mono text-[10px] text-emerald-700">
                  COMPILED 14ms
                </span>
              </div>
              <div className="p-5 font-mono text-[12px] text-[#1D1D1F] leading-relaxed">
                <div className="text-neutral-400 mb-2">
                  {"// A tool earns its place by what it refuses to do"}
                </div>
                <div className="text-[#0059B5]">
                  #set audit(<span className="text-[#1D1D1F]">telemetry: 0</span>)
                </div>
                <div className="text-[#0059B5]">
                  #set export(<span className="text-[#1D1D1F]">format: &quot;open&quot;, lockin: false</span>)
                </div>
                <div className="mt-3">
                  = The Mechanics of Sovereign Software
                  <br />
                  <span className="text-[#6E6E73]">
                    Fast compilation, reproducible documents, zero runtime
                    overhead.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.06]">
              <span className="text-[12px] text-neutral-400">
                Archived in Permanent Monograph Ser. 48
              </span>
              <Link
                href="/collections"
                className="inline-flex items-center gap-1 text-label-md text-[#1D1D1F] font-medium hover:underline decoration-black/40 underline-offset-4"
              >
                Read the field notes <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-5 lg:border-l lg:border-black/[0.08] lg:pl-10">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/[0.06]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                Admitted Fortnightly
              </span>
              <span className="font-mono text-[11px] text-neutral-400">
                {log.length} ENTRIES
              </span>
            </div>
            <div className="divide-y divide-black/[0.05]">
              {log.map((site) => (
                <Link
                  key={site.slug}
                  href={`/website/${site.slug}`}
                  className="flex items-center justify-between gap-3 py-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-[10px] flex-shrink-0`}
                    >
                      {site.iconText}
                    </div>
                    <div className="min-w-0">
                      <p className="text-body-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate">
                        {site.name}
                      </p>
                      <p className="text-[11px] text-neutral-400 truncate">
                        {site.subcategory}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-neutral-400 flex-shrink-0">
                    {site.curatorScore.toFixed(1)}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/search"
              className="mt-4 inline-flex items-center gap-1 text-label-md text-[#0071E3] font-medium hover:underline"
            >
              Browse the full index <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </aside>
        </div>
      </section>

      {/* Part 02 — Standards */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#1D1D1F] font-medium">
              PART 02
            </span>
            <span className="text-neutral-300">/</span>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              The Curation Standards
            </h2>
          </div>
          <span className="font-mono text-[11px] text-neutral-400">
            SIX NON-NEGOTIABLES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRINCIPLES.map((principle) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.title}
                className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 text-[#0071E3]" />
                </div>
                <h3 className="text-headline-md text-[#1D1D1F] mb-1.5">
                  {principle.title}
                </h3>
                <p className="text-body-sm text-[#414753] leading-relaxed">
                  {principle.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 p-5 rounded-[22px] bg-[#F9F9FB] border border-black/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CircleDot className="w-5 h-5 text-[#0071E3] mt-0.5 flex-shrink-0" />
            <p className="text-body-sm text-[#414753] leading-relaxed max-w-2xl">
              <strong className="text-[#1D1D1F]">
                What gets rejected:
              </strong>{" "}
              affiliate cloaking, redirect chains, undisclosed telemetry,
              forced account walls for basic exports, and any product whose
              primary value is search-engine manipulation.
            </p>
          </div>
          <Link
            href="/submit"
            className="apple-press inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black whitespace-nowrap"
          >
            Submit for review <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Part 03 — Committee */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#1D1D1F] font-medium">
              PART 03
            </span>
            <span className="text-neutral-300">/</span>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              The Editorial Committee
            </h2>
          </div>
          <span className="font-mono text-[11px] text-neutral-400">
            HUMAN SIGN-OFF REQUIRED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COMMITTEE.map((person) => (
            <div
              key={person.name}
              className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-11 h-11 rounded-full ${person.tone} flex items-center justify-center font-semibold text-[13px]`}
                >
                  {person.initials}
                </div>
                <div>
                  <p className="text-body-md font-semibold text-[#1D1D1F]">
                    {person.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                    {person.role}
                  </p>
                </div>
              </div>
              <p className="text-body-sm text-[#414753] leading-relaxed">
                {person.focus}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Users, value: "3", label: "Full-time curators" },
            { icon: Compass, value: "41%", label: "Nomination acceptance" },
            { icon: Sparkles, value: "0", label: "Paid placements" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3 p-4 rounded-[18px] bg-white border border-[#E5E5EA]"
              >
                <Icon className="w-4 h-4 text-[#0071E3]" />
                <span className="text-headline-sm text-[#1D1D1F] font-semibold">
                  {stat.value}
                </span>
                <span className="text-body-sm text-neutral-500">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 04 — Activity log */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] text-[#1D1D1F] font-medium">
              PART 04
            </span>
            <span className="text-neutral-300">/</span>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              Permanent Index Activity Log
            </h2>
          </div>
          <span className="font-mono text-[11px] text-neutral-400">
            CHRONOLOGICAL ADMISSIONS
          </span>
        </div>

        <div className="bg-white rounded-[22px] border border-[#E5E5EA] overflow-hidden">
          <div className="hidden sm:grid grid-cols-12 gap-3 px-5 py-2.5 bg-[#F9F9FB] border-b border-black/[0.05] text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
            <span className="col-span-4">Entry</span>
            <span className="col-span-3">Category</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-2">Last checked</span>
            <span className="col-span-1 text-right">Score</span>
          </div>
          <div className="divide-y divide-black/[0.05]">
            {log.map((site) => (
              <Link
                key={site.slug}
                href={`/website/${site.slug}`}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 px-5 py-3.5 hover:bg-[#F9F9FB] transition-colors items-center group"
              >
                <div className="sm:col-span-4 flex items-center gap-2.5 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  <span className="text-body-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors truncate">
                    {site.name}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400 hidden md:inline truncate">
                    {site.domain}
                  </span>
                </div>
                <span className="sm:col-span-3 text-[12px] text-neutral-500 truncate">
                  {site.categoryName}
                </span>
                <span className="sm:col-span-2 text-[11px] text-emerald-700 font-medium">
                  {site.isVerified ? "Verified" : "Listed"}
                </span>
                <span className="sm:col-span-2 font-mono text-[11px] text-neutral-400 truncate">
                  {site.lastChecked}
                </span>
                <span className="sm:col-span-1 text-right font-mono text-[11px] text-[#1D1D1F] font-semibold">
                  {site.curatorScore.toFixed(1)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-neutral-500">
            Entries are re-checked on a rolling 30-day schedule. Downtime and
            ownership changes are logged publicly.
          </p>
          <Link
            href="/search"
            className="inline-flex items-center gap-1 text-label-md text-[#0071E3] font-medium hover:underline"
          >
            Open the full registry <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Timeline / manifesto */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
              Standing Record
            </span>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight mt-2 mb-3">
              Built slowly, on purpose.
            </h2>
            <p className="text-body-md text-[#414753] leading-relaxed mb-5">
              Webora is not a startup sprint. It is an editorial institution
              with a public ledger, a written standard, and a bias toward tools
              that will still compile in twenty years.
            </p>
            <Link
              href="/submit"
              className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#005bb5] text-white text-label-md font-medium shadow-sm"
            >
              Nominate an entry <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-l border-black/[0.08] pl-6 space-y-7">
              {TIMELINE.map((item) => (
                <div key={item.period} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0071E3] ring-4 ring-[#FBFBFD]" />
                  <div className="flex flex-wrap items-baseline gap-2 mb-1">
                    <span className="font-mono text-[11px] text-[#0071E3] font-semibold">
                      {item.period}
                    </span>
                    <h3 className="text-headline-md text-[#1D1D1F]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-body-sm text-[#414753] leading-relaxed max-w-2xl">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-[22px] bg-white border border-[#E5E5EA] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p className="text-body-sm text-[#414753] leading-relaxed">
                <strong className="text-[#1D1D1F]">
                  The independence guarantee:
                </strong>{" "}
                Webora accepts zero sponsorship fees for editorial placement or
                score ratings. If a claim on this page cannot be verified, it
                does not ship.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
