import React from "react";

/**
 * Webora W-mark.
 *
 * Adapted from the supplied 512×512 vector: the sculpted "W" silhouette is
 * preserved, while the palette is tuned to the Webora design system — a cobalt
 * signature that resolves into a quiet violet at the tail.
 */
export function WeboraLogo({
  className = "w-7 h-7",
  tone = "gradient",
}: {
  className?: string;
  tone?: "gradient" | "mono";
}) {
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
          x1="256"
          y1="132"
          x2="256"
          y2="405"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0071E3" />
          <stop offset="0.48" stopColor="#3D6BFF" />
          <stop offset="1" stopColor="#7B35FF" />
        </linearGradient>
      </defs>
      <path
        d="M 135 142 C 162 142, 173 165, 173 200 L 173 255 C 198 215, 232 132, 275 132 C 305 132, 314 162, 314 195 L 314 232 C 342 195, 385 140, 410 140 C 430 140, 434 165, 415 192 C 385 235, 345 315, 318 352 C 295 382, 265 375, 256 340 L 248 265 C 225 312, 195 378, 165 405 C 132 432, 92 395, 92 275 C 92 175, 108 142, 135 142 Z"
        fill={tone === "mono" ? "currentColor" : "url(#webora-w-gradient)"}
      />
    </svg>
  );
}
