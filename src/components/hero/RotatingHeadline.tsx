"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ENDINGS = ["for any task.", "to read a book.", "to watch a film.", "to shop in Japan."];

export function RotatingHeadline() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % ENDINGS.length), 2500);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <h1 className="text-hero-wonder text-[#141416]">
      <span className="block">Find the right website</span>
      {/* Screen readers get one steady sentence. */}
      <span className="sr-only"> {ENDINGS[0]}</span>
      <span aria-hidden="true" className="block h-[1.3em] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            className="block whitespace-nowrap bg-gradient-to-r from-[#2563eb] to-[#7c3aed] bg-clip-text pb-[0.15em] text-transparent"
            initial={{ opacity: 0, y: "0.45em" }}
            animate={{ opacity: 1, y: "0em" }}
            exit={{ opacity: 0, y: "-0.45em" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {ENDINGS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </h1>
  );
}
