"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Listing, ListingPage } from "@/data/listing";
import { PlaceGrid } from "./PlaceCard";

/** Imported websites, loaded a page at a time. */
export function OpenListings({
  initial,
  params,
}: {
  initial: ListingPage;
  /** The filter to send to /api/listings for further pages. */
  params: Record<string, string>;
}) {
  const [items, setItems] = useState<Listing[]>(initial.items);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  if (initial.total === 0) return null;

  const showMore = async () => {
    setState("loading");
    try {
      const search = new URLSearchParams({ ...params, offset: String(items.length) });
      const response = await fetch(`/api/listings?${search}`);
      if (!response.ok) throw new Error(String(response.status));
      const page: ListingPage = await response.json();
      setItems((current) => [...current, ...page.items]);
      setState("idle");
    } catch {
      setState("failed");
    }
  };

  return (
    <section className="mt-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2 className="text-headline-lg text-[#141416]">
          More from open data ({initial.total})
        </h2>
        <p className="text-[13.5px] text-[#71717a]">
          Imported from open data and not checked by Siftly.{" "}
          <Link href="/sources" className="underline hover:text-[#141416]">
            About our data
          </Link>
        </p>
      </div>
      <PlaceGrid places={items} />
      {items.length < initial.total && (
        <button
          type="button"
          onClick={showMore}
          disabled={state === "loading"}
          className="apple-press mt-4 px-4.5 py-2.5 rounded-full bg-white border border-black/[0.08] text-[14px] font-semibold text-[#141416] cursor-pointer disabled:opacity-50"
        >
          {state === "loading" ? "Loading…" : "Show more"}
        </button>
      )}
      {state === "failed" && (
        <p role="alert" className="mt-2.5 text-[14px] text-[#9b3f00]">
          Could not load more. Please try again.
        </p>
      )}
    </section>
  );
}
