import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import { PROFESSIONS, countToolsInProfession } from "@/data/professions";
import { ProfessionIcon } from "./ProfessionIcon";

export function ProfessionalToolkits() {
  const featured = PROFESSIONS.filter((p) => p.isFeatured);
  const additional = PROFESSIONS.filter((p) => !p.isFeatured);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-3.5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0F766E] mb-1">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Professional Toolkits · Explore by Profession</span>
          </div>
          <h2 className="text-display-section text-[#141416]">
            Discover the best digital tools for your profession
          </h2>
        </div>

        <Link
          href="/professions"
          className="group inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D9488] hover:underline shrink-0"
        >
          All {PROFESSIONS.length} professions
          <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
        </Link>
      </div>

      {/* 4 Flagship Toolkits */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {featured.map((prof, idx) => {
          const toolCount = countToolsInProfession(prof);
          const previewSubs = prof.subcategories.slice(0, 3);
          return (
            <li
              key={prof.slug}
              style={{ "--enter-delay": `${idx * 30}ms` } as React.CSSProperties}
              className="animate-card-enter"
            >
              <Link
                href={`/professions/${prof.slug}`}
                className="group flex h-full flex-col justify-between gap-2 rounded-2xl border border-black/[0.08] bg-white p-3 sm:p-3.5 hover-lift shadow-[0_2px_8px_rgba(20,20,22,0.025)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl ${prof.iconBg} ${prof.accentText} inline-flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105`}
                    >
                      <ProfessionIcon slug={prof.slug} className="w-4 h-4" />
                    </span>
                    {prof.slug === "seo-specialists" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-[10px] font-semibold text-white">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        Priority · {toolCount}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[10.5px] font-medium text-[#0F766E]">
                        {prof.subcategories.length} areas · {toolCount} tools
                      </span>
                    )}
                  </div>

                  <h3 className="text-[15px] font-semibold leading-snug text-[#141416] group-hover:text-[#0D9488] transition-colors">
                    {prof.name}
                  </h3>
                  <p className="text-[12px] leading-snug text-[#42424a] line-clamp-2">
                    {prof.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {previewSubs.map((sub) => (
                      <span
                        key={sub.name}
                        className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] text-[#55555e] truncate max-w-full"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px] font-semibold text-[#0D9488]">
                  <span>Open toolkit</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* 15 Expanded Professions Strip */}
      <div className="mt-3 rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#55555e]">
            More role-based toolkits
          </span>
          <Link
            href="/search?q=find+keywords+for+my+website"
            className="text-[11.5px] font-semibold text-[#0D9488] hover:underline"
          >
            Search by task →
          </Link>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1.5">
          {additional.map((prof) => (
            <li key={prof.slug}>
              <Link
                href={`/professions/${prof.slug}`}
                data-sound="key"
                className="apple-press flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] bg-white px-2.5 py-2 hover:border-[#0D9488]/40 transition-colors group"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-6 h-6 shrink-0 rounded-lg ${prof.iconBg} ${prof.accentText} inline-flex items-center justify-center`}
                  >
                    <ProfessionIcon slug={prof.slug} className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#141416] group-hover:text-[#0D9488] truncate">
                    {prof.shortTitle}
                  </span>
                </span>
                <span className="text-[10px] font-mono text-[#71717a] shrink-0">
                  {countToolsInProfession(prof)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
