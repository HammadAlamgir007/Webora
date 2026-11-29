import React from "react";
import { BACKDROPS, type BackdropName } from "@/data/backdrops";

interface BackdropProps {
  name: BackdropName;
  /** Placement classes. Defaults to filling the whole parent. */
  className?: string;
}

/**
 * A decorative background image that sits behind its parent's content.
 * The parent needs `relative isolate`.
 */
export function Backdrop({ name, className = "inset-0 bg-center" }: BackdropProps) {
  return (
    <div
      aria-hidden="true"
      data-backdrop={name}
      className={`pointer-events-none absolute -z-10 bg-cover bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${BACKDROPS[name]})` }}
    />
  );
}
