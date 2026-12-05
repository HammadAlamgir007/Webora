"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { playTransitionSound } from "@/lib/sound";

const PLACEHOLDERS = [
  "find keywords for my website",
  "compress a PDF",
  "medical calculator or research papers",
  "record music or remove background noise",
  "add subtitles to a video",
  "download Android APKs",
];

const CHIPS = [
  "Find keywords",
  "Check backlinks",
  "Medical papers",
  "Record music online",
  "Add subtitles",
  "Compress a PDF",
  "Download APK apps",
  "Free OTT & movies",
];

const searchHref = (query: string) => `/search?q=${encodeURIComponent(query)}`;

interface Suggestion {
  name: string;
  domain: string;
  url: string;
  internal?: boolean;
  meta?: string;
}

export function HeroSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [example, setExample] = useState(0);

  // The placeholder swaps without a transition, and stays put for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setExample((i) => (i + 1) % PLACEHOLDERS.length), 2500);
    return () => clearInterval(timer);
  }, []);

  // Pressing "/" focuses the search input when not already typing in a field.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const [found, setFound] = useState<Suggestion[]>([]);
  const suggestions = query.trim() ? found : [];

  // Ask the server once typing pauses, and drop answers that arrive late.
  useEffect(() => {
    const text = query.trim();
    if (!text) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/suggest?q=${encodeURIComponent(text)}`, {
          signal: controller.signal,
        });
        if (response.ok) setFound((await response.json()).suggestions);
      } catch {
        // Suggestions are optional; pressing Enter still searches.
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    playTransitionSound();
    router.push(query.trim() ? searchHref(query.trim()) : "/search");
  };

  return (
    <div className="w-full text-[15px]">
      <div
        className="relative mx-auto w-full max-w-2xl text-left"
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-2 sm:gap-2.5 rounded-2xl border border-black/[0.12] bg-white p-1.5 pl-3 sm:p-2 sm:pl-4 shadow-[0_2px_10px_rgba(20,20,22,0.04)] transition-all duration-200 focus-within:border-[#064E3B]/45 focus-within:shadow-[0_0_0_3px_rgba(6,78,59,0.12),0_16px_40px_-18px_rgba(6,78,59,0.28)]"
        >
          <Search className="h-4 w-4 flex-shrink-0 text-[#55555e]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={PLACEHOLDERS[example]}
            aria-label="Say what you want to do"
            className="w-full min-w-0 bg-transparent py-2 text-[14px] sm:text-[15px] text-[#141416] placeholder:text-[#71717a] focus:outline-none"
          />
          <kbd
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-black/[0.1] bg-[#f8f7f4] px-2.5 py-1 text-[12px] font-mono text-[#71717a] select-none"
          >
            /
          </kbd>
          <button
            type="submit"
            className="apple-press flex-shrink-0 cursor-pointer rounded-xl bg-[#064E3B] px-4 py-2 sm:px-5 sm:py-2.5 text-[13px] sm:text-[14px] font-semibold text-white hover:bg-[#065F46] transition-colors"
          >
            Search
          </button>
        </form>

        {open && suggestions.length > 0 && (
          <div className="animate-dropdown-in absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-black/10 bg-white p-2 shadow-[0_24px_56px_-16px_rgba(20,20,22,0.2)]">
            <ul className="max-h-[52vh] sm:max-h-72 overflow-y-auto">
              {suggestions.map((place) => (
                <li key={`${place.url}-${place.domain}`}>
                  {place.internal ? (
                    <Link
                      href={place.url}
                      data-sound="pop"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 hover:bg-black/[0.04]"
                    >
                      <span className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-medium text-[#141416] truncate">{place.name}</span>
                        <span className="truncate text-[13px] text-[#71717a]">{place.domain}</span>
                      </span>
                      {place.meta && (
                        <span className="hidden sm:inline-block shrink-0 text-[11px] text-[#0F766E] font-medium">
                          {place.meta}
                        </span>
                      )}
                    </Link>
                  ) : (
                    <a
                      href={place.url}
                      data-sound="pop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 hover:bg-black/[0.04]"
                    >
                      <span className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-medium text-[#141416] truncate">{place.name}</span>
                        <span className="truncate text-[13px] text-[#71717a]">{place.domain}</span>
                      </span>
                      {place.meta && (
                        <span className="hidden sm:inline-block shrink-0 text-[11px] text-[#71717a]">
                          {place.meta}
                        </span>
                      )}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {query.trim() && (
              <div className="mt-1 pt-1 border-t border-black/[0.06]">
                <Link
                  href={searchHref(query.trim())}
                  data-sound="key"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2 text-[13px] font-medium text-[#064E3B] hover:bg-[#F0FDFA]"
                >
                  <span>Search all results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 sm:mt-5 mx-auto max-w-2xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] mr-1">
          Try:
        </span>
        {CHIPS.map((chip, idx) => (
          <Link
            key={chip}
            href={searchHref(chip)}
            data-sound="key"
            style={{ "--enter-delay": `${idx * 25}ms` } as React.CSSProperties}
            className="animate-card-enter apple-press rounded-lg border border-black/[0.1] bg-white px-3 py-1 sm:px-3.5 sm:py-1.5 text-[12px] sm:text-[13px] font-medium text-[#141416] hover:border-[#064E3B]/40 hover:text-[#064E3B] hover:-translate-y-0.5 transition-all"
          >
            {chip}
          </Link>
        ))}
      </div>
    </div>
  );
}
