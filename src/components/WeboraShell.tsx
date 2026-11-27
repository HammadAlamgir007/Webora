"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Plus,
  ArrowUpRight,
  X,
  Menu,
  Layers,
  FolderOpen,
} from "lucide-react";
import { WeboraLogo } from "./WeboraLogo";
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
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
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
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-black/[0.06] transition-all duration-300">
        <div className="h-16 max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center gap-2.5 group">
              <WeboraLogo className="w-7 h-7 transition-transform duration-300 group-hover:scale-105" />
              <span className="text-headline-sm tracking-tight text-[#1D1D1F] font-semibold">
                Webora
              </span>
            </Link>
            <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded-full bg-[#d7e2ff]/60 text-[#0059b5] text-[10px] font-semibold tracking-wide uppercase">
              Phase 1
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-body-md transition-colors relative py-1 ${
                    active
                      ? "text-[#1D1D1F] font-semibold"
                      : "text-[#414753] hover:text-[#1D1D1F]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0071E3] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="apple-press flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1D1D1F] transition-all border border-black/[0.04] cursor-pointer"
            >
              <Search className="w-4 h-4 text-neutral-600" strokeWidth={1.8} />
              <span className="font-mono text-[11px] font-medium hidden sm:inline-block pr-1 text-neutral-500">
                Search ⌘K
              </span>
            </button>

            <Link
              href="/submit"
              className="apple-press hidden sm:inline-flex items-center gap-1.5 justify-center px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white text-label-md tracking-tight hover:bg-black transition-all shadow-[0_2px_8px_rgba(0,0,0,0.1)]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
              <span>Submit a Website</span>
            </Link>

            <Link
              href="/admin"
              title="Curator Admin Console"
              className="apple-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0071E3]/10 hover:bg-[#0071E3]/15 text-[#0059b5] font-semibold text-[11px] border border-[#0071E3]/20 transition-colors"
            >
              <span className="w-5 h-5 rounded-full bg-[#0071E3] text-white flex items-center justify-center text-[10px] font-bold">
                AD
              </span>
              <span className="hidden xl:inline tracking-wider uppercase">
                Curator
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-full hover:bg-black/5 text-[#1D1D1F]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-black/[0.06] px-5 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-xl text-body-md ${
                  item.match(pathname)
                    ? "bg-[#F5F5F7] font-semibold text-[#1D1D1F]"
                    : "text-[#414753]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/submit"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 px-4 py-2.5 rounded-full bg-[#1D1D1F] text-white text-center text-label-md font-medium"
            >
              + Submit a Website
            </Link>
          </div>
        )}
      </header>

      <main className="w-full pt-16 flex-1 bg-[#F5F5F7]">{children}</main>

      <footer className="w-full border-t border-black/[0.06] bg-[#F5F5F7] pt-14 pb-10 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-black/[0.06]">
            <div className="col-span-2 pr-4">
              <Link href="/" className="inline-flex items-center gap-2 mb-3">
                <WeboraLogo className="w-6 h-6" />
                <span className="text-headline-sm font-semibold text-[#1D1D1F]">
                  Webora
                </span>
              </Link>
              <p className="text-body-sm text-[#414753] max-w-xs leading-relaxed mb-4">
                The curated global index of exceptional digital craftsmanship,
                tools, and sovereign web frontiers.
              </p>
              <div className="text-[11px] text-[#717785] leading-relaxed">
                <p className="font-semibold uppercase tracking-wider text-[#414753] mb-0.5">
                  Phase 1 Discovery
                </p>
                <p>
                  Human-evaluated utilities, software design systems, and indie
                  web artifacts.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-label-caps uppercase text-[#717785] mb-3">
                Discover
              </h3>
              <ul className="space-y-2 text-body-sm text-[#414753]">
                <li>
                  <Link href="/" className="hover:text-[#1D1D1F] transition-colors">
                    Explore
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categories"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/search"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Search Index
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categories/ai-machine-intelligence"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    AI &amp; Intelligence
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-label-caps uppercase text-[#717785] mb-3">
                Curations
              </h3>
              <ul className="space-y-2 text-body-sm text-[#414753]">
                <li>
                  <Link
                    href="/collections"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Editor&apos;s Picks
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Sovereign Stack
                  </Link>
                </li>
                <li>
                  <Link
                    href="/search?q=compress+pdf"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    PDF Workbenches
                  </Link>
                </li>
                <li>
                  <Link
                    href="/website/linear"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Linear Audit
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-label-caps uppercase text-[#717785] mb-3">
                Platform
              </h3>
              <ul className="space-y-2 text-body-sm text-[#414753]">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    About Webora
                  </Link>
                </li>
                <li>
                  <Link
                    href="/submit"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Submit a Website
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Curation Standards
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-label-caps uppercase text-[#717785] mb-3">
                Legal &amp; Trust
              </h3>
              <ul className="space-y-2 text-body-sm text-[#414753]">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#1D1D1F] transition-colors"
                  >
                    Zero Tracking Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-[#717785]">
            <p>Copyright © 2025 Webora Inc. All rights reserved.</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[12px] font-medium text-[#1D1D1F]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global ⌘K Command Palette Modal */}
      {commandOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setCommandOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.18)] border border-black/[0.08] overflow-hidden animate-apple-fade-up"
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
                placeholder="Search verified tools, tasks (e.g. compress PDF), or categories..."
                className="w-full bg-transparent text-[#1D1D1F] text-body-lg placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="px-2 py-1 rounded-md bg-neutral-100 text-[11px] font-mono text-neutral-500 hover:bg-neutral-200"
              >
                ESC
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              <div>
                <p className="px-3 py-1 text-label-caps uppercase text-neutral-400">
                  {query.trim() ? "Matching Websites" : "Suggested Direct Launches"}
                </p>
                <div className="space-y-1">
                  {results.map((site) => (
                    <Link
                      key={site.slug}
                      href={`/website/${site.slug}`}
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-2xl hover:bg-[#F5F5F7] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl ${site.iconBg} ${site.iconTextColor ?? "text-[#1D1D1F]"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                        >
                          {site.iconText}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-body-md text-[#1D1D1F] truncate">
                              {site.name}
                            </span>
                            <span className="text-[11px] text-neutral-400 font-mono">
                              {site.domain}
                            </span>
                          </div>
                          <p className="text-body-sm text-neutral-500 truncate">
                            {site.categoryName} • {site.pricingBadge}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#0071E3] opacity-70 group-hover:opacity-100 flex items-center gap-1 flex-shrink-0 ml-2">
                        Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  ))}
                  {results.length === 0 && (
                    <p className="px-3 py-4 text-body-sm text-neutral-500">
                      No exact matches yet — press Enter to run full index search.
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-black/[0.05]">
                <div>
                  <p className="px-3 py-1 text-label-caps uppercase text-neutral-400 flex items-center gap-1.5">
                    <FolderOpen className="w-3 h-3" /> Categories
                  </p>
                  {matchingCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F5F5F7] text-body-sm text-[#1D1D1F]"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-neutral-400">
                        {cat.toolCount} tools
                      </span>
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="px-3 py-1 text-label-caps uppercase text-neutral-400 flex items-center gap-1.5">
                    <Layers className="w-3 h-3" /> Popular Stacks
                  </p>
                  {CURATED_STACKS.slice(0, 3).map((stack) => (
                    <Link
                      key={stack.slug}
                      href="/collections"
                      onClick={() => setCommandOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F5F5F7] text-body-sm text-[#1D1D1F]"
                    >
                      <span className="truncate pr-2">{stack.title}</span>
                      <span className="text-[11px] text-neutral-400 flex-shrink-0">
                        {stack.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#F9F9FB] border-t border-black/[0.06] flex items-center justify-between text-xs text-neutral-500">
              <span>Press Enter to search full Webora index</span>
              <button
                type="button"
                onClick={handleSubmitSearch}
                className="text-[#0071E3] font-medium hover:underline cursor-pointer"
              >
                Open Search Page →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
