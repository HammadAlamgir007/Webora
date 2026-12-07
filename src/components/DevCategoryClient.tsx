"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Filter,
  RotateCcw,
  Search,
} from "lucide-react";
import type { DevCategory } from "@/data/dev-toolkits";
import type { PricingModel, WebsiteItem } from "@/data/webora-data";
import { WebsiteCard } from "./WebsiteCard";

type PricingFilter = "All" | PricingModel;
type HostingFilter =
  | "All"
  | "Cloud"
  | "Self-hosted"
  | "Local"
  | "Cloud & Self-hosted"
  | "Hybrid";
type LevelFilter = "All Levels" | "Beginner" | "Intermediate" | "Advanced";

function matchesDevSub(
  tool: WebsiteItem,
  categorySlug: string,
  subName: string
): boolean {
  const mapped = tool.devSubcategories?.[categorySlug];
  if (mapped && mapped.includes(subName)) return true;
  return tool.subcategory.toLowerCase() === subName.toLowerCase();
}

export function DevCategoryClient({
  category,
  tools,
}: {
  category: DevCategory;
  tools: WebsiteItem[];
}) {
  const searchParams = useSearchParams();
  const initialSub = searchParams.get("sub") ?? "";
  const initialLang = searchParams.get("lang") ?? "All";

  const [selectedSub, setSelectedSub] = useState<string>(
    category.subcategories.some((s) => s.name === initialSub) ? initialSub : "All"
  );
  const [pricingFilter, setPricingFilter] = useState<PricingFilter>("All");
  const [openSourceOnly, setOpenSourceOnly] = useState(false);
  const [officialDocsOnly, setOfficialDocsOnly] = useState(false);
  const [recentOnly, setRecentOnly] = useState(false);
  const [localOnly, setLocalOnly] = useState(false);
  const [languageFilter, setLanguageFilter] = useState<string>(initialLang);
  const [platformFilter, setPlatformFilter] = useState<string>("All");
  const [hostingFilter, setHostingFilter] = useState<HostingFilter>("All");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("All Levels");

  const availableLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const tool of tools) {
      for (const lang of tool.languages ?? []) {
        counts.set(lang, (counts.get(lang) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([lang]) => lang);
  }, [tools]);

  const availablePlatforms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const tool of tools) {
      for (const plat of tool.platforms) {
        counts.set(plat, (counts.get(plat) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([plat]) => plat);
  }, [tools]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      if (selectedSub !== "All" && !matchesDevSub(tool, category.slug, selectedSub)) return false;
      if (pricingFilter !== "All" && tool.pricingModel !== pricingFilter) return false;
      if (openSourceOnly && !(tool.isOpenSource || tool.pricingModel === "Open Source")) {
        return false;
      }
      if (officialDocsOnly && !tool.docsUrl) return false;
      if (recentOnly && !tool.isRecentlyUpdated) return false;
      if (localOnly && !(tool.isClientSide || tool.hostingMode === "Local")) return false;
      if (
        languageFilter !== "All" &&
        !(tool.languages ?? []).includes(languageFilter)
      ) {
        return false;
      }
      if (
        platformFilter !== "All" &&
        !tool.platforms.includes(platformFilter)
      ) {
        return false;
      }
      if (hostingFilter !== "All" && tool.hostingMode !== hostingFilter) {
        return false;
      }
      if (levelFilter !== "All Levels" && tool.experienceLevel !== levelFilter) {
        return false;
      }
      return true;
    });
  }, [
    tools,
    category.slug,
    selectedSub,
    pricingFilter,
    openSourceOnly,
    officialDocsOnly,
    recentOnly,
    localOnly,
    languageFilter,
    platformFilter,
    hostingFilter,
    levelFilter,
  ]);

  const hasActiveFilter =
    selectedSub !== "All" ||
    pricingFilter !== "All" ||
    openSourceOnly ||
    officialDocsOnly ||
    recentOnly ||
    localOnly ||
    languageFilter !== "All" ||
    platformFilter !== "All" ||
    hostingFilter !== "All" ||
    levelFilter !== "All Levels";

  const resetFilters = () => {
    setSelectedSub("All");
    setPricingFilter("All");
    setOpenSourceOnly(false);
    setOfficialDocsOnly(false);
    setRecentOnly(false);
    setLocalOnly(false);
    setLanguageFilter("All");
    setPlatformFilter("All");
    setHostingFilter("All");
    setLevelFilter("All Levels");
  };

  const sections = useMemo(() => {
    if (selectedSub !== "All") {
      const subObj = category.subcategories.find((s) => s.name === selectedSub);
      return [
        {
          name: selectedSub,
          description: subObj?.description ?? "",
          items: filteredTools,
        },
      ];
    }

    const mappedGroups = category.subcategories.map((sub) => ({
      name: sub.name,
      description: sub.description,
      items: filteredTools.filter((t) => matchesDevSub(t, category.slug, sub.name)),
    }));

    const assignedSlugs = new Set(mappedGroups.flatMap((g) => g.items.map((i) => i.slug)));
    const unassigned = filteredTools.filter((t) => !assignedSlugs.has(t.slug));
    if (unassigned.length > 0) {
      mappedGroups.push({
        name: "Additional Tools & Integrations",
        description: "Multi-category engineering tools mapped directly into this workflow.",
        items: unassigned,
      });
    }
    return mappedGroups.filter((g) => g.items.length > 0);
  }, [category.slug, category.subcategories, filteredTools, selectedSub]);

  return (
    <div className="space-y-4">
      {/* Task Shortcuts */}
      {category.tasks.length > 0 && (
        <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#55555e] mr-1">
              <Search className="w-3 h-3 text-[#0D9488]" aria-hidden="true" />
              Find by task:
            </span>
            {category.tasks.map((task) => (
              <Link
                key={task}
                href={`/search?q=${encodeURIComponent(task)}`}
                data-sound="key"
                className="apple-press px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E] transition-colors"
              >
                {task}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Security / Retirement Banner */}
      {category.securityNote && (
        <div
          role="note"
          className="rounded-2xl border border-amber-200 bg-[#FFFBEB] p-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-amber-950/90 leading-snug"
        >
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{category.securityNote}</p>
          </div>
          {category.slug === "developer-utilities" && (
            <Link
              href="/utilities"
              className="px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-[11.5px] font-semibold hover:bg-black shrink-0"
            >
              Open local utilities →
            </Link>
          )}
        </div>
      )}

      {/* Subcategory Pill Tabs */}
      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1">
        {["All", ...category.subcategories.map((s) => s.name)].map((name) => {
          const active = selectedSub === name;
          const count =
            name === "All"
              ? tools.length
              : tools.filter((t) => matchesDevSub(t, category.slug, name)).length;
          if (name !== "All" && count === 0) return null;
          return (
            <button
              key={name}
              type="button"
              data-sound="key"
              onClick={() => setSelectedSub(name)}
              className={`apple-press shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#1D1D1F] text-white"
                  : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
              }`}
            >
              {name} ({count})
            </button>
          );
        })}
      </div>

      {/* Multi-Axis Developer Filter Controls */}
      <div className="rounded-2xl border border-black/[0.06] bg-white p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#141416]">
            <Filter className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
            <span>
              Showing {filteredTools.length} of {tools.length} verified tools
            </span>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              data-sound="remove"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0D9488] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Pricing + Boolean Feature Toggles */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            ["All", "Free", "Open Source", "Freemium", "One-time Buy", "Commercial", "Verify"] as PricingFilter[]
          ).map((tier) => (
            <button
              key={tier}
              type="button"
              data-sound="key"
              onClick={() => setPricingFilter(tier)}
              className={`apple-press px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                pricingFilter === tier
                  ? "bg-[#CCFBF1] text-[#0F766E] font-semibold"
                  : "bg-[#F5F5F7] text-[#414753] hover:bg-[#EAEAEF]"
              }`}
            >
              {tier === "All" ? "All Pricing" : tier === "Verify" ? "Verify Pricing" : tier}
            </button>
          ))}

          <span className="h-4 w-px bg-black/[0.08] mx-0.5 hidden sm:inline-block" />

          <button
            type="button"
            aria-pressed={openSourceOnly}
            onClick={() => setOpenSourceOnly((v) => !v)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
              openSourceOnly
                ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold"
                : "bg-white border-black/[0.08] text-[#414753] hover:border-black/20"
            }`}
          >
            Open Source Only
          </button>

          <button
            type="button"
            aria-pressed={officialDocsOnly}
            onClick={() => setOfficialDocsOnly((v) => !v)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
              officialDocsOnly
                ? "bg-[#F0FDFA] border-[#0D9488]/40 text-[#0F766E] font-semibold"
                : "bg-white border-black/[0.08] text-[#414753] hover:border-black/20"
            }`}
          >
            Official Docs Available
          </button>

          <button
            type="button"
            aria-pressed={recentOnly}
            onClick={() => setRecentOnly((v) => !v)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
              recentOnly
                ? "bg-[#F0FDFA] border-[#0D9488]/40 text-[#0F766E] font-semibold"
                : "bg-white border-black/[0.08] text-[#414753] hover:border-black/20"
            }`}
          >
            Recently Updated
          </button>

          <button
            type="button"
            aria-pressed={localOnly}
            onClick={() => setLocalOnly((v) => !v)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
              localOnly
                ? "bg-[#F0FDFA] border-[#0D9488]/40 text-[#0F766E] font-semibold"
                : "bg-white border-black/[0.08] text-[#414753] hover:border-black/20"
            }`}
          >
            Local / Browser-First
          </button>
        </div>

        {/* Language / Platform / Hosting / Difficulty Selects */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <label className="block">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a] mb-0.5">
              Language
            </span>
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-black/[0.08] bg-[#F9F9FB] text-[12px] text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
            >
              <option value="All">All Languages</option>
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a] mb-0.5">
              Platform
            </span>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-black/[0.08] bg-[#F9F9FB] text-[12px] text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
            >
              <option value="All">All Platforms</option>
              {availablePlatforms.map((plat) => (
                <option key={plat} value={plat}>
                  {plat}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a] mb-0.5">
              Hosting Model
            </span>
            <select
              value={hostingFilter}
              onChange={(e) => setHostingFilter(e.target.value as HostingFilter)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-black/[0.08] bg-[#F9F9FB] text-[12px] text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
            >
              <option value="All">Cloud, Self-hosted &amp; Local</option>
              <option value="Cloud">Cloud / SaaS</option>
              <option value="Self-hosted">Self-hosted</option>
              <option value="Cloud & Self-hosted">Cloud &amp; Self-hosted</option>
              <option value="Local">Local Desktop / In-Browser</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-[#71717a] mb-0.5">
              Skill Level
            </span>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as LevelFilter)}
              className="w-full px-2.5 py-1.5 rounded-xl border border-black/[0.08] bg-[#F9F9FB] text-[12px] text-[#141416] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
            >
              <option value="All Levels">All Skill Levels</option>
              <option value="Beginner">Beginner Friendly</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced / Systems</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Grid by Subcategory */}
      {sections.length === 0 ? (
        <div className="rounded-2xl border border-black/[0.07] bg-white p-8 text-center space-y-2">
          <p className="text-[14px] font-semibold text-[#141416]">
            No tools match that combination of developer filters.
          </p>
          <p className="text-[12px] text-[#55555e]">
            Try broadening language, hosting model, or pricing tier.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-semibold hover:bg-black cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {sections.map((section) => (
            <section key={section.name} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-[16px] font-semibold text-[#141416]">
                    {section.name}
                  </h2>
                  {section.description && (
                    <p className="text-[12px] text-[#55555e]">{section.description}</p>
                  )}
                </div>
                <span className="text-[11px] font-mono text-[#71717a]">
                  {section.items.length}{" "}
                  {section.items.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-3.5">
                {section.items.map((tool, idx) => (
                  <li key={`${section.name}:${tool.slug}`}>
                    <WebsiteCard tool={tool} index={idx} showDevSpecs />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
