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
    return list.slice(0, 6);
  }, [allAiTools, activeSub, subcategories]);

  const activeCategoryHref =
    activeSub === subcategories[0]
      ? "/categories/ai-machine-intelligence"
      : `/categories/ai-machine-intelligence?sub=${encodeURIComponent(activeSub)}`;

  return (
    <div className="rounded-[22px] sm:rounded-[28px] border border-[#0D9488]/20 bg-gradient-to-br from-[#F0FDFA]/85 via-white to-[#FFF7ED]/55 p-4 sm:p-6 md:p-8 shadow-[0_12px_40px_-20px_rgba(13,148,136,0.22)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5 mb-5 sm:mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[11px] font-semibold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>High Priority · Special Category</span>
          </div>
          <h2 className="text-display-section text-[#141416] mb-2">
            AI Tools Hub
          </h2>
          <p className="text-body-sm md:text-body-md text-[#42424a] max-w-2xl">
            {allAiTools.length + openAiCount} curated &amp; indexed AI tools organized by
            use case — writing, coding, image &amp; video, audio, automation,
            research, marketing, and OSINT.
          </p>
        </div>

        <Link
          href={activeCategoryHref}
          className="group apple-press inline-flex items-center justify-center gap-1.5 self-start lg:self-auto px-4 py-2.5 rounded-full bg-[#141416] text-white text-[13px] font-semibold hover:bg-black"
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
        className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-1 sm:pb-0 mb-5 sm:mb-6"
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
              className={`apple-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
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
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {displayedTools.map((tool, idx) => (
          <li
            key={`${activeSub}-${tool.slug}`}
            style={{ "--enter-delay": `${idx * 40}ms` } as React.CSSProperties}
            className="animate-card-enter flex flex-col justify-between rounded-[20px] sm:rounded-[22px] border border-black/[0.07] bg-white p-4 sm:p-5 hover-lift"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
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

              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EA580C] mb-1.5">
                {tool.subcategory}
              </p>
              <p className="text-[13px] leading-relaxed text-[#42424a] line-clamp-2 mb-4">
                {tool.tagline}
              </p>
            </div>

            <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between gap-3 text-[12px]">
              <span className="font-semibold text-[#0D9488]">
                Score {tool.curatorScore.toFixed(1)}/10
              </span>
              <div className="flex items-center gap-3">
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
