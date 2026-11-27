import React from "react";
import { BadgeCheck } from "lucide-react";

/**
 * Compact tool monogram used across cards, search results, and the compare
 * table. Keeps the visual language consistent without shipping logo assets.
 */
export function ToolLogo({
  site,
  size = "md",
  verified = false,
  className = "",
}: {
  site: {
    name: string;
    iconBg: string;
    iconText: string;
    iconTextColor?: string;
  };
  size?: "xs" | "sm" | "md" | "lg";
  verified?: boolean;
  className?: string;
}) {
  const sizeClass =
    size === "xs"
      ? "w-7 h-7 rounded-lg text-[9px]"
      : size === "sm"
        ? "w-9 h-9 rounded-xl text-[10px]"
        : size === "lg"
          ? "w-14 h-14 rounded-2xl text-lg"
          : "w-11 h-11 rounded-2xl text-xs";

  return (
    <span className={`relative inline-flex flex-shrink-0 ${className}`}>
      <span
        className={`${sizeClass} ${site.iconBg} ${
          site.iconTextColor ?? "text-white"
        } flex items-center justify-center font-bold tracking-tight shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]`}
        aria-hidden="true"
      >
        {site.iconText}
      </span>
      {verified && (
        <BadgeCheck className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 text-[#0071E3] bg-white rounded-full" />
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
