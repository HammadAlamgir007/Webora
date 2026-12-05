import React from "react";
import Link from "next/link";
import { ArrowRight, BookmarkCheck, ShieldCheck, Sparkles } from "lucide-react";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Skip search clutter",
    detail:
      "Go straight to useful tools, official OTTs, and trusted app portals without ad-farms or clickbait listicles.",
  },
  {
    icon: ShieldCheck,
    title: "Direct official destinations",
    detail:
      "Clean HTTPS links with transparent Free, Open Source, or Paid labels — never deceptive download buttons.",
  },
  {
    icon: BookmarkCheck,
    title: "Save & compare privately",
    detail:
      "Bookmark favorite sites locally on your device and compare options side-by-side with zero account or tracking.",
  },
];

export function ValueBenefitStrip() {
  return (
    <section
      aria-label="Why use Siftly"
      className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 pt-4 sm:pt-5 pb-1"
    >
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
        {BENEFITS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <li
              key={item.title}
              style={{ "--enter-delay": `${idx * 40}ms` } as React.CSSProperties}
              className="animate-card-enter flex items-start gap-2.5 rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3 sm:p-3.5"
            >
              <span className="w-8 h-8 shrink-0 rounded-xl bg-[#F0FDFA] border border-[#0D9488]/15 text-[#0F766E] inline-flex items-center justify-center">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-[13.5px] font-semibold text-[#141416] mb-0.5">
                  {item.title}
                </h2>
                <p className="text-[12px] leading-snug text-[#55555e]">
                  {item.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function HomeValueBanner() {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-7">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#064E3B]/15 bg-gradient-to-br from-[#064E3B] via-[#0F766E] to-[#115E59] p-5 sm:p-6 text-white shadow-[0_20px_50px_-24px_rgba(6,78,59,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-[10.5px] font-mono uppercase tracking-wider text-teal-200 mb-1">
            The Internet, Curated
          </p>
          <h2 className="text-display-section text-white mb-1.5">
            Stop wasting tabs hunting for reliable websites.
          </h2>
          <p className="text-[13px] text-teal-50/90 leading-snug">
            Explore organized categories, save tools locally in one click,
            compare options side-by-side, or recommend a destination you rely on.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/categories"
            className="group apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#064E3B] text-[12.5px] font-semibold hover:bg-teal-50 shadow-sm"
          >
            <span>Browse categories</span>
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </Link>
          <Link
            href="/compare"
            className="apple-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[12.5px] font-medium hover:bg-white/20"
          >
            Compare tools
          </Link>
          <Link
            href="/submit"
            className="apple-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[12.5px] font-medium hover:bg-white/20"
          >
            Submit a site
          </Link>
        </div>
      </div>
    </section>
  );
}
