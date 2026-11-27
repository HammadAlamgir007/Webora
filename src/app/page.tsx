import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Plus,
} from "lucide-react";
import {
  CATEGORIES,
  WEBSITES,
  CURATED_STACKS,
  EDITOR_DISPATCHES,
} from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";
import { HeroSearchBar, TrendingToolsGrid } from "@/components/HomeInteractive";

export default function HomePage() {
  const trendingTools = WEBSITES.filter((w) => w.isTrending).slice(0, 6);
  const popularStacks = CURATED_STACKS.slice(0, 4);
  const recentAdditions = WEBSITES.filter((w) => w.recentlyAdded).slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* ========================================== */}
      {/* HERO SECTION                               */}
      {/* ========================================== */}
      <section className="relative w-full pt-16 pb-20 overflow-hidden flex flex-col items-center justify-center text-center px-5 md:px-8 animate-apple-fade-up">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[520px] bg-gradient-to-tr from-[#abc7ff]/20 via-[#e8e8ea]/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute -top-24 left-1/3 w-[420px] h-[320px] bg-[#d7e2ff]/25 rounded-full blur-[110px] pointer-events-none -z-10" />
        <div className="absolute bottom-4 right-1/4 w-[360px] h-[280px] bg-[#ffdbcb]/30 rounded-full blur-[90px] pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-black/[0.06] shadow-[0_2px_8px_rgba(0,0,0,0.03)] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#0071E3] inline-block animate-pulse" />
          <span className="text-label-caps uppercase tracking-wider text-[#0071E3] font-semibold">
            Webora 2.4 Index Live
          </span>
          <span className="text-neutral-300 text-label-md">•</span>
          <span className="text-label-md text-neutral-600">
            Daily Curated Batch
          </span>
        </div>

        <h1 className="text-display-hero max-w-4xl text-[#1D1D1F] tracking-tight">
          Discover the internet. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#1D1D1F] via-[#0059b5] to-[#0071e3] bg-clip-text text-transparent">
            Better, quieter, curated.
          </span>
        </h1>

        <p className="text-body-lg text-neutral-600 max-w-2xl mx-auto mt-4 leading-relaxed">
          Explore the finest websites, sovereign developer utilities, and modern
          interfaces built for focused humans across the global web.
        </p>

        <HeroSearchBar />

        <div className="mt-6 flex items-center gap-2 text-neutral-500 text-body-sm">
          <CheckCircle2 className="w-4 h-4 text-[#0071E3]" />
          <span>
            Indexing <strong>4,820+</strong> verified tools across 48 categories
          </span>
          <span className="text-neutral-300">•</span>
          <span className="text-neutral-400">Updated 14 mins ago</span>
        </div>
      </section>

      {/* ========================================== */}
      {/* FEATURED CATEGORIES SECTION                */}
      {/* ========================================== */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
          <div>
            <p className="text-label-caps uppercase tracking-wider text-neutral-500 mb-1">
              Explore by Topic
            </p>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              Crafted for every workflow
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-label-md text-[#0071E3] font-medium hover:underline group"
          >
            <span>View all 48 categories</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="apple-card-hover bg-white rounded-[24px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${cat.accentBg} ${cat.accentText} flex items-center justify-center`}
                  >
                    <CategoryIcon icon={cat.icon} className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[11px] font-medium text-neutral-500">
                    {cat.toolCount} tools
                  </span>
                </div>
                <h3 className="text-headline-sm text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors mb-1.5">
                  {cat.name}
                </h3>
                <p className="text-body-sm text-[#414753] leading-relaxed">
                  {cat.shortDesc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* TRENDING TOOLS                             */}
      {/* ========================================== */}
      <TrendingToolsGrid initialTools={trendingTools} />

      {/* ========================================== */}
      {/* THE EDITOR'S SHOWCASE                      */}
      {/* ========================================== */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-12">
        <div className="mb-6">
          <p className="text-label-caps uppercase tracking-wider text-neutral-500 mb-1">
            Curator Dispatches
          </p>
          <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
            The Editor&apos;s Showcase
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="px-2.5 py-1 rounded-full bg-[#d7e2ff]/70 text-[#0059b5] text-[10px] font-semibold uppercase tracking-wider">
                  Spotlight Award 2025
                </span>
                <span className="text-label-md text-neutral-400">Issue #48</span>
              </div>
              <h3 className="text-headline-lg text-[#1D1D1F] tracking-tight mb-3">
                The resurgence of small, sovereign software tools.
              </h3>
              <p className="text-body-md text-[#414753] leading-relaxed mb-6">
                Why single-purpose internet tools built by solo independent
                artisans are consistently outperforming monolithic
                venture-backed enterprise platforms.
              </p>

              <div className="relative rounded-2xl overflow-hidden border border-black/[0.06] mb-6 aspect-[16/9]">
                <img
                  src="/images/studio-desk.png"
                  alt="Sovereign software desk setup"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-end justify-between p-4">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-white">
                    <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                    Curator Case Study • 4 min read
                  </span>
                  <Link
                    href="/about"
                    className="apple-press px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-[#1D1D1F] hover:bg-white transition-colors"
                  >
                    Read Essay ↗
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/[0.05]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F5F5F7] border border-black/[0.06] flex items-center justify-center text-xs font-semibold text-[#1D1D1F]">
                  ER
                </div>
                <div>
                  <p className="text-body-sm font-semibold text-[#1D1D1F]">
                    Elena Rostova
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    Lead Curator, Webora Archives
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="px-3.5 py-1.5 rounded-full border border-black/[0.08] text-label-md text-[#414753] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
              >
                Share Dispatch
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {EDITOR_DISPATCHES.map((item) => (
              <Link
                key={item.title}
                href={`/website/${item.slug}`}
                className="apple-card-hover bg-white rounded-[22px] p-5 border border-[#E5E5EA] flex items-center justify-between gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center font-mono font-bold text-sm flex-shrink-0`}
                  >
                    {item.iconText}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0071E3]">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        • {item.badge}
                      </span>
                    </div>
                    <h4 className="text-headline-sm text-[#1D1D1F] truncate">
                      {item.title}
                    </h4>
                    <p className="text-body-sm text-neutral-500 truncate">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center text-neutral-600 flex-shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}

            <div className="bg-white/70 rounded-[20px] px-5 py-4 border border-dashed border-[#c1c6d6] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-body-sm text-[#414753]">
                <Sparkles className="w-4 h-4 text-[#0071E3] flex-shrink-0" />
                <span>Want your project vetted for next week&apos;s editorial?</span>
              </div>
              <Link
                href="/submit"
                className="text-label-md font-semibold text-[#0071E3] hover:underline flex-shrink-0"
              >
                Apply Here →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* POPULAR CURATED STACKS                     */}
      {/* ========================================== */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
          <div>
            <p className="text-label-caps uppercase tracking-wider text-neutral-500 mb-1">
              Hand-Crafted Bundles
            </p>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              Popular curated stacks
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1 text-label-md text-[#0071E3] font-medium hover:underline group"
          >
            <span>Explore all 24 stacks</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularStacks.map((stack) => (
            <Link
              key={stack.slug}
              href="/collections"
              className="apple-card-hover bg-white rounded-[24px] overflow-hidden border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-40 overflow-hidden bg-neutral-100">
                  <img
                    src={stack.image}
                    alt={stack.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-medium">
                    {stack.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-headline-sm text-[#1D1D1F] mb-2 leading-snug">
                    {stack.title}
                  </h3>
                  <p className="text-body-sm text-[#414753] line-clamp-2">
                    {stack.subtitle}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-3 border-t border-black/[0.04] flex items-center justify-between text-label-md">
                <span className="text-neutral-400">{stack.savesLabel}</span>
                <span className="text-[#0071E3] font-medium group-hover:underline">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* VETTED AND ADDED THIS WEEK                 */}
      {/* ========================================== */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex items-end justify-between mb-6 gap-4">
          <div>
            <p className="text-label-caps uppercase tracking-wider text-neutral-500 mb-1">
              Index Activity Log
            </p>
            <h2 className="text-headline-lg text-[#1D1D1F] tracking-tight">
              Vetted and added this week
            </h2>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-label-md text-[#0071E3] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
            Real-time webhook ingestion
          </span>
        </div>

        <div className="bg-white rounded-[24px] border border-[#E5E5EA] divide-y divide-black/[0.05] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          {recentAdditions.map((tool) => (
            <div
              key={tool.slug}
              className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F9F9FB] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={`w-10 h-10 rounded-full ${tool.iconBg} ${tool.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                >
                  {tool.iconText}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/website/${tool.slug}`}
                      className="text-body-md font-semibold text-[#1D1D1F] hover:text-[#0071E3]"
                    >
                      {tool.name}
                    </Link>
                    <span className="px-2 py-0.5 rounded-full bg-[#d7e2ff]/60 text-[#0059b5] text-[10px] font-semibold">
                      {tool.tags[0]}
                    </span>
                  </div>
                  <p className="text-body-sm text-neutral-500 truncate">
                    {tool.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0 self-end sm:self-center">
                <span className="text-label-md text-neutral-400">
                  {tool.recentlyAdded}
                </span>
                <Link
                  href={`/website/${tool.slug}`}
                  className="apple-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-black/[0.08] bg-white hover:bg-[#F5F5F7] text-label-md font-medium text-[#1D1D1F]"
                >
                  <span>Launch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* COMMUNITY SUBMISSION CTA                   */}
      {/* ========================================== */}
      <section className="w-full max-w-5xl mx-auto px-5 md:px-8 py-14">
        <div className="bg-white rounded-[32px] p-8 md:p-14 border border-[#E5E5EA] shadow-[0_8px_32px_rgba(0,0,0,0.04)] text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md text-neutral-600 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
            <span>Community-Driven Curation</span>
          </div>
          <h2 className="text-headline-lg text-[#1D1D1F] max-w-xl mx-auto mb-3">
            Know an exceptional website the world deserves to see?
          </h2>
          <p className="text-body-md text-[#414753] max-w-lg mx-auto mb-7">
            Help our editorial collective index clean, useful, and ad-free
            internet utilities. Every submission undergoes human quality
            verification within 24 hours.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <Link
              href="/submit"
              className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-body-sm font-medium hover:bg-black shadow-sm"
            >
              <span>Submit a Website</span>
              <Plus className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/[0.1] text-[#1D1D1F] text-body-sm font-medium hover:bg-[#F5F5F7]"
            >
              Review Curation Guidelines
            </Link>
          </div>

          <p className="text-[11px] text-neutral-400">
            No Affiliate Paywalls • Strict Privacy Review • Zero SEO Link Farms
          </p>
        </div>
      </section>
    </div>
  );
}
