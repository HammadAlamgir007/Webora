import React, { useId } from "react";

/**
 * Webora brand mark: a "W" drawn as one path, closed by a full stop like the
 * homepage headline. The blue-to-violet tile matches the headline's colour.
 * Keep src/app/icon.svg and opengraph-image.tsx in step with this drawing.
 */
export function WeboraMark({ className = "w-9 h-9" }: { className?: string }) {
  // Every copy of the logo on a page needs its own gradient id.
  const gradient = useId();

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="19" fill={`url(#${gradient})`} />
      <path
        d="M11 22 19 42 26.5 27 34 42 42 22"
        fill="none"
        stroke="#fff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="41.5" r="4.75" fill="#fff" />
    </svg>
  );
}

const SIZES = {
  sm: { mark: "w-7 h-7", text: "text-[1.125rem]", gap: "gap-2" },
  md: { mark: "w-8 h-8", text: "text-[1.3125rem]", gap: "gap-2.5" },
  lg: { mark: "w-9 h-9", text: "text-[1.5rem]", gap: "gap-2.5" },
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
      <span className={`${text} font-semibold leading-none tracking-[-0.045em] text-[#141416]`}>
        Webora
      </span>
    </span>
  );
}
