"use client";

import React, { useEffect, useState } from "react";
import { Bookmark, Share2, Check, ArrowUpRight } from "lucide-react";
import {
  recordRecentSlug,
  toggleSavedSlug,
  useSavedSlugs,
} from "@/lib/engagement";

export function WebsiteDetailActions({
  slug,
  url,
  name,
}: {
  slug: string;
  url: string;
  name: string;
}) {
  const savedSlugs = useSavedSlugs();
  const saved = savedSlugs.includes(slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    recordRecentSlug(slug);
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="apple-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black shadow-sm"
      >
        <span>Visit Official Website</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
      <button
        type="button"
        onClick={() => toggleSavedSlug(slug)}
        aria-pressed={saved}
        className={`apple-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-label-md font-medium cursor-pointer transition-colors ${
          saved
            ? "bg-[#0D9488]/10 border-[#0D9488]/30 text-[#0F766E]"
            : "bg-white border-black/[0.1] text-[#1D1D1F] hover:bg-[#F5F5F7]"
        }`}
      >
        <Bookmark className="w-3.5 h-3.5" fill={saved ? "currentColor" : "none"} />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>
      <button
        type="button"
        onClick={handleShare}
        aria-label={`Share ${name}`}
        className="apple-press p-2.5 rounded-full bg-white border border-black/[0.1] text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-emerald-600" />
        ) : (
          <Share2 className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
