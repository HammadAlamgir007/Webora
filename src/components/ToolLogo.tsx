"use client";

import React, { useState } from "react";
import { BadgeCheck } from "lucide-react";
import localIcons from "@/data/local-icons.json";

const LOCAL_ICON_MAP = localIcons as Record<string, string>;

const SIZE_CONFIG = {
  xs: { box: "w-7 h-7 rounded-lg text-[10px]", img: "w-5 h-5", px: 64 },
  sm: { box: "w-10 h-10 rounded-xl text-xs", img: "w-6 h-6", px: 128 },
  md: { box: "w-12 h-12 rounded-2xl text-sm", img: "w-8 h-8", px: 128 },
  lg: { box: "w-16 h-16 rounded-2xl text-xl", img: "w-11 h-11", px: 128 },
} as const;

/**
 * Crisp, high-visibility site icon used across cards, search results, compare tables,
 * and detail pages. Fetches high-DPI favicons with automatic placeholder detection
 * and fallback to a secondary provider or styled monogram.
 */
export function ToolLogo({
  site,
  size = "md",
  verified = false,
  className = "",
}: {
  site: {
    name: string;
    domain?: string;
    iconUrl?: string;
    iconBg: string;
    iconText: string;
    iconTextColor?: string;
  };
  size?: "xs" | "sm" | "md" | "lg";
  verified?: boolean;
  className?: string;
}) {
  const normalizedHost = site.domain
    ? site.domain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .split("/")[0]
      .replace(/^www\./, "")
    : "";
  const localSrc = site.iconUrl || (normalizedHost ? LOCAL_ICON_MAP[normalizedHost] : undefined);
  const initialStage = localSrc ? "local" : normalizedHost ? "google" : "monogram";

  const [prevKey, setPrevKey] = useState(`${normalizedHost}:${localSrc ?? ""}`);
  const [stage, setStage] = useState<"local" | "google" | "ddg" | "monogram">(initialStage);
  if (prevKey !== `${normalizedHost}:${localSrc ?? ""}`) {
    setPrevKey(`${normalizedHost}:${localSrc ?? ""}`);
    setStage(initialStage);
  }
  const { box, img, px } = SIZE_CONFIG[size];

  const src =
    stage === "local" && localSrc
      ? localSrc
      : stage === "google" && normalizedHost
        ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(normalizedHost)}&sz=${px}`
        : stage === "ddg" && normalizedHost
          ? `https://icons.duckduckgo.com/ip3/${encodeURIComponent(normalizedHost)}.ico`
          : null;

  const advanceFallback = () => {
    setStage((current) => {
      if (current === "local") return normalizedHost ? "google" : "monogram";
      if (current === "google") return "ddg";
      return "monogram";
    });
  };

  return (
    <span className={`relative inline-flex flex-shrink-0 ${className}`}>
      {src ? (
        <span
          className={`${box} bg-white border border-black/[0.08] flex items-center justify-center overflow-hidden shadow-[0_1px_3px_rgba(20,20,22,0.06)]`}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            width={px}
            height={px}
            loading="eager"
            decoding={stage === "local" ? "sync" : "async"}
            onError={advanceFallback}
            onLoad={(e) => {
              // Google S2 serves a 16x16 generic globe when no favicon exists.
              if (stage === "google" && e.currentTarget.naturalWidth <= 16) {
                advanceFallback();
              }
            }}
            className={`${img} object-contain rounded-md`}
          />
        </span>
      ) : (
        <span
          className={`${box} ${site.iconBg} ${site.iconTextColor ?? "text-white"
            } flex items-center justify-center font-bold tracking-tight shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05),0_1px_3px_rgba(20,20,22,0.08)]`}
          aria-hidden="true"
        >
          {site.iconText}
        </span>
      )}
      {verified && (
        <BadgeCheck className="absolute -bottom-1 -right-1 w-4 h-4 text-[#0D9488] bg-white rounded-full shadow-xs" />
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
