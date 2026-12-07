"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Search } from "lucide-react";
import type { ProfessionToolkit } from "@/data/professions";
import type { WebsiteItem } from "@/data/webora-data";
import { WebsiteCard } from "./WebsiteCard";

type LicenseFilter = "All" | "Free / Open Source" | "Freemium" | "Commercial";

export function ProfessionDetailClient({
  profession,
  toolsBySlug,
}: {
  profession: ProfessionToolkit;
  toolsBySlug: Record<string, WebsiteItem>;
}) {
  const searchParams = useSearchParams();
  const initialSub = searchParams.get("sub") ?? "";
  const workflowCollections = useMemo(
    () => profession.workflowCollections ?? [],
    [profession.workflowCollections]
  );
  const [activeCollection, setActiveCollection] = useState<string>("All");
  const [activeSub, setActiveSub] = useState<string>(
    profession.subcategories.some((s) => s.name === initialSub) ? initialSub : "All"
  );
  const [license, setLicense] = useState<LicenseFilter>("All");

  const visibleSubcategories = useMemo(() => {
    return profession.subcategories.filter((sub) => {
      if (
        workflowCollections.length > 0 &&
        activeCollection !== "All" &&
        sub.collectionGroup !== activeCollection
      ) {
        return false;
      }
      if (activeSub !== "All" && sub.name !== activeSub) {
        return false;
      }
      return true;
    });
  }, [profession.subcategories, workflowCollections, activeCollection, activeSub]);

  const filterByLicense = (tool: WebsiteItem) => {
    if (license === "All") return true;
    if (license === "Free / Open Source") {
      return tool.pricingModel === "Free" || tool.pricingModel === "Open Source";
    }
    if (license === "Freemium") return tool.pricingModel === "Freemium";
    return tool.pricingModel === "Commercial" || tool.pricingModel === "One-time Buy";
  };

  return (
    <div className="space-y-4">
      {/* Task Shortcuts */}
      {profession.tasks.length > 0 && (
        <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#55555e] mr-1">
              <Search className="w-3 h-3 text-[#0D9488]" aria-hidden="true" />
              Accomplish a task:
            </span>
            {profession.tasks.map((task) => (
              <Link
                key={task.label}
                href={`/search?q=${encodeURIComponent(task.query)}`}
                data-sound="key"
                className="apple-press px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E] transition-colors"
              >
                {task.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Optional Medical / Verification Notice */}
      {profession.notice && (
        <div
          role="note"
          className="rounded-2xl border border-amber-200 bg-[#FFFBEB] p-3 flex items-start gap-2.5 text-[12.5px] text-amber-950/90 leading-snug"
        >
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{profession.notice}</p>
        </div>
      )}

      {/* Dedicated Editor / Workflow Collection Tabs (e.g., Video / Photo / Audio / Docs) */}
      {workflowCollections.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] mr-1">
            Collections:
          </span>
          {["All", ...workflowCollections].map((col) => {
            const active = activeCollection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => {
                  setActiveCollection(col);
                  setActiveSub("All");
                }}
                className={`apple-press px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0F766E] text-white"
                    : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>
      )}

      {/* Subcategory & Pricing Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-black/[0.06]">
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 pb-1 sm:pb-0">
          {["All", ...profession.subcategories
            .filter(
              (s) =>
                activeCollection === "All" || s.collectionGroup === activeCollection
            )
            .map((s) => s.name)].map((name) => {
            const active = activeSub === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveSub(name)}
                className={`apple-press shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {(["All", "Free / Open Source", "Freemium", "Commercial"] as LicenseFilter[]).map(
            (tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setLicense(tier)}
                className={`apple-press px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  license === tier
                    ? "bg-[#CCFBF1] text-[#0F766E] font-semibold"
                    : "text-neutral-600 hover:bg-black/5"
                }`}
              >
                {tier}
              </button>
            )
          )}
        </div>
      </div>

      {/* Subcategory Tool Sections */}
      <div className="space-y-5">
        {visibleSubcategories.map((sub) => {
          const items = sub.toolSlugs
            .map((slug) => toolsBySlug[slug])
            .filter((item): item is WebsiteItem => Boolean(item))
            .filter(filterByLicense);

          if (items.length === 0) return null;

          return (
            <section key={sub.name} className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-[16px] font-semibold text-[#141416] flex items-center gap-2">
                    <span>{sub.name}</span>
                    {sub.collectionGroup && (
                      <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10px] font-medium text-[#55555e]">
                        {sub.collectionGroup}
                      </span>
                    )}
                  </h2>
                  <p className="text-[12px] text-[#55555e]">{sub.description}</p>
                </div>
                <span className="text-[11px] font-mono text-[#71717a]">
                  {items.length} {items.length === 1 ? "site" : "sites"}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {items.map((tool, idx) => (
                  <li key={`${sub.name}-${tool.slug}`}>
                    <WebsiteCard tool={tool} index={idx} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
