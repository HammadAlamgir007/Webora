import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Compass,
  Layers,
  Lock,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  CATEGORIES,
  WEBSITES,
  CURATED_STACKS,
  EDITOR_DISPATCHES,
} from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";
import { HeroSearchBar, TrendingToolsGrid } from "@/components/HomeInteractive";
import { Reveal } from "@/components/Reveal";
import { ToolLogo } from "@/components/ToolLogo";
import { VERIFIED_SITES } from "@/data/verified-sites";

const CATEGORY_IMAGES: Record<string, string> = {
  "ai-machine-intelligence": "/images/pro-display-dev.webp",
  "developer-tooling": "/assets/categories/developer-workspace.webp",
};

const HERO_TOOL_SLUGS = [
  "linear",
  "perplexity",
  "raycast",
  "bitwarden",
  "anki",
  "obsidian",
];

const HOW_IT_WORKS = [
  {
    number: "01",
    title: "Start with a task",
    body: "Describe what you want to get done. You do not need to know the product name.",
    icon: Compass,
  },
  {
    number: "02",
    title: "See the trade-offs",
    body: "Compare price, privacy, platforms, and editor scores before you choose.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Build a setup",
    body: "Explore collections of tools that work well together.",
    icon: Star,
  },
];

export default function HomePage() {
  const trendingTools = WEBSITES.filter((website) => website.isTrending).slice(0, 6);
  const recentAdditions = WEBSITES.filter((website) => website.recentlyAdded).slice(0, 5);
  const heroTools = HERO_TOOL_SLUGS.map((slug) =>
    WEBSITES.find((website) => website.slug === slug)
  ).filter((website): website is NonNullable<typeof website> => Boolean(website));

  return (
    <div className="w-full bg-white text-[#141416]">
      {/* Search-first hero: the interface itself is the main visual. */}
      <section className="relative overflow-hidden border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 relative z-10">
              <Reveal>
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                  <span className="text-[12px] font-medium tracking-wide text-[#55555e]">
                    THE INDEPENDENT SOFTWARE INDEX
                  </span>
                </div>
                <h1 className="text-hero-title max-w-[11ch] text-[#141416]">
                  Find tools worth keeping.
                </h1>
                <p className="text-body-lg max-w-xl mt-5 mb-7 text-[#55555e]">
                  A thoughtful guide to websites and software that do their job
                  well. Start with what you need, then find the right fit.
                </p>
              </Reveal>

              <Reveal delay={70}>
                <HeroSearchBar />
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[#55555e]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#0071E3]" />
                    {WEBSITES.length} tools reviewed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0071E3]" />
                    No paid rankings
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#0071E3]" />
                    Privacy made clear
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 relative">
              <Reveal delay={100}>
                <div className="absolute -top-8 right-8 w-40 h-40 rounded-full border border-black/[0.05]" aria-hidden="true" />
                <div className="absolute -bottom-5 left-8 w-24 h-24 rounded-full border border-black/[0.05]" aria-hidden="true" />

                <div className="relative max-w-[560px] mx-auto rounded-[28px] border border-black/[0.08] bg-white shadow-[0_28px_70px_-42px_rgba(20,20,22,0.28)] overflow-hidden">
                  <div className="px-5 py-4 border-b border-black/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#f0f5ff] flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-[#0071E3]" />
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-[#141416]">A good place to start</p>
                        <p className="text-[11px] text-[#71717a]">A few editor-picked tools</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#a1a1aa]">01 — 03</span>
                  </div>

                  <div className="p-3 sm:p-4 space-y-2">
                    {heroTools.slice(0, 3).map((tool, index) => (
                      <Link
                        key={tool.slug}
                        href={`/website/${tool.slug}`}
                        className="group flex items-center gap-3 p-3 rounded-2xl hover:bg-[#f8f8f9] transition-colors"
                      >
                        <ToolLogo site={tool} size="md" verified={tool.isVerified} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-semibold text-[#141416] group-hover:text-[#0071E3] transition-colors">
                              {tool.name}
                            </span>
                            <span className="hidden sm:inline text-[10px] text-[#a1a1aa] font-mono">
                              {tool.domain}
                            </span>
                          </div>
                          <p className="text-[12px] text-[#71717a] truncate mt-0.5">
                            {tool.subcategory}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#55555e]">
                            <Star className="w-3 h-3 fill-[#f4b740] text-[#f4b740]" />
                            {tool.curatorScore.toFixed(1)}
                          </span>
                          <span className="w-7 h-7 rounded-full border border-black/[0.07] flex items-center justify-center text-[#a1a1aa] group-hover:text-[#0071E3] group-hover:border-[#0071E3]/30 transition-colors">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        {index === 0 && <span className="sr-only">Featured recommendation</span>}
                      </Link>
                    ))}
                  </div>

                  <div className="px-5 py-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                    <span className="text-[12px] text-[#71717a]">
                      Every listing has a clear reason to be here.
                    </span>
                    <Link
                      href="/directory"
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0071E3] whitespace-nowrap hover:underline"
                    >
                      Browse all <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="relative sm:absolute sm:-left-5 sm:-bottom-6 mt-3 sm:mt-0 inline-flex items-center gap-3 px-4 py-3 rounded-2xl border border-black/[0.07] bg-white shadow-[0_16px_40px_-24px_rgba(20,20,22,0.28)]">
                  <div className="flex -space-x-2">
                    {heroTools.slice(1, 4).map((tool) => (
                      <ToolLogo key={tool.slug} site={tool} size="xs" className="ring-2 ring-white rounded-lg" />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#55555e]">
                    <strong className="font-semibold text-[#141416]">{CATEGORIES.length} shelves</strong> to explore
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Category navigation: one featured shelf, then a compact visual index. */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 md:mb-9">
            <div>
              <p className="text-label-caps text-[#71717a] mb-2">Browse the index</p>
              <h2 className="text-display-section text-[#141416]">Start with a corner of the internet.</h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline group"
            >
              All categories <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[190px] gap-3 md:gap-4">
          {CATEGORIES.map((category, index) => {
            const spotlight = index < 2;
            const image = CATEGORY_IMAGES[category.slug];
            return (
              <Reveal
                key={category.slug}
                delay={index * 30}
                className={index === 0 ? "col-span-2 row-span-2" : index === 1 ? "col-span-2" : ""}
              >
                <Link
                  href={`/categories/${category.slug}`}
                  className={`group relative flex h-full min-h-0 overflow-hidden rounded-[24px] border border-black/[0.07] bg-white hover-lift ${
                    spotlight ? "items-stretch" : "flex-col justify-between p-4 md:p-5"
                  }`}
                >
                  {spotlight && image && (
                    <div className="absolute inset-y-0 right-0 w-[38%] overflow-hidden">
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 40vw, 22vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                  )}
                  {spotlight && image && (
                    <div className="absolute inset-y-0 right-[32%] w-[10%] bg-gradient-to-r from-white to-transparent" aria-hidden="true" />
                  )}

                  <div className={`relative z-10 ${spotlight ? "flex flex-col justify-between w-[68%] p-4 md:p-6" : "contents"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <span className={`w-9 h-9 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center`}>
                        <CategoryIcon icon={category.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-mono text-[#a1a1aa]">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className={spotlight ? "mt-5" : "mt-4"}>
                      <h3 className={`font-semibold leading-tight tracking-[-0.025em] text-[#141416] group-hover:text-[#0071E3] transition-colors ${index === 0 ? "text-[19px] sm:text-[22px] max-w-[14ch]" : spotlight ? "text-[17px] sm:text-[19px] max-w-[15ch]" : "text-[15px] sm:text-[16px]"}`}>
                        {category.name}
                      </h3>
                      <p className={`text-[12px] text-[#71717a] leading-relaxed mt-1.5 ${spotlight ? "max-w-[25ch] line-clamp-2" : "line-clamp-2"}`}>
                        {category.shortDesc}
                      </p>
                    </div>
                    <div className={`flex items-center justify-between gap-2 ${spotlight ? "mt-4" : "mt-4"}`}>
                      <span className="text-[11px] text-[#71717a]">{category.toolCount} entries</span>
                      <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#0071E3] transition-colors" />
                    </div>
                  </div>
                  {!spotlight && (
                    <div className="absolute inset-0 bg-transparent group-hover:bg-black/[0.012] transition-colors" aria-hidden="true" />
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Existing discovery controls stay intact: filters, saved state, and links. */}
      <TrendingToolsGrid initialTools={trendingTools} />

      {/* Curated starting points, presented as compact editorial cards. */}
      <section className="border-y border-black/[0.06] bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-label-caps text-[#71717a] mb-2">An editor’s shortlist</p>
                <h2 className="text-display-section text-[#141416]">A few good places to begin.</h2>
              </div>
              <Link href="/about" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline">
                How we choose <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {EDITOR_DISPATCHES.slice(0, 3).map((item, index) => {
              const site = WEBSITES.find((website) => website.slug === item.slug);
              return (
                <Reveal key={item.title} delay={index * 45}>
                  <Link
                    href={`/website/${item.slug}`}
                    className="group flex h-full min-h-[190px] flex-col justify-between rounded-[22px] border border-black/[0.07] bg-white p-5 md:p-6 hover-lift"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {site ? (
                          <ToolLogo site={site} size="md" verified={site.isVerified} />
                        ) : (
                          <span className={`w-11 h-11 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center font-semibold text-[12px]`}>
                            {item.iconText}
                          </span>
                        )}
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#0071E3]">{item.category}</p>
                          <p className="text-[11px] text-[#a1a1aa]">{item.badge}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#0071E3] transition-colors" />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-[18px] sm:text-[19px] font-semibold leading-snug tracking-[-0.025em] text-[#141416] group-hover:text-[#0071E3] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-[#71717a] mt-1.5 line-clamp-2">{item.description}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collections keep their existing destinations and data. */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-label-caps text-[#71717a] mb-2">Ready-made setups</p>
              <h2 className="text-display-section text-[#141416]">Put together with a point of view.</h2>
            </div>
            <Link href="/collections" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline">
              Explore collections <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {CURATED_STACKS.slice(0, 4).map((stack, index) => (
            <Reveal key={stack.slug} delay={index * 40}>
              <Link href="/collections" className="group block h-full rounded-[22px] border border-black/[0.07] bg-white overflow-hidden hover-lift">
                <div className="relative h-36 sm:h-40 bg-[#f3f3f4] overflow-hidden">
                  <Image
                    src={stack.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-medium text-[#414753]">
                    {stack.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-medium text-white">
                    {stack.toolCount} tools
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#141416] group-hover:text-[#0071E3] transition-colors">{stack.title}</h3>
                  <p className="text-[13px] text-[#71717a] mt-1.5 leading-relaxed line-clamp-2">{stack.subtitle}</p>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#a1a1aa]">
                    <span>{stack.savesLabel}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#0071E3]">Open stack <ArrowUpRight className="w-3 h-3" /></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* A verified, external subset from the supplied website datasets. */}
      <section className="border-y border-black/[0.06] bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-18">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
              <div className="max-w-2xl">
                <p className="text-label-caps text-[#71717a] mb-2">More of the web</p>
                <h2 className="text-display-section text-[#141416]">Good places to keep exploring.</h2>
                <p className="text-[13px] text-[#71717a] mt-2">
                  Verified destinations from the supplied website files. The number is their domain rank in that dataset, not a Webora review score.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#55555e]">
                <BadgeCheck className="w-4 h-4 text-[#0071E3]" />
                Verified source records
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {VERIFIED_SITES.map((site, index) => (
              <Reveal key={site.domain} delay={index * 25}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 h-full p-4 rounded-[20px] border border-black/[0.07] bg-white hover-lift"
                >
                  <span className="w-11 h-11 flex-shrink-0 rounded-2xl bg-[#f2f4f7] text-[#141416] flex items-center justify-center font-semibold text-[14px] tracking-[-0.03em]">
                    {site.name.slice(0, 1)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[14px] font-semibold text-[#141416] group-hover:text-[#0071E3] transition-colors truncate">
                        {site.name}
                      </span>
                      <BadgeCheck className="w-3.5 h-3.5 flex-shrink-0 text-[#0071E3]" aria-label="Verified" />
                    </span>
                    <span className="block text-[11px] text-[#71717a] truncate mt-0.5">
                      {site.category} · {site.domain}
                    </span>
                  </span>
                  <span className="flex-shrink-0 text-right">
                    <span className="block text-[9px] uppercase tracking-[0.08em] text-[#a1a1aa]">Domain rank</span>
                    <span className="block font-mono text-[12px] font-medium text-[#55555e]">#{site.domainRank.toLocaleString("en-US")}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 text-[#a1a1aa] group-hover:text-[#0071E3] transition-colors" />
                  <span className="sr-only">Opens in a new tab</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* New additions remain linked to their full profiles. */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-label-caps text-[#71717a] mb-2">Freshly reviewed</p>
              <h2 className="text-display-section text-[#141416]">New to the index.</h2>
            </div>
            <Link href="/directory" className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline">
              Visit the A–Z directory <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="rounded-[22px] border border-black/[0.07] bg-white divide-y divide-black/[0.06] overflow-hidden">
          {recentAdditions.map((tool) => (
            <Link
              key={tool.slug}
              href={`/website/${tool.slug}`}
              className="group flex items-center gap-3.5 px-4 md:px-5 py-3.5 hover:bg-[#fafafa] transition-colors"
            >
              <ToolLogo site={tool} size="sm" verified={tool.isVerified} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[14px] font-semibold text-[#141416] group-hover:text-[#0071E3] transition-colors">{tool.name}</span>
                  <span className="text-[10px] font-mono text-[#a1a1aa]">{tool.domain}</span>
                </div>
                <p className="text-[12px] text-[#71717a] truncate mt-0.5">{tool.tagline}</p>
              </div>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-[#55555e]">
                <BadgeCheck className="w-3.5 h-3.5 text-[#0071E3]" /> Reviewed
              </span>
              <span className="font-mono text-[12px] font-medium text-[#141416] w-9 text-right">{tool.curatorScore.toFixed(1)}</span>
              <ArrowUpRight className="w-4 h-4 text-[#a1a1aa] group-hover:text-[#0071E3] transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* Short guide and a quiet invitation. */}
      <section className="border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="text-label-caps text-[#71717a] mb-2">A better way to browse</p>
              <h2 className="text-display-section text-[#141416]">Less searching. Better choices.</h2>
              <p className="text-body-md text-[#55555e] mt-4 max-w-sm">
                Webora is built like a helpful index, not an endless feed. Each listing tells you what it does and what to expect.
              </p>
            </Reveal>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {HOW_IT_WORKS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.number} delay={index * 40}>
                    <article className="h-full rounded-[22px] border border-black/[0.07] bg-white p-5 md:p-6">
                      <div className="flex items-center justify-between mb-7">
                        <span className="font-mono text-[12px] text-[#a1a1aa]">{step.number}</span>
                        <span className="w-9 h-9 rounded-xl bg-[#f0f5ff] flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#0071E3]" />
                        </span>
                      </div>
                      <h3 className="text-[17px] font-semibold text-[#141416] tracking-[-0.02em]">{step.title}</h3>
                      <p className="text-[13px] text-[#71717a] leading-relaxed mt-2">{step.body}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal className="mt-12 md:mt-16">
            <div className="rounded-[28px] border border-black/[0.08] bg-white px-6 py-10 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-label-caps text-[#71717a] mb-2">Help make the index better</p>
                <h2 className="text-[25px] sm:text-[30px] font-semibold tracking-[-0.035em] text-[#141416]">Know a useful site we missed?</h2>
                <p className="text-[14px] text-[#55555e] mt-2">Send it our way. We read every suggestion and review it against our standards.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link href="/submit" className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141416] text-white text-[13px] font-semibold hover:bg-black">
                  Suggest a website <Plus className="w-4 h-4" />
                </Link>
                <Link href="/about" className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/[0.08] bg-white text-[#141416] text-[13px] font-semibold hover:bg-[#f6f6f7]">
                  Our standards <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
