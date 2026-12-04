import React from "react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import type { Listing } from "@/data/listing";
import { ToolLogo } from "./ToolLogo";

export function PlaceCard({
  place,
  index = 0,
}: {
  place: Listing;
  index?: number;
}) {
  const names = place.countryNames ?? [];
  const availability =
    names.length > 3 ? `${names.slice(0, 3).join(", ")} and more` : names.join(", ");

  return (
    <article
      style={{ "--enter-delay": `${Math.min(index, 8) * 30}ms` } as React.CSSProperties}
      className="animate-card-enter flex h-full flex-col rounded-[20px] sm:rounded-[22px] border border-black/[0.07] bg-white p-4 sm:p-5 hover-lift"
    >
      <div className="flex items-start gap-3">
        <ToolLogo
          site={{
            name: place.name,
            domain: place.domain,
            iconBg: "bg-[#F0FDFA]",
            iconText: place.name.charAt(0).toUpperCase(),
            iconTextColor: "text-[#0F766E]",
          }}
          size="md"
          verified={place.verified}
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#141416]">
            {place.name}
          </h3>
          <p className="text-[11px] font-mono text-[#71717a] truncate">{place.domain}</p>
        </div>
        {place.cost && (
          <span className="flex-shrink-0 px-2.5 py-1 rounded-full bg-[#f2f2f4] text-[11px] font-medium text-[#42424a]">
            {place.cost}
          </span>
        )}
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-[#42424a]">{place.summary}</p>

      <ul className="mt-3 flex flex-wrap gap-1.5">
        {place.source === "wikidata" && !place.verified && (
          <li className="px-2.5 py-0.5 rounded-full bg-[#fff1e8] text-[11px] text-[#9b3f00]">
            Not yet checked
          </li>
        )}
        {place.offers.map((offer) => (
          <li
            key={offer}
            className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[11px] text-[#0F766E]"
          >
            {offer}
          </li>
        ))}
      </ul>

      <div className="mt-3 space-y-1 text-[12px] text-[#55555e]">
        {availability && (
          <p className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            {availability}
          </p>
        )}
        {place.downloads && (
          <p className="flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            {place.downloads === "Files" ? "Official downloads" : "Offline use in its app"}
          </p>
        )}
      </div>

      <a
        href={place.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group apple-press mt-auto pt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D9488] hover:underline"
      >
        Visit official site
        <ArrowUpRight className="w-3.5 h-3.5 arrow-lift" aria-hidden="true" />
        <span className="sr-only"> for {place.name}, opens in a new tab</span>
      </a>
    </article>
  );
}

export function PlaceGrid({ places }: { places: Listing[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
      {places.map((place, index) => (
        <PlaceCard
          key={`${place.source}:${place.domain}:${place.name}`}
          place={place}
          index={index}
        />
      ))}
    </div>
  );
}

export function UncheckedNote() {
  return (
    <p className="text-[12px] text-[#71717a]">
      First-draft details, not yet checked on each site. Confirm price and
      availability on the official website.
    </p>
  );
}
