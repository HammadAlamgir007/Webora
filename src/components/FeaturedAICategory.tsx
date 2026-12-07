"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  getCategoryBySlug,
  getWebsitesByCategory,
} from "@/data/webora-data";
import { WebsiteCard } from "./WebsiteCard";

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
    <div className="rounded-[24px] sm:rounded-[30px] border border-[#0D9488]/20 bg-gradient-to-br from-[#F0FDFA]/90 via-white to-[#FFF7ED]/55 p-4 sm:p-6 shadow-[0_12px_36px_-18px_rgba(13,148,136,0.18)]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3.5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[12px] font-semibold uppercase tracking-wider mb-1.5 shadow-xs">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>High Priority · Special Category</span>
          </div>
          <h2 className="text-display-section text-[#141416] mb-1">
            AI Tools Hub
          </h2>
          <p className="text-[15px] leading-relaxed text-[#42424a] max-w-2xl">
            {allAiTools.length + openAiCount} curated &amp; indexed AI tools — writing,
            coding, image &amp; video, audio, automation, research, and OSINT.
          </p>
        </div>

        <Link
          href={activeCategoryHref}
          className="group apple-press inline-flex items-center justify-center gap-1.5 self-start lg:self-auto px-4 py-2.5 rounded-xl bg-[#171717] text-white text-[13.5px] font-semibold hover:bg-black shadow-xs"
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
              className={`apple-press shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#0F766E] text-white shadow-[0_2px_8px_rgba(13,148,136,0.25)]"
                  : "bg-white/95 text-[#42424a] border border-black/[0.08] hover:border-[#0D9488]/40 hover:text-[#0F766E]"
              }`}
            >
              <span>{sub}</span>
              <span
                className={`text-[11.5px] font-mono ${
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
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
        {displayedTools.map((tool, idx) => (
          <li key={`${activeSub}-${tool.slug}`}>
            <WebsiteCard
              tool={tool}
              index={idx}
              eyebrow={tool.subcategory}
              showScore
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
