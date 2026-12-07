import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import { PROFESSIONS, countToolsInProfession } from "@/data/professions";
import { ProfessionIcon } from "./ProfessionIcon";

export function ProfessionalToolkits() {
  const featured = PROFESSIONS.filter((p) => p.isFeatured);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F766E] mb-1">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Professional Toolkits · Explore by Profession</span>
          </div>
          <h2 className="text-display-section text-[#171717]">
            Tools organized around your profession
          </h2>
        </div>

        <Link
          href="/professions"
          className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[#0D9488] hover:underline shrink-0"
        >
          All {PROFESSIONS.length} professions
          <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
        </Link>
      </div>

      {/* 4 Flagship Toolkits */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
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
                className="group flex h-full flex-col justify-between gap-2.5 rounded-[20px] border border-black/[0.08] bg-white p-4 hover-lift"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-9 h-9 rounded-xl ${prof.iconBg} ${prof.accentText} inline-flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105`}
                    >
                      <ProfessionIcon slug={prof.slug} className="w-4.5 h-4.5" />
                    </span>
                    {prof.slug === "seo-specialists" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-[11.5px] font-semibold text-white">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        Priority · {toolCount}
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[12px] font-medium text-[#0F766E]">
                        {prof.subcategories.length} areas · {toolCount} tools
                      </span>
                    )}
                  </div>

                  <h3 className="text-[16.5px] font-semibold leading-snug text-[#171717] group-hover:text-[#0D9488] transition-colors">
                    {prof.name}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#52525b] line-clamp-2">
                    {prof.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {previewSubs.map((sub) => (
                      <span
                        key={sub.name}
                        className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11.5px] text-[#52525b] truncate max-w-full"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-black/[0.05] flex items-center justify-between text-[13px] font-semibold text-[#0D9488]">
                  <span>Open toolkit</span>
                  <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Software Development & Engineering Flagship Banner */}
      <Link
        href="/dev"
        className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[20px] border border-[#0D9488]/25 bg-gradient-to-r from-[#F0FDFA]/85 via-white to-slate-50/70 p-4 sm:p-5 hover:border-[#0D9488]/50 transition-colors group shadow-[var(--shadow-subtle)]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="w-10 h-10 rounded-xl bg-slate-100 text-[#171717] inline-flex items-center justify-center shrink-0">
            <ProfessionIcon slug="developers" className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[16px] font-semibold text-[#171717] group-hover:text-[#0D9488] transition-colors">
              Software Development &amp; Engineering Hub · 15 SDLC Categories
            </p>
            <p className="text-[14px] text-[#52525b] truncate">
              IDEs, backend frameworks, API testers, databases, diagnostics, SDK registries &amp; local browser utilities.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D9488] shrink-0">
          Explore 240+ dev tools
          <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
