"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getActivity, getCountry } from "@/data/activities";
import type { Listing, ListingPage } from "@/data/listing";
import type { Intent, PlaceResults } from "@/lib/intent";
import { OpenListings } from "./OpenListings";
import { PlaceGrid, UncheckedNote } from "./PlaceCard";

const PAGE = 9;

function Group({ title, places }: { title: string; places: Listing[] }) {
  const [all, setAll] = useState(false);
  if (places.length === 0) return null;
  return (
    <div className="mb-8">
      {title && <h3 className="text-headline-md text-[#141416] mb-3">{title}</h3>}
      <PlaceGrid places={all ? places : places.slice(0, PAGE)} />
      {!all && places.length > PAGE && (
        <button
          type="button"
          onClick={() => setAll(true)}
          className="apple-press mt-4 px-4 py-2 rounded-full bg-white border border-black/[0.08] text-[13px] font-semibold text-[#141416] cursor-pointer"
        >
          Show all {places.length}
        </button>
      )}
    </div>
  );
}

/** The answer to "where can I do this?" shown above tool search results. */
export function IntentResults({
  intent,
  results,
  open,
  openParams,
}: {
  intent: Intent;
  results: PlaceResults;
  open: ListingPage;
  openParams: Record<string, string>;
}) {
  const country = intent.country ? getCountry(intent.country) : undefined;
  const total = results.local.length + results.international.length;

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 pt-4 pb-6">
      <div className="mb-5">
        <h2 className="text-display-section text-[#141416]">
          {total + open.total} {total + open.total === 1 ? "place" : "places"} to do it
          {country ? ` in ${country.name}` : ""}
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {intent.activities.map((slug) => (
            <Link
              key={slug}
              href={`/do/${slug}`}
              className="px-3 py-1 rounded-full bg-[#eef4ff] text-[12px] font-medium text-[#0059b5] hover:underline"
            >
              All {getActivity(slug)?.title}
            </Link>
          ))}
          <UncheckedNote />
        </div>
        {intent.activities
          .map((slug) => getActivity(slug))
          .filter((a) => a?.notice)
          .map((a) => (
            <p key={a!.slug} className="mt-2 text-[12px] text-[#71717a]">
              {a!.notice}
            </p>
          ))}
        {results.skipped.length > 0 && (
          <p className="mt-2 text-[12px] text-[#9b3f00]">
            No listed website matches “{results.skipped.join("”, “")}”, so that
            condition was left out.
          </p>
        )}
      </div>

      <Group
        title={country ? `Based in ${country.name}` : ""}
        places={results.local}
      />
      {country && results.local.length === 0 && total > 0 && (
        <p className="mb-6 text-[14px] text-[#42424a]">
          We have no local website for this in {country.name} yet.
        </p>
      )}
      <Group
        title="International services (check availability)"
        places={results.international}
      />
      <OpenListings initial={open} params={openParams} />
    </section>
  );
}
