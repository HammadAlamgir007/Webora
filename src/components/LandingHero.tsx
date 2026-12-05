import React from "react";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { PROFESSIONS } from "@/data/professions";
import { listingStats } from "@/server/listings";
import { HeroSearch } from "./hero/HeroSearch";
import { RotatingHeadline } from "./hero/RotatingHeadline";

export async function LandingHero() {
  const { total } = await listingStats();

  return (
    // The negative margin lets the calm canvas run underneath the navigation.
    <section className="relative isolate -mt-16 sm:-mt-20 flex min-h-[46svh] sm:min-h-[52svh] flex-col items-center justify-center bg-[#f6f5f2] px-3 sm:px-5 pb-7 sm:pb-9 pt-20 sm:pt-24 text-center border-b border-black/[0.05]">
      <RotatingHeadline />
      <p
        className="animate-apple-fade-up mt-3 sm:mt-4 text-[14.5px] md:text-[15.5px] text-[#55555e] max-w-2xl"
        style={{ animationDelay: "70ms" }}
      >
        Discover vetted websites, software, and research portals organized by
        category, profession, and task — built for SEO specialists, doctors,
        musicians, editors, and creators.
      </p>
      <div
        className="animate-apple-fade-up relative z-10 mt-4 sm:mt-5 w-full"
        style={{ animationDelay: "130ms" }}
      >
        <HeroSearch />
      </div>
      <p
        className="animate-apple-fade-up mt-5 sm:mt-6 text-[12px] text-[#71717a]"
        style={{ animationDelay: "190ms" }}
      >
        {total} websites · {PROFESSIONS.length} professions · {ACTIVITIES.length}{" "}
        activities · {COUNTRIES.length} countries · No paid rankings
      </p>
    </section>
  );
}
