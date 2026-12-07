"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Flame, Gem, Sparkles, Tag } from "lucide-react";
import {
  WEBSITES,
  getWebsiteBySlug,
  type WebsiteItem,
} from "@/data/webora-data";
import { WebsiteCard } from "./WebsiteCard";

type DiscoverTab = "featured" | "trending" | "free" | "gems";

const FEATURED_SLUGS = [
  "linear",
  "uptodown",
  "excalidraw",
  "stirling-pdf",
  "bitwarden",
  "tubi",
  "f-droid",
  "justwatch",
];

const TABS: {
  id: DiscoverTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "featured", label: "Editor picks", icon: Sparkles },
  { id: "trending", label: "Trending", icon: Flame },
  { id: "free", label: "Best free tools", icon: Tag },
  { id: "gems", label: "Hidden gems", icon: Gem },
];

export function DiscoverStrip({
  excludeSlugs = [],
}: {
  excludeSlugs?: string[];
}) {
  const [activeTab, setActiveTab] = useState<DiscoverTab>("featured");
  const excludedSet = useMemo(() => new Set(excludeSlugs), [excludeSlugs]);

  const items: WebsiteItem[] = useMemo(() => {
    const pool = WEBSITES.filter((w) => !excludedSet.has(w.slug));
    if (activeTab === "featured") {
      const picked: WebsiteItem[] = [];
      const seen = new Set<string>();
      for (const slug of FEATURED_SLUGS) {
        if (excludedSet.has(slug)) continue;
        const match = getWebsiteBySlug(slug);
        if (match && !seen.has(match.slug)) {
          picked.push(match);
          seen.add(match.slug);
        }
      }
      for (const site of pool) {
        if (picked.length >= 8) break;
        if (!seen.has(site.slug) && site.isVerified) {
          picked.push(site);
          seen.add(site.slug);
        }
      }
      return picked.slice(0, 8);
    }
    if (activeTab === "trending") {
      return pool.filter((w) => w.isTrending).slice(0, 8);
    }
    if (activeTab === "free") {
      return [...pool]
        .filter((w) => w.pricingModel === "Free" || w.pricingModel === "Open Source")
        .sort((a, b) => b.curatorScore - a.curatorScore)
        .slice(0, 8);
    }
    return [...pool]
      .filter((w) => !w.isTrending && (w.isClientSide || w.zeroTrackers || w.curatorScore >= 9))
      .sort((a, b) => b.curatorScore - a.curatorScore)
      .slice(0, 8);
  }, [activeTab, excludedSet]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F766E] mb-1">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Featured &amp; Trending</span>
          </div>
          <h2 className="text-display-section text-[#171717]">
            Popular &amp; editor-verified picks
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0"
            role="tablist"
            aria-label="Featured website filters"
          >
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
                  className={`apple-press shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F766E] text-white shadow-[0_2px_10px_rgba(13,148,136,0.22)]"
                      : "bg-white text-[#404040] border border-black/[0.08] hover:text-[#171717]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>
          <Link
            href="/directory"
            className="group hidden md:inline-flex items-center gap-1 pl-2 text-[14px] font-semibold text-[#0D9488] hover:underline"
          >
            <span>All tools</span>
            <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
        {items.map((tool, idx) => (
          <li key={`${activeTab}-${tool.slug}`}>
            <WebsiteCard
              tool={tool}
              index={idx}
              footerLeft={tool.categoryName}
              inspectLabel="Inspect"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
