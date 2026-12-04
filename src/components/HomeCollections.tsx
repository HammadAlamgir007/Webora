import React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { CURATED_STACKS, getWebsiteBySlug } from "@/data/webora-data";
import { ToolLogo } from "./ToolLogo";

export function HomeCollections() {
  const stacks = CURATED_STACKS.slice(0, 3);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#2563EB] mb-2">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Curated collections</span>
          </div>
          <h2 className="text-display-section text-[#141416]">
            Hand-picked toolkits for specific goals
          </h2>
        </div>

        <Link
          href="/collections"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D9488] hover:underline"
        >
          All collections
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stacks.map((stack) => {
          const stackTools = stack.toolSlugs
            .map((slug) => getWebsiteBySlug(slug))
            .filter((item): item is NonNullable<typeof item> => Boolean(item))
            .slice(0, 4);

          return (
            <li key={stack.slug}>
              <Link
                href="/collections"
                className="flex h-full flex-col justify-between rounded-[22px] border border-black/[0.07] bg-white p-5 hover-lift"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[11px] font-semibold text-[#0F766E]">
                      {stack.badge}
                    </span>
                    <span className="text-[11px] text-[#71717a]">
                      {stack.category}
                    </span>
                  </div>

                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#141416] mb-2">
                    {stack.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#42424a] line-clamp-2 mb-5">
                    {stack.subtitle}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-black/[0.05] flex items-center justify-between gap-3">
                  <div className="flex items-center -space-x-1.5">
                    {stackTools.map((tool) => (
                      <ToolLogo
                        key={tool.slug}
                        site={tool}
                        size="xs"
                        className="ring-2 ring-white rounded-lg"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0D9488]">
                    Open stack
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
