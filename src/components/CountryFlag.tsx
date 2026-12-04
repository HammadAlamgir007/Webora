import React from "react";
import type { CountryCode } from "@/data/activities";

const SIZE_CLASSES = {
  sm: "w-[18px] h-3 rounded-[3px]",
  md: "w-[26px] h-[18px] rounded-[4px]",
  lg: "w-9 h-6 rounded-[6px]",
} as const;

const US_ODD_ROW_Y = [2.2, 7.0, 11.8];
const US_ODD_COL_X = [2.4, 6.2, 10.0, 13.8];
const US_EVEN_ROW_Y = [4.6, 9.4];
const US_EVEN_COL_X = [4.3, 8.1, 11.9];
const US_RED_STRIPE_Y = [0, 4, 8, 12, 16, 20, 24];

function renderFlagArtwork(code: CountryCode): React.ReactNode {
  switch (code) {
    case "pk":
      return (
        <svg viewBox="0 0 36 24" className="block w-full h-full">
          <rect width="36" height="24" fill="#01411C" />
          <rect width="9" height="24" fill="#FFFFFF" />
          <circle cx="21.8" cy="12" r="5.6" fill="#FFFFFF" />
          <circle cx="23.6" cy="10.6" r="4.7" fill="#01411C" />
          <polygon
            fill="#FFFFFF"
            points="25,7.35 25.48,8.74 26.95,8.77 25.78,9.65 26.21,11.06 25,10.22 23.79,11.06 24.22,9.65 23.05,8.77 24.52,8.74"
          />
        </svg>
      );

    case "us":
      return (
        <svg viewBox="0 0 39 26" className="block w-full h-full">
          <rect width="39" height="26" fill="#FFFFFF" />
          {US_RED_STRIPE_Y.map((y) => (
            <rect key={y} y={y} width="39" height="2" fill="#B22234" />
          ))}
          <rect width="16.5" height="14" fill="#3C3B6E" />
          {US_ODD_ROW_Y.flatMap((y) =>
            US_ODD_COL_X.map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#FFFFFF" />
            ))
          )}
          {US_EVEN_ROW_Y.flatMap((y) =>
            US_EVEN_COL_X.map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );

    case "gb":
      return (
        <svg viewBox="0 0 36 24" className="block w-full h-full overflow-hidden">
          <rect width="36" height="24" fill="#012169" />
          <line x1="0" y1="0" x2="36" y2="24" stroke="#FFFFFF" strokeWidth="4.8" />
          <line x1="36" y1="0" x2="0" y2="24" stroke="#FFFFFF" strokeWidth="4.8" />
          <line x1="0" y1="0" x2="36" y2="24" stroke="#C8102E" strokeWidth="1.9" />
          <line x1="36" y1="0" x2="0" y2="24" stroke="#C8102E" strokeWidth="1.9" />
          <rect x="14.5" y="0" width="7" height="24" fill="#FFFFFF" />
          <rect x="0" y="8.5" width="36" height="7" fill="#FFFFFF" />
          <rect x="15.8" y="0" width="4.4" height="24" fill="#C8102E" />
          <rect x="0" y="9.8" width="36" height="4.4" fill="#C8102E" />
        </svg>
      );

    case "jp":
      return (
        <svg viewBox="0 0 36 24" className="block w-full h-full">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="7.2" fill="#BC002D" />
        </svg>
      );

    case "ae":
      return (
        <svg viewBox="0 0 36 24" className="block w-full h-full">
          <rect y="0" width="36" height="8" fill="#00732F" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#000000" />
          <rect width="9" height="24" fill="#CE1126" />
        </svg>
      );

    case "de":
      return (
        <svg viewBox="0 0 36 24" className="block w-full h-full">
          <rect y="0" width="36" height="8" fill="#000000" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
  }
}

/** Crisp inline SVG country flag badge that renders consistently across all OS platforms. */
export function CountryFlag({
  code,
  size = "md",
  label,
  className = "",
}: {
  code: CountryCode;
  size?: keyof typeof SIZE_CLASSES;
  label?: string;
  className?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 overflow-hidden ring-1 ring-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.06)] ${SIZE_CLASSES[size]} ${className}`}
    >
      {renderFlagArtwork(code)}
    </span>
  );
}
