"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bookmark,
  ChevronDown,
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
  unlockAudio,
  type ClickSoundVoice,
} from "@/lib/sound";

const NAV_LINKS = [
  {
    href: "/categories",
    label: "Categories",
    match: (p: string) =>
      p === "/categories" ||
      (p.startsWith("/categories/") &&
        !p.startsWith("/categories/ai-machine-intelligence")),
  },
  {
    href: "/dev",
    label: "Dev Toolkit",
    match: (p: string) => p.startsWith("/dev"),
  },
  {
    href: "/professions",
    label: "Professions",
    match: (p: string) => p.startsWith("/professions"),
  },
  {
    href: "/categories/ai-machine-intelligence",
    label: "AI Tools",
    match: (p: string) => p.startsWith("/categories/ai-machine-intelligence"),
  },
  {
    href: "/utilities",
    label: "Utilities",
    match: (p: string) => p.startsWith("/utilities"),
  },
];

const MORE_NAV_LINKS = [
  {
    href: "/do",
    label: "Activities",
    hint: "Browse by task & everyday workflows",
    match: (p: string) => p === "/do" || p.startsWith("/do/"),
  },
  {
    href: "/countries",
    label: "Countries",
    hint: "Regional stores, media & catalogs",
    match: (p: string) => p.startsWith("/countries"),
  },
  {
    href: "/collections",
    label: "Collections",
    hint: "Curated multi-tool editor stacks",
    match: (p: string) => p.startsWith("/collections"),
  },
  {
    href: "/compare",
    label: "Compare",
    hint: "Side-by-side feature matrix",
    match: (p: string) => p.startsWith("/compare"),
  },
  {
    href: "/directory",
    label: "A–Z Directory",
    hint: "Browse all curated & open sites",
    match: (p: string) => p.startsWith("/directory"),
  },
];

/** Multi-column footer directory structure. */
const FOOTER_COLUMNS = [
  {
    heading: "Discover",
    links: [
      { href: "/categories", label: "Categories" },
      { href: "/dev", label: "Dev Toolkit" },
      { href: "/professions", label: "Professions" },
      { href: "/categories/ai-machine-intelligence", label: "AI Tools" },
      { href: "/utilities", label: "Local Utilities" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { href: "/do", label: "Activities" },
      { href: "/countries", label: "Countries" },
      { href: "/collections", label: "Collections" },
      { href: "/compare", label: "Compare Tools" },
      { href: "/directory", label: "A–Z Directory" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/submit", label: "Submit a Website" },
      { href: "/saved", label: "Saved Bookmarks" },
      { href: "/about", label: "About Siftly" },
      { href: "/sources", label: "Data Sources" },
      { href: "/phases", label: "Roadmap" },
    ],
  },
];

const FOOTER_LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/sources", label: "Sources" },
  { href: "/phases", label: "Roadmap" },
];

export function WeboraShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const soundMuted = useSyncExternalStore(
    subscribeSoundState,
    isSoundMuted,
    () => false
  );
  const savedCount = useSavedSlugs().length;

  useEffect(() => {
    const VALID_VOICES = new Set<ClickSoundVoice>([
      "tap",
      "key",
      "pop",
      "remove",
      "copy",
      "launch",
      "success",
      "error",
    ]);

    const resolveVoice = (el: Element): ClickSoundVoice | "none" => {
      const explicit = el.getAttribute("data-sound");
      if (explicit === "none") return "none";
      if (explicit && VALID_VOICES.has(explicit as ClickSoundVoice)) {
        return explicit as ClickSoundVoice;
      }

      if (el.tagName === "A") {
        const targetAttr = el.getAttribute("target");
        const href = el.getAttribute("href") ?? "";
        if (targetAttr === "_blank" || /^https?:\/\//i.test(href)) {
          return "launch";
        }
      }

      const ariaPressed = el.getAttribute("aria-pressed");
      if (ariaPressed === "true") return "remove";
      if (ariaPressed === "false") return "pop";

      const ariaExpanded = el.getAttribute("aria-expanded");
      if (ariaExpanded === "true") return "remove";

      if (el.matches("input[type='checkbox'], input[type='radio']")) {
        return (el as HTMLInputElement).checked ? "remove" : "pop";
      }

      if (
        el.matches(
          "header nav a, input, select, label, [role='tab'], [role='option'], [role='menuitem'], [role='switch']"
        )
      ) {
        return "key";
      }
      return "tap";
    };

    const INTERACTIVE_SELECTOR =
      "a, button, summary, select, label, [role='button'], [role='tab'], [role='option'], [role='menuitem'], [role='switch'], input[type='submit'], input[type='button'], input[type='checkbox'], input[type='radio']";

    let touchGesture: { id: number; x: number; y: number; moved: boolean } | null = null;
    let lastSoundAt = 0;

    const triggerTargetSound = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el?.closest) return;
      const interactive = el.closest(INTERACTIVE_SELECTOR);
      if (!interactive) return;
      if (
        interactive.matches(":disabled") ||
        interactive.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }
      const voice = resolveVoice(interactive);
      if (voice === "none") return;
      lastSoundAt = performance.now();
      playClickSound(voice);
    };

    const onPointerDown = (e: PointerEvent) => {
      unlockAudio();
      if (e.pointerType === "mouse") {
        if (e.button !== 0) return;
        triggerTargetSound(e.target);
        return;
      }
      touchGesture = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        moved: false,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!touchGesture || e.pointerId !== touchGesture.id || touchGesture.moved) return;
      if (Math.hypot(e.clientX - touchGesture.x, e.clientY - touchGesture.y) > 12) {
        touchGesture.moved = true;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      unlockAudio();
      const validTap =
        touchGesture && e.pointerId === touchGesture.id && !touchGesture.moved;
      touchGesture = null;
      if (!validTap) return;
      triggerTargetSound(e.target);
    };

    const onPointerCancel = () => {
      touchGesture = null;
    };

    // iOS Safari relies on touchend/click user activation for first AudioContext unlock.
    const onTouchActivate = () => {
      unlockAudio();
    };

    const onClickFallback = (e: MouseEvent) => {
      unlockAudio();
      if (performance.now() - lastSoundAt < 350) return;
      triggerTargetSound(e.target);
    };

    const onKeyDownSound = (e: KeyboardEvent) => {
      unlockAudio();
      if (e.key !== "Enter" && e.key !== " ") return;
      const active = document.activeElement;
      if (!active || active.getAttribute("data-sound") === "none") return;
      if (
        active.matches(
          "a, button, summary, [role='button'], [role='tab'], [role='option'], [role='switch']"
        )
      ) {
        lastSoundAt = performance.now();
        playClickSound("key");
      }
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true });
    document.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
    document.addEventListener("pointerup", onPointerUp, { passive: true, capture: true });
    document.addEventListener("pointercancel", onPointerCancel, { passive: true, capture: true });
    document.addEventListener("touchstart", onTouchActivate, { passive: true, capture: true });
    document.addEventListener("touchend", onTouchActivate, { passive: true, capture: true });
    document.addEventListener("click", onClickFallback, { passive: true, capture: true });
    document.addEventListener("keydown", onKeyDownSound, { passive: true, capture: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("pointermove", onPointerMove, true);
      document.removeEventListener("pointerup", onPointerUp, true);
      document.removeEventListener("pointercancel", onPointerCancel, true);
      document.removeEventListener("touchstart", onTouchActivate, true);
      document.removeEventListener("touchend", onTouchActivate, true);
      document.removeEventListener("click", onClickFallback, true);
      document.removeEventListener("keydown", onKeyDownSound, true);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const nextOpen = !commandOpen;
        playToggleSound(nextOpen);
        setCommandOpen(nextOpen);
      } else if (e.key === "Escape") {
        if (commandOpen || mobileMenuOpen || moreOpen) {
          playToggleSound(false);
        }
        setCommandOpen(false);
        setMobileMenuOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, mobileMenuOpen, moreOpen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMobileMenuOpen(false);
      setCommandOpen(false);
      setMoreOpen(false);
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

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-white/92 backdrop-blur-xl border-b border-black/[0.08] shadow-[0_10px_30px_-16px_rgba(23,23,23,0.12)]"
            : "bg-[#FAFAF9]/82 backdrop-blur-md border-b border-black/[0.045]"
          }`}
      >
        <div className="h-16 sm:h-[74px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="group flex items-center rounded-xl focus-visible:outline-offset-4 shrink-0"
            aria-label="Siftly home"
          >
            <WeboraLogo size="lg" />
          </Link>

          <nav
            className="hidden md:flex items-center gap-0.5 rounded-2xl bg-black/[0.035] border border-black/[0.055] p-1"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-[14px] font-medium transition-all duration-200 ${active
                      ? "text-[#171717] bg-white shadow-[0_1px_3px_rgba(23,23,23,0.08)]"
                      : "text-[#52525b] hover:text-[#171717] hover:bg-white/65"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="relative">
              <button
                type="button"
                data-sound="key"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-xl text-[14px] font-medium transition-all duration-200 cursor-pointer ${MORE_NAV_LINKS.some((m) => m.match(pathname)) || moreOpen
                    ? "text-[#171717] bg-white shadow-[0_1px_3px_rgba(23,23,23,0.08)]"
                    : "text-[#52525b] hover:text-[#171717] hover:bg-white/65"
                  }`}
              >
                <span>Explore</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""
                    }`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setMoreOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="menu"
                    className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-white/95 backdrop-blur-xl border border-black/[0.08] shadow-[0_16px_44px_rgba(0,0,0,0.12)] p-1.5 z-50 animate-dropdown-in"
                  >
                    {MORE_NAV_LINKS.map((sub) => {
                      const subActive = sub.match(pathname);
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          role="menuitem"
                          onClick={() => setMoreOpen(false)}
                          className={`flex items-start justify-between gap-2 px-3 py-2 rounded-xl transition-colors ${subActive
                              ? "bg-[#F0FDFA] text-[#0F766E]"
                              : "hover:bg-[#F5F5F7] text-[#141416]"
                            }`}
                        >
                          <div className="min-w-0">
                            <span className="block text-[14.5px] font-semibold">
                              {sub.label}
                            </span>
                            <span className="block text-[12.5px] text-[#71717a] leading-snug">
                              {sub.hint}
                            </span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a] shrink-0 mt-0.5" aria-hidden="true" />
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              data-sound="key"
              onClick={() => setCommandOpen(true)}
              aria-label="Search websites and tools (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="apple-press hidden sm:inline-flex items-center gap-2 h-9.5 px-3 lg:px-3.5 rounded-xl border border-black/[0.09] bg-white text-[#52525b] hover:text-[#171717] hover:border-[#0D9488]/35 transition-colors cursor-pointer shadow-[0_1px_2px_rgba(23,23,23,0.04)]"
            >
              <Search className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
              <span className="hidden lg:inline text-[13.5px] font-medium">Search</span>
              <kbd className="hidden lg:inline px-1.5 py-0.5 rounded-md bg-black/[0.045] text-[11px] font-mono text-[#737373]">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/saved"
              aria-label={`Saved bookmarks (${savedCount})`}
              title="Saved bookmarks & history"
              className={`apple-press relative inline-flex items-center justify-center w-10 h-10 sm:w-9.5 sm:h-9.5 rounded-xl border transition-colors ${pathname === "/saved"
                  ? "border-[#0D9488]/35 bg-[#F0FDFA] text-[#0F766E]"
                  : "border-black/[0.09] bg-white text-[#52525b] hover:text-[#0F766E] hover:border-[#0D9488]/35"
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
              className={`apple-press inline-flex items-center justify-center w-10 h-10 sm:w-9.5 sm:h-9.5 rounded-xl border transition-colors cursor-pointer ${soundMuted
                  ? "border-black/[0.09] bg-white text-[#737373] hover:text-[#171717]"
                  : "border-[#0D9488]/25 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]"
                }`}
            >
              {soundMuted ? (
                <VolumeX key="muted" className="w-4 h-4 animate-scale-pop" aria-hidden="true" />
              ) : (
                <Volume2 key="active" className="w-4 h-4 animate-scale-pop" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/submit"
              className="ds-btn-primary hidden sm:inline-flex h-9.5 px-4 text-[13.5px] tracking-tight"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Submit</span>
            </Link>

            <button
              type="button"
              data-sound="none"
              onClick={() => {
                playToggleSound(!mobileMenuOpen);
                setMobileMenuOpen((v) => !v);
              }}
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
            className="md:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 glass-strong overflow-y-auto px-4 sm:px-5 py-5 flex flex-col gap-2.5 animate-dropdown-in"
          >
            <button
              type="button"
              data-sound="key"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className="apple-press flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-black/[0.07] text-left text-[15px] text-[#71717a]"
            >
              <Search className="w-4 h-4 text-[#0D9488]" /> Search websites &amp; tools…
            </button>
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ "--enter-delay": `${(idx + 1) * 35}ms` } as React.CSSProperties}
                className="animate-card-enter apple-press flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[15.5px] font-medium text-[#141416]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#71717a]" aria-hidden="true" />
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {[
                ...MORE_NAV_LINKS.map((m) => ({ href: m.href, label: m.label })),
                { href: "/saved", label: `Saved (${savedCount})` },
              ].map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="apple-press px-3.5 py-2.5 rounded-xl bg-white/80 border border-black/[0.06] text-[14.5px] font-medium text-[#42424a]"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <Link
              href="/submit"
              className="apple-press mt-1 flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[15px] font-semibold shadow-sm"
            >
              <Plus className="w-4 h-4" /> Submit a website
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative isolate w-full pt-16 sm:pt-[74px] flex-1 bg-[#FAFAF9]">
        <Backdrop
          name={backdropForPath(pathname)}
          className="inset-x-0 top-0 h-[640px] bg-top backdrop-fade"
        />
        <PageTransition>{children}</PageTransition>
      </main>

      <footer className="w-full bg-white border-t border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand summary & primary CTA */}
            <div className="md:col-span-5 space-y-4">
              <Link
                href="/"
                className="inline-flex items-center group"
                aria-label="Siftly home"
              >
                <WeboraLogo size="md" />
              </Link>
              <p className="text-[15px] leading-relaxed text-[#52525b] max-w-sm">
                Curated directory of useful websites, developer toolkits, AI
                tools, and private browser utilities — direct official links
                without paid rankings or ad-farm clutter.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="/submit"
                  className="ds-btn-primary px-4 py-2 text-[13.5px]"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Submit a website</span>
                </Link>
                <Link
                  href="/directory"
                  className="ds-btn-secondary px-4 py-2 text-[13.5px]"
                >
                  Browse A–Z index
                </Link>
              </div>
            </div>

            {/* 3 Standard Navigation Columns */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <h2 className="text-[12.5px] font-semibold uppercase tracking-wider text-[#71717a] mb-3.5">
                    {col.heading}
                  </h2>
                  <ul className="space-y-2.5">
                    {col.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-[14.5px] font-medium text-[#42424a] hover:text-[#0F766E] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13.5px] text-[#55555e]">
              © 2026 Siftly · The Internet, Curated.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#55555e]">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#141416] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                data-sound="none"
                onClick={() => toggleSoundMuted()}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#42424a] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                {soundMuted ? (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                )}
                <span>{soundMuted ? "Sounds: Muted" : "Sounds: On"}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Command palette */}
      {commandOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-md flex items-start justify-center pt-[6vh] sm:pt-[10vh] px-3 sm:px-4"
          onClick={() => {
            playToggleSound(false);
            setCommandOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Search Siftly"
        >
          <div
            className="w-full max-w-2xl glass-strong rounded-[22px] sm:rounded-[26px] shadow-[0_32px_80px_rgba(0,0,0,0.22)] overflow-hidden animate-dropdown-in"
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
                className="w-full bg-transparent text-[#141416] text-[16px] placeholder:text-[#a1a1aa] focus:outline-none"
              />
              <button
                type="button"
                data-sound="none"
                onClick={() => {
                  playToggleSound(false);
                  setCommandOpen(false);
                }}
                className="px-2.5 py-1 rounded-md bg-black/[0.05] text-[11.5px] font-mono text-[#71717a] hover:bg-black/[0.08] cursor-pointer"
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
                      data-sound="pop"
                      onClick={() => setCommandOpen(false)}
                      className="px-3 py-1.5 rounded-full bg-[#F0FDFA] text-[13px] font-semibold text-[#0F766E] hover:underline"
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
                      data-sound="pop"
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-2xl hover:bg-black/[0.04] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolLogo site={site} size="sm" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-[15px] text-[#141416] truncate">
                              {site.name}
                            </span>
                            <span className="text-[12px] text-[#a1a1aa] font-mono">
                              {site.domain}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#71717a] truncate">
                            {site.categoryName} · {site.pricingBadge}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13px] font-medium text-[#0D9488] opacity-70 group-hover:opacity-100 flex items-center gap-1 flex-shrink-0 ml-2">
                        Open <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  ))}
                  {results.length === 0 && (
                    <p className="px-3 py-5 text-[14.5px] text-[#71717a]">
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
