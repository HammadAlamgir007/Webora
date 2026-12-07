"use client";

import React from "react";
import { Bookmark } from "lucide-react";
import { toggleSavedSlug, useSavedSlugs } from "@/lib/engagement";

export function BookmarkButton({
  slug,
  name,
  className = "",
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const savedSlugs = useSavedSlugs();
  const saved = savedSlugs.includes(slug);

  return (
    <button
      type="button"
      data-sound={saved ? "remove" : "pop"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSavedSlug(slug);
      }}
      aria-label={saved ? `Remove ${name} from saved` : `Save ${name}`}
      aria-pressed={saved}
      title={saved ? "Saved — click to remove" : "Save bookmark"}
      className={`apple-press inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors cursor-pointer ${
        saved
          ? "bg-[#F0FDFA] border-[#0D9488]/35 text-[#0F766E]"
          : "bg-white border-black/[0.08] text-[#71717a] hover:text-[#0F766E] hover:border-[#0D9488]/35"
      } ${className}`}
    >
      <Bookmark
        className="w-3.5 h-3.5"
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </button>
  );
}
