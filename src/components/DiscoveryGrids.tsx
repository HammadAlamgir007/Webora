import React from "react";
import Link from "next/link";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { listingStats } from "@/server/listings";
import { ActivityIcon } from "./ActivityIcon";
import { Backdrop } from "./Backdrop";
import { CountryFlag } from "./CountryFlag";

export async function ActivityGrid() {
  const { byActivity } = await listingStats();
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {ACTIVITIES.map((activity, idx) => (
        <li
          key={activity.slug}
          style={{ "--enter-delay": `${Math.min(idx, 7) * 35}ms` } as React.CSSProperties}
          className="animate-card-enter"
        >
          <Link
            href={`/do/${activity.slug}`}
            className="group relative isolate flex h-full min-h-[155px] sm:min-h-[170px] flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[22px] border border-black/[0.07] p-3.5 sm:p-4 md:p-5 hover-lift"
          >
            <Backdrop name={activity.backdrop} />
            <div>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white inline-flex items-center justify-center text-[#0D9488] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <ActivityIcon slug={activity.slug} />
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#141416]">
                {activity.title}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[#42424a] line-clamp-2">
                {activity.summary}
              </p>
              <p className="mt-2 text-[11px] text-[#55555e]">
                {byActivity[activity.slug] ?? 0} websites
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function CountryGrid() {
  const { byCountry } = await listingStats();
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {COUNTRIES.map((country, idx) => (
        <li
          key={country.code}
          style={{ "--enter-delay": `${idx * 40}ms` } as React.CSSProperties}
          className="animate-card-enter"
        >
          <Link
            href={`/countries/${country.code}`}
            className="group flex h-full flex-col gap-3 rounded-[18px] sm:rounded-[20px] border border-black/[0.07] bg-white p-3.5 sm:p-4 hover-lift"
          >
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-[#f2f2f4] border border-black/[0.04] inline-flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
              <CountryFlag code={country.code} size="md" />
            </span>
            <span>
              <span className="block text-[14px] font-semibold text-[#141416]">
                {country.name}
              </span>
              <span className="block text-[11px] text-[#71717a]">
                {byCountry[country.code] ?? 0} local websites
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
