import React from "react";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { listingStats } from "@/server/listings";
import { HeroSearch } from "./hero/HeroSearch";
import { RotatingHeadline } from "./hero/RotatingHeadline";

export async function LandingHero() {
  const { total } = await listingStats();
  return (
    // The negative margin lets the glow run underneath the navigation.
    <section className="relative isolate -mt-20 flex min-h-[88svh] flex-col items-center justify-center bg-[#faf9f7] px-5 pb-24 pt-36 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(ellipse_50%_45%_at_50%_42%,rgba(99,102,241,0.2),transparent)]"
      />
      <RotatingHeadline />
      <p className="mt-6 text-[16px] text-[#55555e]">
        Say what you want to do. Get the best websites for it.
      </p>
      <div className="relative z-10 mt-12 w-full">
        <HeroSearch />
      </div>
      <p className="mt-14 text-[16px] text-[#71717a]">
        {total} websites · {ACTIVITIES.length} activities · {COUNTRIES.length}{" "}
        countries · No paid rankings
      </p>
    </section>
  );
}
