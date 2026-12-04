import React, { useId } from "react";

/**
 * Siftly brand mark: four translucent overlapping petals (teal, warm orange,
 * cobalt blue, and emerald green) forming a crisp butterfly/clover emblem.
 * Keep src/app/icon.svg and opengraph-image.tsx in step with this drawing.
 */
export function WeboraMark({ className = "w-9 h-9" }: { className?: string }) {
  const uid = useId();
  const tealId = `${uid}-teal`;
  const blueId = `${uid}-blue`;
  const greenId = `${uid}-green`;
  const orangeId = `${uid}-orange`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={tealId} x1="0.15" y1="0.1" x2="0.85" y2="0.9">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="55%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id={blueId} x1="0.7" y1="0.15" x2="0.15" y2="0.9">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={greenId} x1="0.2" y1="0.1" x2="0.9" y2="0.9">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={orangeId} x1="0.85" y1="0.1" x2="0.15" y2="0.9">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {/* Bottom-left cobalt wing */}
      <path
        d="M33 27 C19 27, 9 37, 8 53 C23 52, 35 42, 36 28 Z"
        fill={`url(#${blueId})`}
        fillOpacity="0.94"
      />
      {/* Top-left teal lobe */}
      <path
        d="M34 38 C22 41, 10 34, 9 21 C8 11, 18 7, 27 11 C36 15, 39 27, 34 38 Z"
        fill={`url(#${tealId})`}
        fillOpacity="0.9"
      />
      {/* Bottom-right emerald lobe */}
      <path
        d="M29 26 C41 23, 53 30, 54 43 C55 53, 45 57, 36 53 C27 49, 24 37, 29 26 Z"
        fill={`url(#${greenId})`}
        fillOpacity="0.9"
      />
      {/* Top-right warm orange wing */}
      <path
        d="M30 36 C30 22, 40 10, 56 9 C55 24, 45 36, 31 37 Z"
        fill={`url(#${orangeId})`}
        fillOpacity="0.95"
      />
    </svg>
  );
}

export const SiftlyMark = WeboraMark;

const SIZES = {
  sm: { mark: "w-7 h-7", text: "text-[1.1875rem]", gap: "gap-2" },
  md: { mark: "w-9 h-9", text: "text-[1.375rem]", gap: "gap-2.5" },
  lg: { mark: "w-10 h-10", text: "text-[1.625rem]", gap: "gap-2.5" },
};

export function WeboraLogo({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: keyof typeof SIZES;
}) {
  const { mark, text, gap } = SIZES[size];

  return (
    <span className={`inline-flex items-center ${gap} ${className}`}>
      <WeboraMark className={`${mark} flex-shrink-0`} />
      <span className={`${text} font-bold leading-none tracking-[-0.03em] text-[#141416]`}>
        Siftly
      </span>
    </span>
  );
}

export const SiftlyLogo = WeboraLogo;
