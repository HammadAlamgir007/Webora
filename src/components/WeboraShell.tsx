"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bookmark,
  Menu,
  Plus,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { WeboraLogo } from "./WeboraLogo";
import { PageTransition } from "./PageTransition";
import { ToolLogo } from "./ToolLogo";
import { Backdrop } from "./Backdrop";
import { backdropForPath } from "@/data/backdrops";
import { getActivity } from "@/data/activities";
import { parseIntent } from "@/lib/intent";
import { searchWebsites } from "@/data/webora-data";
import { useSavedSlugs } from "@/lib/engagement";
import {
  isSoundMuted,
  playClickSound,
  playToggleSound,
  subscribeSoundState,
  toggleSoundMuted,
} from "@/lib/sound";

const NAV_LINKS = [
  {
    href: "/categories/ai-machine-intelligence",
    label: "AI Tools",
    match: (p: string) => p.startsWith("/categories/ai-machine-intelligence"),
  },
  {
    href: "/do",
    label: "Activities",
    match: (p: string) => p === "/do" || p.startsWith("/do/"),
  },
  {
    href: "/countries",
    label: "Countries",
    match: (p: string) => p.startsWith("/countries"),
  },
  {
    href: "/collections",
    label: "Collections",
    match: (p: string) => p.startsWith("/collections"),
  },
];

/** Pages reached from the footer only, so nothing in the header repeats here. */
const FOOTER_LINKS = [
  { href: "/categories", label: "Categories" },
  { href: "/directory", label: "A–Z Directory" },
  { href: "/compare", label: "Compare" },
  { href: "/utilities", label: "Quick utilities" },
  { href: "/about", label: "About" },
  { href: "/sources", label: "Data sources" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function WeboraShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const soundMuted = useSyncExternalStore(
    subscribeSoundState,
    isSoundMuted,
    () => false
  );
  const savedCount = useSavedSlugs().length;

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, summary, select, [role='button'], [role='tab'], input[type='submit'], input[type='button']"
      );
      if (!interactive) return;
      if (interactive.getAttribute("data-sound") === "none") return;
      playClickSound();
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          playToggleSound(!prev);
          return !prev;
        });
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMobileMenuOpen(false);
      setCommandOpen(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || commandOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, commandOpen]);

  const results = useMemo(() => {
    if (!query.trim()) return searchWebsites("").slice(0, 6);
    return searchWebsites(query).slice(0, 7);
  }, [query]);

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim()
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search";
    setCommandOpen(false);
    router.push(target);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#141416] focus:text-white focus:text-sm"
      >
        Skip to content
      </a>

      <header className="fixed top-0 inset-x-0 z-50 glass-strong border-b border-black/[0.06]">
        <div className="h-20 max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center rounded-2xl focus-visible:outline-offset-4"
            aria-label="Siftly home"
          >
            <WeboraLogo size="lg" />
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors duration-300 ${
                    active
                      ? "text-[#141416] bg-black/[0.045]"
                      : "text-[#55555e] hover:text-[#141416] hover:bg-black/[0.035]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1 h-1 rounded-full bg-[#0D9488]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/saved"
              aria-label={`Saved bookmarks (${savedCount})`}
              title="Saved bookmarks & history"
              className={`apple-press relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
                pathname === "/saved"
                  ? "border-[#0D9488]/35 bg-[#F0FDFA] text-[#0F766E]"
                  : "border-black/[0.08] bg-white text-[#42424a] hover:text-[#0F766E] hover:border-[#0D9488]/30"
              }`}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#0F766E] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {savedCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              data-sound="none"
              onClick={() => toggleSoundMuted()}
              aria-label={soundMuted ? "Unmute UI sounds" : "Mute UI sounds"}
              aria-pressed={soundMuted}
              title={soundMuted ? "Sounds muted — click to unmute" : "Sounds on — click to mute"}
              className={`apple-press inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                soundMuted
                  ? "border-black/[0.08] bg-white text-[#71717a] hover:text-[#141416]"
                  : "border-[#0D9488]/25 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]"
              }`}
            >
              {soundMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/submit"
              className="apple-press hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[12px] font-semibold tracking-tight hover:from-[#115E59] hover:to-[#0F766E] shadow-[0_2px_10px_rgba(13,148,136,0.22)]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Submit</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2.5 rounded-full hover:bg-black/5 text-[#141416] transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden fixed inset-x-0 top-20 bottom-0 z-50 glass-strong overflow-y-auto px-5 py-6 flex flex-col gap-2 animate-apple-fade-up"
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-black/[0.07] text-left text-[14px] text-[#71717a]"
            >
              <Search className="w-4 h-4 text-[#0D9488]" /> Search
            </button>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/submit"
              className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[14px] font-semibold"
            >
              <Plus className="w-4 h-4" /> Submit a website
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative isolate w-full pt-20 flex-1 bg-white">
        <Backdrop
          name={backdropForPath(pathname)}
          className="inset-x-0 top-0 h-[640px] bg-top backdrop-fade"
        />
        <PageTransition>{children}</PageTransition>
      </main>

      <footer className="w-full bg-white border-t border-black/[0.07] py-10 px-5 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <Link href="/" className="inline-flex items-center group" aria-label="Siftly home">
            <WeboraLogo size="md" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#55555e]">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#141416]">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-[12px] text-[#71717a]">© 2026 Siftly</p>
        </div>
      </footer>

      {/* Command palette */}
      {commandOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          onClick={() => setCommandOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Siftly"
        >
          <div
            className="w-full max-w-2xl glass-strong rounded-[26px] shadow-[0_32px_80px_rgba(0,0,0,0.22)] overflow-hidden animate-apple-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSubmitSearch}
              className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.06]"
            >
              <Search className="w-5 h-5 text-[#0D9488] flex-shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by task, name, or category…"
                className="w-full bg-transparent text-[#141416] text-[15px] placeholder:text-[#a1a1aa] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="px-2 py-1 rounded-md bg-black/[0.05] text-[10px] font-mono text-[#71717a] hover:bg-black/[0.08]"
              >
                ESC
              </button>
            </form>

            <div className="max-h-[62vh] overflow-y-auto p-2.5">
              {parseIntent(query).activities.length > 0 && (
                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {parseIntent(query).activities.map((slug) => (
                    <Link
                      key={slug}
                      href={`/do/${slug}`}
                      onClick={() => setCommandOpen(false)}
                      className="px-3 py-1.5 rounded-full bg-[#F0FDFA] text-[12px] font-semibold text-[#0F766E] hover:underline"
                    >
                      {getActivity(slug)?.title} websites →
                    </Link>
                  ))}
                </div>
              )}
              <div>
                <p className="px-3 py-1.5 text-label-caps text-[#a1a1aa]">
                  {query.trim() ? "Matching websites" : "Suggested launches"}
                </p>
                <div className="space-y-0.5">
                  {results.map((site) => (
                    <Link
                      key={site.slug}
                      href={`/website/${site.slug}`}
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-2xl hover:bg-black/[0.04] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolLogo site={site} size="sm" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[13px] text-[#141416] truncate">
                              {site.name}
                            </span>
                            <span className="text-[10px] text-[#a1a1aa] font-mono">
                              {site.domain}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#71717a] truncate">
                            {site.categoryName} · {site.pricingBadge}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-[#0D9488] opacity-70 group-hover:opacity-100 flex items-center gap-1 flex-shrink-0 ml-2">
                        Open <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </Link>
                  ))}
                  {results.length === 0 && (
                    <p className="px-3 py-5 text-[13px] text-[#71717a]">
                      No exact matches. Press Enter to search the full index.
                    </p>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
