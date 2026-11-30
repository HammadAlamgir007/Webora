import React from "react";
import Link from "next/link";
import { ACTIVITIES, COUNTRIES } from "@/data/activities";
import { listingStats } from "@/server/listings";
import { ActivityIcon } from "./ActivityIcon";
import { Backdrop } from "./Backdrop";

export async function ActivityGrid() {
  const { byActivity } = await listingStats();
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {ACTIVITIES.map((activity) => (
        <li key={activity.slug}>
          <Link
            href={`/do/${activity.slug}`}
            className="group relative isolate flex h-full min-h-[170px] flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.07] p-4 md:p-5 hover-lift"
          >
            <Backdrop name={activity.backdrop} />
            <div>
              <span className="w-10 h-10 rounded-2xl bg-white inline-flex items-center justify-center text-[#0071E3] shadow-sm">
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
      {COUNTRIES.map((country) => (
        <li key={country.code}>
          <Link
            href={`/countries/${country.code}`}
            className="flex h-full flex-col gap-3 rounded-[20px] border border-black/[0.07] bg-white p-4 hover-lift"
          >
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-2xl bg-[#f2f2f4] flex items-center justify-center font-mono text-[12px] font-semibold uppercase text-[#141416]"
            >
              {country.code}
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
