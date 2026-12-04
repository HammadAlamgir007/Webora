"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { playTransitionSound } from "@/lib/sound";

/**
 * A calm route transition. The wrapper is keyed by pathname so each new page
 * fades and lifts into place and plays a subtle transition chime.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      playTransitionSound();
    }
  }, [pathname]);

  return (
    <div key={pathname} className="page-enter flex-1 w-full">
      {children}
    </div>
  );
}
