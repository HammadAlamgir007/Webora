import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { WEBSITES, getWebsiteBySlug, type WebsiteItem } from "@/data/webora-data";
import type { Listing } from "@/data/listing";
import { ToolLogo } from "./ToolLogo";
import { BookmarkButton } from "./BookmarkButton";

const FEATURED_SLUGS = [
  "perplexity",
  "linear",
  "excalidraw",
  "stirling-pdf",
  "bitwarden",
  "obsidian",
];

function selectFeaturedWebsites(): WebsiteItem[] {
  const picked: WebsiteItem[] = [];
  const seen = new Set<string>();
  for (const slug of FEATURED_SLUGS) {
    const match = getWebsiteBySlug(slug);
    if (match && !seen.has(match.slug)) {
      picked.push(match);
      seen.add(match.slug);
    }
  }
  for (const site of WEBSITES) {
    if (picked.length >= 6) break;
    if (!seen.has(site.slug) && site.isVerified) {
      picked.push(site);
      seen.add(site.slug);
    }
  }
  return picked.slice(0, 6);
}

export function FeaturedWebsites({
  popularSites = [],
}: {
  popularSites?: Listing[];
}) {
  const featured = selectFeaturedWebsites();

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#EA580C] mb-2">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Featured websites</span>
          </div>
          <h2 className="text-display-section text-[#141416]">
            Popular &amp; editor-verified picks
          </h2>
        </div>

        <div className="flex items-center gap-4 text-[13px] font-semibold">
          <Link
            href="/compare"
            className="text-[#42424a] hover:text-[#141416] transition-colors"
          >
            Compare tools
          </Link>
          <Link
            href="/directory"
            className="group inline-flex items-center gap-1 text-[#0D9488] hover:underline"
          >
            View all tools
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {featured.map((tool, idx) => (
          <li
            key={tool.slug}
            style={{ "--enter-delay": `${idx * 40}ms` } as React.CSSProperties}
            className="animate-card-enter flex flex-col justify-between rounded-[20px] sm:rounded-[22px] border border-black/[0.07] bg-white p-4 sm:p-5 hover-lift shadow-[0_2px_10px_rgba(20,20,22,0.025)]"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3.5">
                <Link
                  href={`/website/${tool.slug}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <ToolLogo site={tool} size="md" verified={tool.isVerified} />
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#141416] group-hover:text-[#0D9488] transition-colors truncate">
                      {tool.name}
                    </h3>
                    <p className="text-[11px] font-mono text-[#71717a] truncate">
                      {tool.domain}
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[11px] font-medium text-[#0F766E]">
                    {tool.pricingBadge}
                  </span>
                  <BookmarkButton slug={tool.slug} name={tool.name} />
                </div>
              </div>

              <p className="text-[13px] leading-relaxed text-[#42424a] line-clamp-2 mb-4">
                {tool.tagline}
              </p>
            </div>

            <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between gap-3 text-[12px]">
              <span className="text-[#55555e] truncate">
                {tool.categoryName}
              </span>
              <div className="flex items-center gap-3 flex-shrink-0">
                <Link
                  href={`/website/${tool.slug}`}
                  className="font-semibold text-[#0D9488] hover:underline"
                >
                  Inspect
                </Link>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-[#141416] hover:text-[#0D9488]"
                >
                  Visit
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only"> {tool.name}</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {popularSites.length > 0 && (
        <div className="mt-8 rounded-[22px] border border-black/[0.06] bg-[#faf9f7] p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#55555e]">
              Popular destinations across the web
            </p>
            <Link
              href="/search?q="
              className="text-[12px] font-semibold text-[#0D9488] hover:underline"
            >
              Explore open index →
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {popularSites.map((place) => (
              <li key={`${place.source}:${place.domain}:${place.name}`}>
                <a
                  href={place.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-2xl border border-black/[0.06] bg-white px-3 py-2.5 hover:border-[#0D9488]/40 transition-colors group"
                >
                  <ToolLogo
                    site={{
                      name: place.name,
                      domain: place.domain,
                      iconBg: "bg-[#F0FDFA]",
                      iconText: place.name.charAt(0).toUpperCase(),
                      iconTextColor: "text-[#0F766E]",
                    }}
                    size="xs"
                    verified={place.verified}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-[#141416] group-hover:text-[#0D9488] truncate">
                      {place.name}
                    </span>
                    <span className="block text-[10px] font-mono text-[#71717a] truncate">
                      {place.domain}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
