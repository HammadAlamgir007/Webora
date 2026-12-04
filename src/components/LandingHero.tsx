import React from "react";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { listingStats } from "@/server/listings";
import { HeroSearch } from "./hero/HeroSearch";
import { RotatingHeadline } from "./hero/RotatingHeadline";

export async function LandingHero() {
  const { total } = await listingStats();

  return (
    // The negative margin lets the calm canvas run underneath the navigation.
    <section className="relative isolate -mt-20 flex min-h-[76svh] flex-col items-center justify-center bg-[#f6f5f2] px-5 pb-16 pt-32 text-center border-b border-black/[0.05]">
      <RotatingHeadline />
      <p className="mt-7 text-[15px] md:text-[16px] text-[#55555e]">
        Say what you want to do. Get the best websites for it.
      </p>
      <div className="relative z-10 mt-8 w-full">
        <HeroSearch />
      </div>
      <p className="mt-10 text-[13px] text-[#71717a]">
        {total} websites · {ACTIVITIES.length} activities · {COUNTRIES.length}{" "}
        countries · No paid rankings
      </p>
    </section>
  );
}
