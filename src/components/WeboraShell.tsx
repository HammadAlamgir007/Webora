"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Command,
  FolderOpen,
  Layers,
  Menu,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { WeboraLogo } from "./WeboraLogo";
import { PageTransition } from "./PageTransition";
import { ToolLogo } from "./ToolLogo";
import { CATEGORIES, CURATED_STACKS, searchWebsites } from "@/data/webora-data";

const NAV_LINKS = [
  { href: "/", label: "Explore", match: (p: string) => p === "/" },
  {
    href: "/categories",
    label: "Categories",
    match: (p: string) => p.startsWith("/categories"),
  },
  {
    href: "/collections",
    label: "Collections",
    match: (p: string) => p.startsWith("/collections"),
  },
  {
    href: "/compare",
    label: "Compare",
    match: (p: string) => p.startsWith("/compare"),
  },
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
];

const MOBILE_EXTRA = [
  { href: "/directory", label: "A–Z Directory" },
  { href: "/utilities", label: "Quick Utilities" },
  { href: "/phases", label: "Phase Roadmap" },
  { href: "/submit", label: "Submit a Website" },
];

export function WeboraShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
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

  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES.slice(0, 3);
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q)
    ).slice(0, 3);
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
            aria-label="Webora home"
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
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-1 h-1 rounded-full bg-[#0071E3]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="apple-press group flex items-center gap-2 h-9 pl-3 pr-2.5 rounded-full bg-white/70 hover:bg-white border border-black/[0.07] text-[#141416] shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer"
              aria-label="Search Webora"
            >
              <Search className="w-4 h-4 text-[#71717a] group-hover:text-[#0071E3] transition-colors" strokeWidth={1.9} />
              <span className="hidden sm:inline text-[12px] font-medium text-[#55555e]">
                Search
              </span>
              <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-black/[0.045] text-[10px] font-mono text-[#71717a]">
                <Command className="w-2.5 h-2.5" />K
              </span>
            </button>

            <Link
              href="/submit"
              className="apple-press hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#141416] text-white text-[12px] font-semibold tracking-tight hover:bg-black shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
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
          <div className="md:hidden fixed inset-x-0 top-20 bottom-0 z-50 glass-strong border-t border-black/[0.06] overflow-y-auto animate-apple-fade-up">
            <div className="px-5 py-6 flex flex-col gap-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCommandOpen(true);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl bg-white border border-black/[0.07] text-left"
              >
                <Search className="w-4 h-4 text-[#0071E3]" />
                <span className="text-[14px] text-[#71717a]">Search the index</span>
                <span className="ml-auto font-mono text-[10px] text-[#a1a1aa]">⌘K</span>
              </button>

              <div>
                <p className="text-label-caps text-[#a1a1aa] mb-2 px-1">Browse</p>
                <div className="grid grid-cols-2 gap-2">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-4 py-3 rounded-2xl text-[14px] font-medium ${
                        item.match(pathname)
                          ? "bg-[#141416] text-white"
                          : "bg-white border border-black/[0.06] text-[#141416]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  {MOBILE_EXTRA.slice(0, 2).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-label-caps text-[#a1a1aa] mb-2 px-1">Top categories</p>
                <div className="flex flex-col divide-y divide-black/[0.05] rounded-2xl bg-white border border-black/[0.06] overflow-hidden">
                  {CATEGORIES.slice(0, 5).map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="flex items-center justify-between px-4 py-3 text-[14px] text-[#141416]"
                    >
                      <span>{cat.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#a1a1aa]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {MOBILE_EXTRA.slice(2).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white border border-black/[0.06] text-[14px] font-medium text-[#141416]"
                  >
                    {item.label}
                    <ArrowUpRight className="w-4 h-4 text-[#a1a1aa]" />
                  </Link>
                ))}
              </div>

              <Link
                href="/submit"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#141416] text-white text-[14px] font-semibold"
              >
                <Plus className="w-4 h-4" /> Submit a website
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="w-full pt-20 flex-1 bg-white">
        <PageTransition>{children}</PageTransition>
      </main>

      <footer className="w-full bg-white border-t border-black/[0.07] pt-14 pb-8 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12 border-b border-black/[0.06]">
            <div className="col-span-2 md:col-span-4 pr-0 md:pr-10">
              <Link href="/" className="inline-flex items-center group mb-4" aria-label="Webora home">
                <WeboraLogo size="md" />
              </Link>
              <p className="text-body-sm text-[#55555e] max-w-xs leading-relaxed mb-5">
                A quiet, hand-checked index of the useful internet. No paid
                placement. No noise.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f6f6f7] border border-black/[0.04] text-[11px] font-medium text-[#55555e]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                All systems operational
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-label-caps text-[#a1a1aa] mb-3">Discover</h3>
              <ul className="space-y-2.5 text-[13px] text-[#55555e]">
                {[
                  { href: "/", label: "Explore" },
                  { href: "/categories", label: "Categories" },
                  { href: "/directory", label: "A–Z Directory" },
                  { href: "/search", label: "Search" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-[#141416] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-label-caps text-[#a1a1aa] mb-3">Workbench</h3>
              <ul className="space-y-2.5 text-[13px] text-[#55555e]">
                {[
                  { href: "/collections", label: "Curated stacks" },
                  { href: "/compare", label: "Compare tools" },
                  { href: "/utilities", label: "Quick utilities" },
                  { href: "/phases", label: "Phase roadmap" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-[#141416] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-label-caps text-[#a1a1aa] mb-3">About</h3>
              <ul className="space-y-2.5 text-[13px] text-[#55555e]">
                {[
                  { href: "/about", label: "Our standards" },
                  { href: "/submit", label: "Submit a site" },
                  { href: "/about", label: "Editorial team" },
                  { href: "/about", label: "Privacy" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-[#141416] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-label-caps text-[#a1a1aa] mb-3">Follow</h3>
              <ul className="space-y-2.5 text-[13px] text-[#55555e]">
                {[
                  { href: "/about", label: "Editorial notes" },
                  { href: "/phases", label: "What&rsquo;s next" },
                  { href: "/collections", label: "Weekly stack" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-[#141416] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#a1a1aa]">
            <p>© 2026 Webora. Curated with care.</p>
            <p className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#0071E3]" />
              Independent, reader-supported, and ad-free.
            </p>
          </div>
        </div>
      </footer>

      {/* Command palette */}
      {commandOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/25 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          onClick={() => setCommandOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search Webora"
        >
          <div
            className="w-full max-w-2xl glass-strong rounded-[26px] shadow-[0_32px_80px_rgba(0,0,0,0.22)] overflow-hidden animate-apple-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <form
              onSubmit={handleSubmitSearch}
              className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.06]"
            >
              <Search className="w-5 h-5 text-[#0071E3] flex-shrink-0" />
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
                      <span className="text-[11px] font-medium text-[#0071E3] opacity-70 group-hover:opacity-100 flex items-center gap-1 flex-shrink-0 ml-2">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 mt-2 border-t border-black/[0.06]">
                <div>
                  <p className="px-3 py-1.5 text-label-caps text-[#a1a1aa] flex items-center gap-1.5">
                    <FolderOpen className="w-3 h-3" /> Categories
                  </p>
                  {matchingCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-black/[0.04] text-[12px] text-[#141416]"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-[#a1a1aa]">
                        {cat.toolCount} tools
                      </span>
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="px-3 py-1.5 text-label-caps text-[#a1a1aa] flex items-center gap-1.5">
                    <Layers className="w-3 h-3" /> Stacks
                  </p>
                  {CURATED_STACKS.slice(0, 3).map((stack) => (
                    <Link
                      key={stack.slug}
                      href="/collections"
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-black/[0.04] text-[12px] text-[#141416]"
                    >
                      <span className="truncate pr-2">{stack.title}</span>
                      <span className="text-[10px] text-[#a1a1aa] flex-shrink-0">
                        {stack.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-white/60 border-t border-black/[0.06] flex items-center justify-between text-[11px] text-[#71717a]">
              <span>Press Enter for the full search page</span>
              <button
                type="button"
                onClick={handleSubmitSearch}
                className="text-[#0071E3] font-medium hover:underline"
              >
                Open search →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
