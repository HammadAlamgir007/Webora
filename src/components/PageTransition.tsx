"use client";

import React from "react";
import { usePathname } from "next/navigation";

/**
 * A calm route transition. The wrapper is keyed by pathname so each new page
 * fades and lifts into place without delaying interaction.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter flex-1 w-full">
      {children}
    </div>
  );
}
