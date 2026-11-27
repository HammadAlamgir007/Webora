import React from "react";

/**
 * Webora brand mark.
 *
 * The sculpted "W" is kept from the supplied vector and paired with a
 * high-contrast editorial wordmark. The mark reads clearly at 16px (favicon)
 * and at 40px in the navigation.
 */
export function WeboraMark({
  className = "w-9 h-9",
  tone = "gradient",
}: {
  className?: string;
  tone?: "gradient" | "mono" | "inverse";
}) {
  const fill =
    tone === "mono"
      ? "currentColor"
      : tone === "inverse"
        ? "#FFFFFF"
        : "url(#webora-w-gradient)";

  return (
    <svg
      className={className}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="webora-w-gradient"
          x1="120"
          y1="150"
          x2="410"
          y2="380"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0A84FF" />
          <stop offset="0.52" stopColor="#0071E3" />
          <stop offset="1" stopColor="#5E5CE6" />
        </linearGradient>
      </defs>
      <path
        d="M 135 142 C 162 142, 173 165, 173 200 L 173 255 C 198 215, 232 132, 275 132 C 305 132, 314 162, 314 195 L 314 232 C 342 195, 385 140, 410 140 C 430 140, 434 165, 415 192 C 385 235, 345 315, 318 352 C 295 382, 265 375, 256 340 L 248 265 C 225 312, 195 378, 165 405 C 132 432, 92 395, 92 275 C 92 175, 108 142, 135 142 Z"
        fill={fill}
      />
    </svg>
  );
}

export function WeboraLogo({
  className = "",
  size = "md",
  showWordmark = true,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}) {
  const markSize =
    size === "lg" ? "w-10 h-10" : size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const textSize =
    size === "lg"
      ? "text-[2.1rem]"
      : size === "sm"
        ? "text-[1.35rem]"
        : "text-[1.7rem]";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <WeboraMark
        className={`${markSize} flex-shrink-0 transition-transform duration-500 group-hover:scale-[1.06] group-hover:-rotate-3`}
      />
      {showWordmark && (
        <span
          className={`font-display ${textSize} leading-none tracking-[-0.035em] text-[#141416]`}
        >
          Webora
        </span>
      )}
    </span>
  );
}
