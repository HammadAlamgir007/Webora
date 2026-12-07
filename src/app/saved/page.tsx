"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Clock } from "lucide-react";
import { getWebsiteBySlug, type WebsiteItem } from "@/data/webora-data";
import { useRecentSlugs, useSavedSlugs } from "@/lib/engagement";
import { ToolLogo } from "@/components/ToolLogo";
import { WebsiteCard } from "@/components/WebsiteCard";

function resolveList(slugs: string[]): WebsiteItem[] {
  return slugs
    .map((slug) => getWebsiteBySlug(slug))
    .filter((item): item is WebsiteItem => Boolean(item));
}

export default function SavedPage() {
  const savedSlugs = useSavedSlugs();
  const recentSlugs = useRecentSlugs();

  const savedTools = resolveList(savedSlugs);
  const recentTools = resolveList(recentSlugs);

  const compareHref =
    savedTools.length >= 2
      ? `/compare?tools=${savedTools
          .slice(0, 4)
          .map((t) => encodeURIComponent(t.slug))
          .join(",")}`
      : "/compare";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-8 sm:py-10 space-y-10 sm:space-y-12">
      <header className="pb-6 border-b border-black/[0.06] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0F766E] mb-2">
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Saved locally on this device</span>
          </div>
          <h1 className="text-display-hero text-[#141416] mb-2">
            Saved bookmarks
          </h1>
          <p className="text-body-lg text-[#42424a]">
            Your bookmarked tools and recently visited pages — stored privately in
            your browser without an account.
          </p>
        </div>

        {savedTools.length >= 2 && (
          <Link
            href={compareHref}
            className="group apple-press self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F766E] text-white text-[13px] font-semibold hover:bg-[#0D9488]"
          >
            Compare saved ({Math.min(savedTools.length, 4)})
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </Link>
        )}
      </header>

      <section>
        <h2 className="text-headline-lg text-[#141416] mb-4">
          Bookmarks ({savedTools.length})
        </h2>

        {savedTools.length === 0 ? (
          <div className="rounded-[24px] border border-black/[0.07] bg-[#faf9f7] p-10 text-center">
            <p className="text-headline-md text-[#141416] mb-2">
              No saved websites yet
            </p>
            <p className="text-body-sm text-[#42424a] mb-5">
              Tap the bookmark icon on any website card or tool page to build
              your personal toolkit.
            </p>
            <Link
              href="/categories/ai-machine-intelligence"
              className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F766E] text-white text-[13px] font-semibold"
            >
              Explore AI Tools
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {savedTools.map((tool, idx) => (
              <li key={tool.slug}>
                <WebsiteCard tool={tool} index={idx} footerLeft={tool.categoryName} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {recentTools.length > 0 && (
        <section className="pt-8 border-t border-black/[0.06]">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
            <h2 className="text-headline-lg text-[#141416]">
              Recently viewed ({recentTools.length})
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/website/${tool.slug}`}
                  className="flex items-center gap-3 rounded-[18px] border border-black/[0.07] bg-white p-3.5 hover-lift"
                >
                  <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-[#141416] truncate">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-[#71717a] truncate">
                      {tool.subcategory}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
