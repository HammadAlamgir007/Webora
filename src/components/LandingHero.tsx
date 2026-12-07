import React from "react";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { PROFESSIONS } from "@/data/professions";
import { listingStats } from "@/server/listings";
import { HeroSearch } from "./hero/HeroSearch";
import { RotatingHeadline } from "./hero/RotatingHeadline";

export async function LandingHero() {
  const { total } = await listingStats();

  return (
    // Negative top margin extends the soft hero surface cleanly behind the translucent header.
    <section className="relative isolate overflow-hidden hero-surface -mt-16 sm:-mt-[74px] flex min-h-[50svh] sm:min-h-[56svh] flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pb-14 sm:pb-18 pt-24 sm:pt-30 text-center">
      {/* Subtle architectural curved glow & divider into the #FAFAF9 canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-12 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="w-full h-full fill-[#FAFAF9]"
        >
          <path d="M0,28 C360,56 1080,56 1440,28 L1440,56 L0,56 Z" />
        </svg>
      </div>

      <div className="animate-apple-fade-up inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-sm px-3.5 py-1 text-[13px] font-medium text-[#404040] mb-4 shadow-[0_1px_2px_rgba(23,23,23,0.04)]">
        <span className="w-2 h-2 rounded-full bg-[#0D9488]" aria-hidden="true" />
        <span>The Internet, Curated · Zero paid rankings</span>
      </div>

      <RotatingHeadline />
      <p className="mt-3.5 sm:mt-4 text-[16.5px] md:text-[18px] leading-relaxed text-[#52525b] max-w-2xl">
        Discover vetted websites, software, and research portals organized by
        category, profession, and task — built for developers, SEO specialists,
        doctors, creators, and everyday tasks.
      </p>
      <div className="relative z-10 mt-5 sm:mt-6 w-full">
        <HeroSearch />
      </div>
      <p className="mt-5 sm:mt-6 text-[13.5px] font-medium text-[#737373]">
        {total} websites · {PROFESSIONS.length} professions · {ACTIVITIES.length}{" "}
        activities · {COUNTRIES.length} countries
      </p>
    </section>
  );
}
