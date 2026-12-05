"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Search, Sparkles, X } from "lucide-react";
import {
  PROFESSIONS,
  countToolsInProfession,
  type ProfessionGroup,
} from "@/data/professions";
import { ProfessionIcon } from "./ProfessionIcon";

const GROUPS: ("All Toolkits" | ProfessionGroup)[] = [
  "All Toolkits",
  "Flagship Toolkits",
  "Engineering & Security",
  "Creative & Media",
  "Research, Law & Education",
  "Business, Commerce & Freelance",
];

export function ProfessionsDirectoryClient() {
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<"All Toolkits" | ProfessionGroup>("All Toolkits");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROFESSIONS.filter((prof) => {
      if (selectedGroup !== "All Toolkits" && prof.group !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        prof.name,
        prof.tagline,
        prof.description,
        ...prof.subcategories.map((s) => s.name),
        ...prof.tasks.map((t) => t.label),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedGroup]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-6">
      <header className="pb-4 border-b border-black/[0.06] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[11.5px] font-medium text-[#0F766E] mb-2">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{PROFESSIONS.length} Professional Toolkits · Role &amp; Task Discovery</span>
          </div>
          <h1 className="text-display-hero text-[#1D1D1F] mb-1.5">
            Professional Toolkits
          </h1>
          <p className="text-[14px] text-[#414753] max-w-2xl">
            Find trusted websites, software, official APIs, and web services organized around
            your profession and the exact tasks you want to accomplish.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter professions or tasks..."
            aria-label="Filter professions or tasks"
            className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#E5E5EA] text-[13px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:border-[#0D9488]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#1D1D1F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Group filter pills */}
      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 py-3.5">
        {GROUPS.map((group) => {
          const active = selectedGroup === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`apple-press shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#0F766E] text-white"
                  : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
              }`}
            >
              {group}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <p className="text-headline-md text-[#1D1D1F] mb-1.5">
            No matching professional toolkits
          </p>
          <p className="text-body-sm text-[#414753] mb-4">
            Try clearing your filter or search directly by task in Siftly Search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedGroup("All Toolkits");
            }}
            className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {filtered.map((prof) => {
            const totalTools = countToolsInProfession(prof);
            return (
              <li
                key={prof.slug}
                className={`flex flex-col justify-between gap-2 rounded-2xl border p-3.5 hover-lift ${
                  prof.isFeatured
                    ? "border-[#0D9488]/30 bg-gradient-to-br from-[#F0FDFA]/65 via-white to-[#FFF7ED]/35"
                    : "border-[#E5E5EA] bg-white"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-xl ${prof.iconBg} ${prof.accentText} inline-flex items-center justify-center shadow-xs`}
                    >
                      <ProfessionIcon slug={prof.slug} className="w-4 h-4" />
                    </span>
                    <div className="flex items-center gap-1">
                      {prof.priorityBadge && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F766E] text-[10px] font-semibold text-white">
                          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                          Flagship
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] font-medium text-[#414753]">
                        {totalTools} tools
                      </span>
                    </div>
                  </div>

                  <Link href={`/professions/${prof.slug}`} className="group block">
                    <h2 className="text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0D9488] transition-colors">
                      {prof.name}
                    </h2>
                  </Link>
                  <p className="text-[12px] text-[#414753] leading-snug line-clamp-2">
                    {prof.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {prof.subcategories.slice(0, 4).map((sub) => (
                      <Link
                        key={sub.name}
                        href={`/professions/${prof.slug}?sub=${encodeURIComponent(sub.name)}`}
                        className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] text-[#414753] hover:bg-[#CCFBF1] hover:text-[#0F766E] transition-colors truncate max-w-full"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px]">
                  <span className="text-neutral-500">
                    {prof.subcategories.length} subcategories
                  </span>
                  <Link
                    href={`/professions/${prof.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0D9488] hover:underline"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
