"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const PLACEHOLDERS = ["compress a PDF", "learn a language", "take notes"];
const CHIPS = ["Read free books", "Compress a PDF", "Watch live football"];

const searchHref = (query: string) => `/search?q=${encodeURIComponent(query)}`;

interface Suggestion {
  name: string;
  domain: string;
  url: string;
}

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [example, setExample] = useState(0);

  // The placeholder swaps without a transition, and stays put for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setExample((i) => (i + 1) % PLACEHOLDERS.length), 2500);
    return () => clearInterval(timer);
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
    router.push(query.trim() ? searchHref(query.trim()) : "/search");
  };

  return (
    <div className="w-full text-[16px]">
      <div
        className="relative mx-auto w-full max-w-2xl text-left"
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <form
          onSubmit={handleSearch}
          className="flex items-center gap-3 rounded-full border border-black/10 bg-white p-2 pl-6 shadow-sm transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgba(99,102,241,0.22),0_24px_60px_-20px_rgba(99,102,241,0.6)]"
        >
          <Search className="h-5 w-5 flex-shrink-0 text-[#71717a]" aria-hidden="true" />
          <input
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={PLACEHOLDERS[example]}
            aria-label="Say what you want to do"
            className="w-full min-w-0 bg-transparent py-3 text-[#141416] placeholder:text-[#71717a] focus:outline-none"
          />
          <button
            type="submit"
            className="flex-shrink-0 cursor-pointer rounded-full bg-[#141416] px-6 py-3 font-semibold text-white hover:bg-black"
          >
            Search
          </button>
        </form>

        {open && suggestions.length > 0 && (
          <ul className="absolute left-0 right-0 top-full z-30 mt-3 rounded-2xl border border-black/10 bg-white p-2 shadow-[0_24px_56px_-16px_rgba(20,20,22,0.22)]">
            {suggestions.map((place) => (
              <li key={place.url}>
                <a
                  href={place.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-baseline gap-3 rounded-xl px-4 py-2.5 hover:bg-black/[0.04]"
                >
                  <span className="font-medium text-[#141416]">{place.name}</span>
                  <span className="truncate text-[#71717a]">{place.domain}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {CHIPS.map((chip) => (
          <li key={chip}>
            <Link
              href={searchHref(chip)}
              className="block rounded-full border border-black/10 bg-white px-5 py-2.5 text-[#42424a] transition-transform duration-200 hover:-translate-y-1 hover:text-[#141416]"
            >
              {chip}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
