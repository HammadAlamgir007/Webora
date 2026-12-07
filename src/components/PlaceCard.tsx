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
    names.length > 2 ? `${names.slice(0, 2).join(", ")} +${names.length - 2}` : names.join(", ");
  const isUnchecked = place.source === "wikidata" && !place.verified;
  const visibleOffers = place.offers.slice(0, 3);
  const hasMetaLine = Boolean(availability || place.downloads);

  return (
    <article
      style={{ "--enter-delay": `${Math.min(index, 8) * 25}ms` } as React.CSSProperties}
      className="animate-card-enter flex h-full flex-col justify-between gap-2.5 rounded-[20px] border border-black/[0.08] bg-white p-4 hover-lift"
    >
      <div className="space-y-2">
        <div className="flex items-start gap-2.5">
          <ToolLogo
            site={{
              name: place.name,
              domain: place.domain,
              iconUrl: place.iconUrl,
              iconBg: "bg-[#F0FDFA]",
              iconText: place.name.charAt(0).toUpperCase(),
              iconTextColor: "text-[#0F766E]",
            }}
            size="sm"
            verified={place.verified}
          />
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#141416] truncate">
              {place.name}
            </h3>
            <p className="text-[12.5px] font-mono text-[#71717a] truncate">{place.domain}</p>
          </div>
          {place.cost && (
            <span className="flex-shrink-0 px-2.5 py-0.5 rounded-full bg-[#f2f2f4] text-[12px] font-medium text-[#42424a]">
              {place.cost}
            </span>
          )}
        </div>

        <p className="text-[14px] leading-relaxed text-[#42424a] line-clamp-2">
          {place.summary}
        </p>

        {visibleOffers.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {visibleOffers.map((offer) => (
              <li
                key={offer}
                className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[12px] text-[#0F766E]"
              >
                {offer}
              </li>
            ))}
          </ul>
        )}

        {hasMetaLine && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] text-[#55555e]">
            {availability && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                {availability}
              </span>
            )}
            {place.downloads && (
              <span className="inline-flex items-center gap-1">
                <Download className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                {place.downloads === "Files" ? "Official files" : "Offline app"}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between gap-2">
        {isUnchecked ? (
          <span className="px-2.5 py-0.5 rounded-full bg-[#fff1e8] text-[11.5px] font-medium text-[#9b3f00]">
            Not yet checked
          </span>
        ) : (
          <span className="text-[12px] font-mono text-[#71717a] truncate">
            Official link
          </span>
        )}
        <a
          href={place.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group apple-press inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0D9488] hover:underline shrink-0"
        >
          Visit site
          <ArrowUpRight className="w-3.5 h-3.5 arrow-lift" aria-hidden="true" />
          <span className="sr-only"> for {place.name}, opens in a new tab</span>
        </a>
      </div>
    </article>
  );
}

export function PlaceGrid({ places }: { places: Listing[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-3">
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
    <p className="text-[13.5px] text-[#71717a]">
      First-draft details, not yet checked on each site. Confirm price and
      availability on the official website.
    </p>
  );
}
