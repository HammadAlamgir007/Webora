"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Compass, Flame, Gem, Sparkles, Tag } from "lucide-react";
import { WEBSITES, getWebsiteBySlug, type WebsiteItem } from "@/data/webora-data";
import { useRecentSlugs } from "@/lib/engagement";
import { ToolLogo } from "./ToolLogo";
import { BookmarkButton } from "./BookmarkButton";

type DiscoverTab = "trending" | "free" | "gems" | "recent";

const TABS: { id: DiscoverTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "trending", label: "Trending", icon: Flame },
  { id: "free", label: "Best free tools", icon: Tag },
  { id: "gems", label: "Hidden gems", icon: Gem },
  { id: "recent", label: "Recently added", icon: Sparkles },
];

export function DiscoverStrip({ excludeSlugs = [] }: { excludeSlugs?: string[] }) {
  const [activeTab, setActiveTab] = useState<DiscoverTab>("trending");
  const excludedSet = useMemo(() => new Set(excludeSlugs), [excludeSlugs]);
  const recentSlugs = useRecentSlugs();
  const recentTools = useMemo(
    () =>
      recentSlugs
        .filter((slug) => !excludedSet.has(slug))
        .map((slug) => getWebsiteBySlug(slug))
        .filter((w): w is WebsiteItem => Boolean(w))
        .slice(0, 4),
    [recentSlugs, excludedSet]
  );

  const items: WebsiteItem[] = useMemo(() => {
    const pool = WEBSITES.filter((w) => !excludedSet.has(w.slug));
    if (activeTab === "trending") {
      return pool.filter((w) => w.isTrending).slice(0, 8);
    }
    if (activeTab === "free") {
      return [...pool]
        .filter((w) => w.pricingModel === "Free" || w.pricingModel === "Open Source")
        .sort((a, b) => b.curatorScore - a.curatorScore)
        .slice(0, 8);
    }
    if (activeTab === "gems") {
      return [...pool]
        .filter((w) => !w.isTrending && (w.isClientSide || w.zeroTrackers || w.curatorScore >= 9))
        .sort((a, b) => b.curatorScore - a.curatorScore)
        .slice(0, 8);
    }
    const recent = pool.filter((w) => Boolean(w.recentlyAdded));
    return (recent.length >= 8 ? recent : [...pool].slice(-8).reverse()).slice(0, 8);
  }, [activeTab, excludedSet]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#0F766E] mb-1">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Siftly Discover</span>
          </div>
          <h2 className="text-display-section text-[#141416]">
            Curated picks worth bookmarking
          </h2>
        </div>

        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1 pb-1 sm:pb-0" role="tablist" aria-label="Siftly Discover filters">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`apple-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0F766E] text-white shadow-[0_2px_10px_rgba(13,148,136,0.22)]"
                    : "bg-white text-[#42424a] border border-black/[0.08] hover:text-[#141416]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {items.map((tool, idx) => (
          <li
            key={`${activeTab}-${tool.slug}`}
            style={{ "--enter-delay": `${idx * 30}ms` } as React.CSSProperties}
            className="animate-card-enter"
          >
            <Link
              href={`/website/${tool.slug}`}
              className="flex h-full flex-col justify-between gap-2 rounded-2xl border border-black/[0.07] bg-white p-3 sm:p-3.5 hover-lift"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-[#141416] truncate">
                        {tool.name}
                      </h3>
                      <p className="text-[10.5px] font-mono text-[#71717a] truncate">
                        {tool.domain}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[10.5px] font-medium text-[#0F766E]">
                      {tool.pricingBadge}
                    </span>
                    <BookmarkButton slug={tool.slug} name={tool.name} />
                  </div>
                </div>
                <p className="text-[12px] leading-snug text-[#42424a] line-clamp-2">
                  {tool.tagline}
                </p>
              </div>

              <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px]">
                <span className="text-[#55555e] truncate">{tool.subcategory}</span>
                <span className="font-semibold text-[#0D9488] flex-shrink-0">
                  {tool.curatorScore.toFixed(1)}/10
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {recentTools.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-black/[0.06]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#55555e]">
              <Clock className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
              Recently viewed
            </span>
            <Link
              href="/saved"
              className="text-[11.5px] font-semibold text-[#0D9488] hover:underline"
            >
              View saved &amp; history →
            </Link>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {recentTools.map((tool) => (
              <li key={tool.slug}>
                <Link
                  href={`/website/${tool.slug}`}
                  className="apple-press flex items-center gap-2 rounded-xl border border-black/[0.06] bg-white px-2.5 py-2 hover:border-[#0D9488]/40 transition-colors"
                >
                  <ToolLogo site={tool} size="xs" verified={tool.isVerified} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] font-semibold text-[#141416] truncate">
                      {tool.name}
                    </span>
                    <span className="block text-[10.5px] text-[#71717a] truncate">
                      {tool.subcategory}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[12.5px] font-semibold text-[#0D9488]">
        <Link href="/directory" className="group inline-flex items-center gap-1 hover:underline">
          Browse full A–Z directory
          <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
        </Link>
        <Link href="/collections" className="group inline-flex items-center gap-1 hover:underline">
          Explore curated collections
          <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
