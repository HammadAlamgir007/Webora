import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { WebsiteItem } from "@/data/webora-data";
import { ToolLogo } from "./ToolLogo";
import { BookmarkButton } from "./BookmarkButton";

export interface WebsiteCardProps {
  tool: WebsiteItem;
  index?: number;
  eyebrow?: string;
  footerLeft?: string;
  showScore?: boolean;
  showBookmark?: boolean;
  showDevSpecs?: boolean;
  inspectLabel?: "Inspect" | "Details";
  className?: string;
}

/**
 * Canonical website/tool discovery card shared across homepage tabs,
 * categories, dev toolkits, profession views, directory grids, and saved lists.
 */
export function WebsiteCard({
  tool,
  index = 0,
  eyebrow,
  footerLeft,
  showScore = false,
  showBookmark = true,
  showDevSpecs = false,
  inspectLabel = "Details",
  className = "",
}: WebsiteCardProps) {
  const pricingText =
    tool.pricingModel === "Verify" ? "Verify pricing" : tool.pricingBadge;

  return (
    <article
      style={
        index > 0
          ? ({
              "--enter-delay": `${Math.min(index, 11) * 24}ms`,
            } as React.CSSProperties)
          : undefined
      }
      className={`animate-card-enter flex h-full flex-col justify-between gap-2.5 rounded-[20px] border border-black/[0.08] bg-white p-4 hover-lift ${className}`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/website/${tool.slug}`}
            className="flex items-center gap-2.5 min-w-0 group"
          >
            <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
            <div className="min-w-0">
              <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#171717] group-hover:text-[#0D9488] transition-colors truncate">
                {tool.name}
              </h3>
              <p className="text-[12px] font-mono text-[#737373] truncate">
                {tool.domain}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[12px] font-medium text-[#0F766E]">
              {pricingText}
            </span>
            {showBookmark && (
              <BookmarkButton slug={tool.slug} name={tool.name} />
            )}
          </div>
        </div>

        {eyebrow && (
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#EA580C] truncate">
            {eyebrow}
          </p>
        )}

        <p className="text-[14px] leading-relaxed text-[#52525b] line-clamp-2">
          {tool.tagline}
        </p>

        {showDevSpecs && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {(tool.languages ?? []).slice(0, 2).map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[11px] font-mono text-[#404040]"
              >
                <Code2 className="w-3 h-3 text-[#0D9488]" aria-hidden="true" />
                {lang}
              </span>
            ))}
            {tool.hostingMode && (
              <span className="px-2 py-0.5 rounded-md bg-[#FAFAF9] border border-black/[0.06] text-[11px] text-[#52525b]">
                {tool.hostingMode}
              </span>
            )}
            {tool.isClientSide && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-[11px] text-emerald-700 font-medium">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                Local
              </span>
            )}
          </div>
        )}
      </div>

      <div className="pt-2.5 border-t border-black/[0.05] flex items-center justify-between gap-2 text-[13px]">
        {showDevSpecs ? (
          <div className="flex items-center gap-2.5 min-w-0">
            {tool.docsUrl && (
              <a
                href={tool.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#52525b] hover:text-[#0D9488]"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Docs
              </a>
            )}
            {tool.repoUrl && (
              <a
                href={tool.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#52525b] hover:text-[#0D9488]"
              >
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                Repo
              </a>
            )}
          </div>
        ) : showScore ? (
          <span className="font-semibold text-[#0D9488]">
            {tool.curatorScore.toFixed(1)}/10
          </span>
        ) : footerLeft ? (
          <span className="text-[#737373] truncate">{footerLeft}</span>
        ) : (
          <span className="text-[#737373] truncate">{tool.subcategory}</span>
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href={`/website/${tool.slug}`}
            className="font-semibold text-[#0D9488] hover:underline"
          >
            {inspectLabel}
          </Link>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-0.5 font-semibold text-[#171717] hover:text-[#0D9488]"
          >
            <span>Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 arrow-lift" aria-hidden="true" />
            <span className="sr-only"> {tool.name}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
