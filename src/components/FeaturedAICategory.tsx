"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  getCategoryBySlug,
  getWebsitesByCategory,
} from "@/data/webora-data";
import { ToolLogo } from "./ToolLogo";
import { BookmarkButton } from "./BookmarkButton";

export function FeaturedAICategory({ openAiCount = 0 }: { openAiCount?: number }) {
  const aiCategory = getCategoryBySlug("ai-machine-intelligence");
  const allAiTools = useMemo(
    () => getWebsitesByCategory("ai-machine-intelligence"),
    []
  );

  const subcategories = useMemo(
    () => aiCategory?.subcategories ?? ["All AI Tools"],
    [aiCategory]
  );

  const [activeSub, setActiveSub] = useState<string>(subcategories[0]);

  const countsBySub = useMemo(() => {
    const map: Record<string, number> = {};
    for (const tool of allAiTools) {
      map[tool.subcategory] = (map[tool.subcategory] ?? 0) + 1;
    }
    return map;
  }, [allAiTools]);

  const displayedTools = useMemo(() => {
    const list =
      activeSub === subcategories[0]
        ? [...allAiTools].sort((a, b) => {
            if (a.isTrending !== b.isTrending) return a.isTrending ? -1 : 1;
            return b.curatorScore - a.curatorScore;
          })
        : allAiTools
            .filter((t) => t.subcategory === activeSub)
            .sort((a, b) => b.curatorScore - a.curatorScore);
    return list.slice(0, 8);
  }, [allAiTools, activeSub, subcategories]);

  const activeCategoryHref =
    activeSub === subcategories[0]
      ? "/categories/ai-machine-intelligence"
      : `/categories/ai-machine-intelligence?sub=${encodeURIComponent(activeSub)}`;

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-[#0D9488]/20 bg-gradient-to-br from-[#F0FDFA]/85 via-white to-[#FFF7ED]/55 p-3.5 sm:p-5 shadow-[0_10px_32px_-18px_rgba(13,148,136,0.2)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3.5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[10.5px] font-semibold uppercase tracking-wider mb-1.5 shadow-xs">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>High Priority · Special Category</span>
          </div>
          <h2 className="text-display-section text-[#141416] mb-1">
            AI Tools Hub
          </h2>
          <p className="text-[13px] text-[#42424a] max-w-2xl">
            {allAiTools.length + openAiCount} curated &amp; indexed AI tools — writing,
            coding, image &amp; video, audio, automation, research, and OSINT.
          </p>
        </div>

        <Link
          href={activeCategoryHref}
          className="group apple-press inline-flex items-center justify-center gap-1.5 self-start lg:self-auto px-3.5 py-2 rounded-full bg-[#141416] text-white text-[12.5px] font-semibold hover:bg-black"
        >
          <span>
            {activeSub === subcategories[0]
              ? `All ${allAiTools.length} AI tools`
              : `Explore ${activeSub}`}
          </span>
          <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
        </Link>
      </div>

      {/* Subcategory pills */}
      <div
        className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1 pb-1 sm:pb-0 mb-3.5"
        role="tablist"
        aria-label="AI tool subcategories"
      >
        {subcategories.map((sub, idx) => {
          const active = activeSub === sub;
          const count = idx === 0 ? allAiTools.length : (countsBySub[sub] ?? 0);
          return (
            <button
              key={sub}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSub(sub)}
              className={`apple-press shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#0F766E] text-white shadow-[0_2px_8px_rgba(13,148,136,0.25)]"
                  : "bg-white/95 text-[#42424a] border border-black/[0.08] hover:border-[#0D9488]/40 hover:text-[#0F766E]"
              }`}
            >
              <span>{sub}</span>
              <span
                className={`text-[10px] font-mono ${
                  active ? "text-white/80" : "text-[#71717a]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered AI Tool Cards */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {displayedTools.map((tool, idx) => (
          <li
            key={`${activeSub}-${tool.slug}`}
            style={{ "--enter-delay": `${idx * 30}ms` } as React.CSSProperties}
            className="animate-card-enter flex flex-col justify-between gap-2 rounded-2xl border border-black/[0.07] bg-white p-3 sm:p-3.5 hover-lift"
          >
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/website/${tool.slug}`}
                  className="flex items-center gap-2.5 min-w-0 group"
                >
                  <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-[#141416] group-hover:text-[#0D9488] transition-colors truncate">
                      {tool.name}
                    </h3>
                    <p className="text-[10.5px] font-mono text-[#71717a] truncate">
                      {tool.domain}
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[10.5px] font-medium text-[#0F766E]">
                    {tool.pricingBadge}
                  </span>
                  <BookmarkButton slug={tool.slug} name={tool.name} />
                </div>
              </div>

              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#EA580C] truncate">
                {tool.subcategory}
              </p>
              <p className="text-[12px] leading-snug text-[#42424a] line-clamp-2">
                {tool.tagline}
              </p>
            </div>

            <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between gap-2 text-[11.5px]">
              <span className="font-semibold text-[#0D9488]">
                {tool.curatorScore.toFixed(1)}/10
              </span>
              <div className="flex items-center gap-2.5">
                <Link
                  href={`/website/${tool.slug}`}
                  className="font-semibold text-[#0D9488] hover:underline"
                >
                  Details
                </Link>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-0.5 font-semibold text-[#141416] hover:text-[#0D9488]"
                >
                  Visit
                  <ArrowUpRight className="w-3.5 h-3.5 arrow-lift" aria-hidden="true" />
                  <span className="sr-only"> {tool.name}</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
