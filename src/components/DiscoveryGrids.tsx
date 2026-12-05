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
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
      {ACTIVITIES.map((activity, idx) => (
        <li
          key={activity.slug}
          style={{ "--enter-delay": `${Math.min(idx, 7) * 30}ms` } as React.CSSProperties}
          className="animate-card-enter"
        >
          <Link
            href={`/do/${activity.slug}`}
            className="group relative isolate flex h-full min-h-[120px] sm:min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.07] p-3 sm:p-3.5 hover-lift"
          >
            <Backdrop name={activity.backdrop} />
            <div className="flex items-center justify-between gap-2">
              <span className="w-8 h-8 rounded-xl bg-white inline-flex items-center justify-center text-[#0D9488] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <ActivityIcon slug={activity.slug} />
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/85 text-[10.5px] font-medium text-[#42424a]">
                {byActivity[activity.slug] ?? 0} sites
              </span>
            </div>
            <div className="mt-2.5">
              <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#141416]">
                {activity.title}
              </h3>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[#42424a] line-clamp-2">
                {activity.summary}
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
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
      {COUNTRIES.map((country, idx) => (
        <li
          key={country.code}
          style={{ "--enter-delay": `${idx * 35}ms` } as React.CSSProperties}
          className="animate-card-enter"
        >
          <Link
            href={`/countries/${country.code}`}
            className="group flex h-full items-center gap-2.5 rounded-2xl border border-black/[0.07] bg-white p-2.5 sm:p-3 hover-lift"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 shrink-0 rounded-xl bg-[#f2f2f4] border border-black/[0.04] inline-flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105"
            >
              <CountryFlag code={country.code} size="sm" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-[#141416] truncate">
                {country.name}
              </span>
              <span className="block text-[11px] text-[#71717a] truncate">
                {byCountry[country.code] ?? 0} local sites
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
