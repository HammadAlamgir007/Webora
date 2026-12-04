"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ENDINGS = [
  "for any task.",
  "to read a book.",
  "to watch a film.",
  "to shop in Japan.",
];

export function RotatingHeadline() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % ENDINGS.length), 2500);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <h1 className="text-hero-wonder text-[#141416] max-w-4xl mx-auto">
      <span className="block">Find the right</span>
      {/* Screen readers get one steady sentence. */}
      <span className="sr-only">website {ENDINGS[0]}</span>
      <span
        aria-hidden="true"
        className="flex flex-wrap items-baseline justify-center gap-x-[0.26em]"
      >
        <span>website</span>
        <span className="inline-block h-[1.22em] overflow-hidden align-bottom">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              className="inline-block whitespace-nowrap text-[#064E3B]"
              initial={{ opacity: 0, y: "0.4em" }}
              animate={{ opacity: 1, y: "0em" }}
              exit={{ opacity: 0, y: "-0.4em" }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              {ENDINGS[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </h1>
  );
}
