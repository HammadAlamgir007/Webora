import React from "react";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { listingStats } from "@/server/listings";
import { HeroSearch } from "./hero/HeroSearch";
import { RotatingHeadline } from "./hero/RotatingHeadline";

export async function LandingHero() {
  const { total } = await listingStats();

  return (
    // The negative margin lets the calm canvas run underneath the navigation.
    <section className="relative isolate -mt-16 sm:-mt-20 flex min-h-[68svh] sm:min-h-[76svh] flex-col items-center justify-center bg-[#f6f5f2] px-4 sm:px-5 pb-12 sm:pb-16 pt-24 sm:pt-32 text-center border-b border-black/[0.05]">
      <RotatingHeadline />
      <p
        className="animate-apple-fade-up mt-5 sm:mt-7 text-[15px] md:text-[16px] text-[#55555e] max-w-xl"
        style={{ animationDelay: "70ms" }}
      >
        Say what you want to do. Get the best websites for it.
      </p>
      <div
        className="animate-apple-fade-up relative z-10 mt-6 sm:mt-8 w-full"
        style={{ animationDelay: "130ms" }}
      >
        <HeroSearch />
      </div>
      <p
        className="animate-apple-fade-up mt-8 sm:mt-10 text-[12px] sm:text-[13px] text-[#71717a]"
        style={{ animationDelay: "190ms" }}
      >
        {total} websites · {ACTIVITIES.length} activities · {COUNTRIES.length}{" "}
        countries · No paid rankings
      </p>
    </section>
  );
}
