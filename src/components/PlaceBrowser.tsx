"use client";

import React, { useState } from "react";
import { COUNTRIES, type CountryCode } from "@/data/activities";
import type { Listing } from "@/data/listing";
import { CountryFlag } from "./CountryFlag";
import { PlaceGrid } from "./PlaceCard";

const CONDITIONS = [
  { id: "free", label: "Free to use", test: (p: Listing) => p.cost === "Free" || p.cost === "Free + paid" },
  { id: "browser", label: "No installing", test: (p: Listing) => p.offers.includes("In browser") },
  { id: "downloads", label: "Offers downloads", test: (p: Listing) => Boolean(p.downloads) },
];

const chip = (active: boolean) =>
  `apple-press px-3.5 py-1.5 rounded-full text-[12px] font-medium cursor-pointer ${
    active
      ? "bg-[#141416] text-white"
      : "bg-white text-[#42424a] border border-black/[0.08] hover:text-[#141416]"
  }`;

/** A filterable list of places. */
export function PlaceBrowser({
  places,
  groupByCountry = false,
}: {
  places: Listing[];
  groupByCountry?: boolean;
}) {
  const [active, setActive] = useState<string[]>([]);
  const [country, setCountry] = useState<CountryCode | "all">("all");

  const countries = COUNTRIES.filter((c) =>
    places.some((p) => p.countries?.includes(c.code))
  );
  const conditions = CONDITIONS.filter((condition) => places.some(condition.test));

  const matching = places.filter(
    (p) =>
      CONDITIONS.every((c) => !active.includes(c.id) || c.test(p)) &&
      (country === "all" || !p.countries || p.countries.includes(country))
  );

  // Local places lead; international ones follow.
  const groups: { title: string; code?: CountryCode; items: Listing[] }[] = (
    groupByCountry || country !== "all"
      ? [
          ...countries.map((c) => ({
            title: c.name,
            code: c.code,
            items: matching.filter((p) => p.countries?.includes(c.code)),
          })),
          { title: "International", items: matching.filter((p) => !p.countries) },
        ]
      : [{ title: "", items: matching }]
  ).filter((group) => group.items.length > 0);

  const toggle = (id: string) =>
    setActive((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {conditions.map((condition) => (
          <button
            key={condition.id}
            type="button"
            aria-pressed={active.includes(condition.id)}
            onClick={() => toggle(condition.id)}
            className={chip(active.includes(condition.id))}
          >
            {condition.label}
          </button>
        ))}
        {countries.length > 0 && (
          <label className="flex items-center gap-2 text-[12px] text-[#55555e] sm:ml-auto">
            Country
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value as CountryCode | "all")}
              className="px-3 py-1.5 rounded-full bg-white border border-black/[0.08] text-[12px] text-[#141416] cursor-pointer"
            >
              <option value="all">All countries</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {groups.map((group) => (
        <section key={group.title || "all"} className="mb-10">
          {group.title && (
            <h2 className="text-headline-lg text-[#141416] mb-4 flex items-center gap-2.5">
              {group.code && <CountryFlag code={group.code} size="md" />}
              <span>{group.title}</span>
            </h2>
          )}
          <PlaceGrid places={group.items} />
        </section>
      ))}

      {groups.length === 0 && (
        <div className="rounded-[22px] border border-black/[0.07] bg-white p-8 text-center">
          <p className="text-[14px] text-[#42424a] mb-4">
            Nothing listed matches all of those choices yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setActive([]);
              setCountry("all");
            }}
            className={chip(true)}
          >
            Clear choices
          </button>
        </div>
      )}
    </div>
  );
}
