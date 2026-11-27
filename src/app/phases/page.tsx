import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PHASES, PHASE_STATUS_TONE } from "@/data/phases";

export const metadata: Metadata = {
  title: "Phase roadmap",
  description:
    "See what Webora has built, what is live now, and what comes next: discovery, curation, trust, and community.",
  alternates: { canonical: "/phases" },
  openGraph: {
    title: "Phase roadmap · Webora",
    description:
      "See what Webora has built, what is live now, and what comes next.",
    url: "/phases",
  },
};

const PHASE_ICONS = [Compass, Layers, ShieldCheck, Sparkles];

export default function PhasesPage() {
  const liveCount = PHASES.filter((p) => p.status === "Live").length;

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full pt-12 pb-10 px-5 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] bg-gradient-to-b from-[#d7e2ff]/40 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav className="flex items-center gap-2 text-label-caps uppercase tracking-wider text-neutral-500">
              <Link href="/" className="hover:text-[#1D1D1F] transition-colors">
                Index
              </Link>
              <span className="text-neutral-300">/</span>
              <span className="text-[#1D1D1F]">Platform</span>
              <span className="text-neutral-300">/</span>
              <span className="text-[#0059b5] font-semibold">Phase Ledger</span>
            </nav>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] text-label-caps uppercase tracking-wider text-[#414753] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {liveCount} of {PHASES.length} phases live
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-4">
              Four phases. One permanent index.
            </h1>
            <p className="text-body-lg text-[#414753] leading-relaxed mb-6">
              Webora shipped in deliberate layers: a verified discovery index,
              curated stacks, a creator verification ecosystem, and a final
              expansion into comparison, learning, and zero-upload utilities.
              Every phase is live and linked below.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/search"
                className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black shadow-sm"
              >
                Explore the index <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/compare"
                className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/[0.08] text-[#1D1D1F] text-label-md font-medium hover:bg-[#F5F5F7]"
              >
                Compare tools
              </Link>
              <Link
                href="/submit"
                className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/[0.08] text-[#1D1D1F] text-label-md font-medium hover:bg-[#F5F5F7]"
              >
                Nominate an entry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stepper */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-10">
        <div className="bg-white rounded-[24px] border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-4 md:p-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PHASES.map((phase, index) => {
              const Icon = PHASE_ICONS[index % PHASE_ICONS.length];
              return (
                <a
                  key={phase.slug}
                  href={`#${phase.slug}`}
                  className="group flex items-center gap-3 p-3 rounded-2xl bg-[#F9F9FB] hover:bg-[#F5F5F7] border border-black/[0.03] transition-colors"
                >
                  <span className="w-9 h-9 rounded-xl bg-white border border-black/[0.05] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#0071E3]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      Phase {phase.number}
                    </span>
                    <span className="block text-body-sm font-semibold text-[#1D1D1F] truncate group-hover:text-[#0071E3] transition-colors">
                      {phase.name}
                    </span>
                  </span>
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Phase cards */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16 flex flex-col gap-5">
        {PHASES.map((phase, index) => {
          const Icon = PHASE_ICONS[index % PHASE_ICONS.length];
          return (
            <article
              key={phase.slug}
              id={phase.slug}
              className="scroll-mt-24 bg-white rounded-[26px] border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                        Phase {phase.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-semibold ${PHASE_STATUS_TONE[phase.status]}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                        {phase.status}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-400">
                        {phase.milestones.filter((m) => m.done).length}/
                        {phase.milestones.length} milestones
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <span
                        className={`w-10 h-10 rounded-2xl ${phase.accentBg} flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className={`w-5 h-5 ${phase.accentText}`} />
                      </span>
                      <div>
                        <h2 className="text-headline-md text-[#1D1D1F] tracking-tight">
                          {phase.name}
                        </h2>
                        <p className="text-body-sm text-[#0071E3] font-medium">
                          {phase.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-body-md text-[#414753] leading-relaxed">
                      {phase.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {phase.routes.map((route) => (
                        <Link
                          key={`${phase.slug}-${route.href}-${route.label}`}
                          href={route.href}
                          className="apple-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[#1D1D1F] text-label-md font-medium transition-colors"
                        >
                          {route.label}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 lg:w-[320px] flex-shrink-0">
                    {phase.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3 rounded-2xl bg-[#F9F9FB] border border-black/[0.03] text-center"
                      >
                        <p className="text-headline-sm text-[#1D1D1F] font-semibold">
                          {metric.value}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400 mt-0.5 leading-tight">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {phase.milestones.map((milestone) => (
                    <div
                      key={milestone.label}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F9F9FB] border border-black/[0.03]"
                    >
                      {milestone.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-neutral-300 mt-0.5 flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-body-sm font-semibold text-[#1D1D1F]">
                          {milestone.label}
                        </p>
                        <p className="text-[12px] text-neutral-500 leading-relaxed mt-0.5">
                          {milestone.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Next horizon */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="bg-[#1D1D1F] rounded-[26px] p-6 md:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#7B35FF]/30 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] uppercase tracking-wider font-semibold text-white/80 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Phase 05 · Planned
            </span>
            <h2 className="text-headline-lg tracking-tight mb-2">
              Community collections and a public read API.
            </h2>
            <p className="text-body-md text-white/70 leading-relaxed">
              The next horizon lets readers publish their own stacks and gives
              developers read-only access to the verified registry. No date is
              promised until the editorial tooling can keep quality intact.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <Link
              href="/about"
              className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1D1D1F] text-label-md font-medium hover:bg-white/90"
            >
              Read the standards <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/utilities"
              className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 text-white text-label-md font-medium hover:bg-white/15 border border-white/15"
            >
              Try the utilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
