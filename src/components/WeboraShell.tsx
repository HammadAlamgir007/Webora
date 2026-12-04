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
  unlockAudio,
  type ClickSoundVoice,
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
    const resolveVoice = (el: Element): ClickSoundVoice | "none" => {
      const explicit = el.getAttribute("data-sound");
      if (explicit === "none" || explicit === "tap" || explicit === "key" || explicit === "pop") {
        return explicit;
      }
      if (
        el.matches(
          "input, select, label, [role='tab'], [role='option'], [role='switch']"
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
        <div className="h-16 sm:h-20 max-w-7xl mx-auto px-4 sm:px-5 md:px-8 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="group flex items-center rounded-2xl focus-visible:outline-offset-4 shrink-0"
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
              className={`apple-press relative inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full border transition-colors ${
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
              className={`apple-press inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full border transition-colors cursor-pointer ${
                soundMuted
                  ? "border-black/[0.08] bg-white text-[#71717a] hover:text-[#141416]"
                  : "border-[#0D9488]/25 bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1] animate-soft-glow"
              }`}
            >
              {soundMuted ? (
                <VolumeX key="muted" className="w-4 h-4 animate-scale-pop" aria-hidden="true" />
              ) : (
                <Volume2 key="active" className="w-4 h-4 animate-scale-pop" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              data-sound="none"
              onClick={() => toggleSoundMuted()}
              aria-pressed={soundMuted}
              className="apple-press flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                {soundMuted ? (
                  <VolumeX className="w-4 h-4 text-[#71717a]" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                )}
                <span>UI Sounds (iPhone tap)</span>
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  soundMuted
                    ? "bg-[#f2f2f4] text-[#71717a]"
                    : "bg-[#F0FDFA] text-[#0F766E]"
                }`}
              >
                {soundMuted ? "Muted" : "On"}
              </span>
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
            className="md:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 glass-strong overflow-y-auto px-4 sm:px-5 py-5 flex flex-col gap-2.5 animate-dropdown-in"
          >
            <button
              type="button"
              data-sound="key"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className="apple-press flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-black/[0.07] text-left text-[14px] text-[#71717a]"
            >
              <Search className="w-4 h-4 text-[#0D9488]" /> Search websites &amp; tools…
            </button>
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ "--enter-delay": `${(idx + 1) * 35}ms` } as React.CSSProperties}
                className="animate-card-enter apple-press flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" aria-hidden="true" />
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {[
                { href: "/categories", label: "Categories" },
                { href: "/directory", label: "A–Z Directory" },
                { href: "/compare", label: "Compare" },
                { href: "/saved", label: `Saved (${savedCount})` },
              ].map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="apple-press px-3.5 py-2.5 rounded-xl bg-white/80 border border-black/[0.06] text-[13px] font-medium text-[#42424a]"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            <button
              type="button"
              data-sound="none"
              onClick={() => toggleSoundMuted()}
              aria-pressed={soundMuted}
              className="apple-press flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                {soundMuted ? (
                  <VolumeX className="w-4 h-4 text-[#71717a]" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                )}
                <span>UI Sounds (iPhone tap)</span>
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                  soundMuted
                    ? "bg-[#f2f2f4] text-[#71717a]"
                    : "bg-[#F0FDFA] text-[#0F766E]"
                }`}
              >
                {soundMuted ? "Muted" : "On"}
              </span>
            </button>
            <Link
              href="/submit"
              className="apple-press mt-1 flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-[14px] font-semibold shadow-sm"
            >
              <Plus className="w-4 h-4" /> Submit a website
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content" className="relative isolate w-full pt-16 sm:pt-20 flex-1 bg-white">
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
          className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-md flex items-start justify-center pt-[6vh] sm:pt-[10vh] px-3 sm:px-4"
          onClick={() => setCommandOpen(false)}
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
