import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  MinusCircle,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { WEBSITES, getWebsiteBySlug } from "@/data/webora-data";

export function generateStaticParams() {
  return WEBSITES.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/website/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) return { title: "Website not found" };

  return {
    title: `${site.name} — ${site.subcategory}`,
    description: site.tagline,
    alternates: { canonical: `/website/${site.slug}` },
    openGraph: {
      title: `${site.name} · Webora`,
      description: site.tagline,
      url: `/website/${site.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} · Webora`,
      description: site.tagline,
    },
  };
}

export default async function WebsiteDetailPage({
  params,
}: PageProps<"/website/[slug]">) {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) notFound();

  const alternatives = site.alternatives
    .map((altSlug) => getWebsiteBySlug(altSlug))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Explore", item: "/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Categories",
            item: "/categories",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: site.categoryName,
            item: `/categories/${site.categorySlug}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: site.name,
            item: `/website/${site.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: site.name,
        url: site.url,
        description: site.tagline,
        applicationCategory: site.categoryName,
        operatingSystem: site.platforms.join(", "),
        isAccessibleForFree:
          site.pricingModel === "Free" || site.pricingModel === "Open Source",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.curatorScore,
          bestRating: 10,
          ratingCount: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <nav className="max-w-7xl mx-auto px-5 md:px-8 pt-8 pb-4">
        <Link
          href={`/categories/${site.categorySlug}`}
          className="text-label-md text-neutral-500 hover:text-[#1D1D1F]"
        >
          ‹ {site.categoryName}
        </Link>
      </nav>

      {/* Hero identity card */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-8">
        <div className="bg-white rounded-[28px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#d7e2ff]/35 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col xl:flex-row xl:items-start justify-between gap-6">
            <div className="flex items-start gap-4 md:gap-5 max-w-4xl">
              <div
                className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${site.iconBg} ${site.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xl md:text-2xl shadow-sm flex-shrink-0`}
              >
                {site.iconText}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h1 className="text-display-hero text-[#1D1D1F] tracking-tight">
                    {site.name}
                  </h1>
                  {site.isVerified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d7e2ff] text-[#0059b5] text-[11px] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Curated &amp;
                      Verified
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-neutral-500 mb-3">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0071E3] font-medium hover:underline"
                  >
                    {site.domain} <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-body-lg text-[#414753] leading-relaxed max-w-3xl">
                  {site.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 xl:self-center">
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black shadow-sm"
              >
                Visit Official Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-black/[0.06]">
            <div className="p-3 rounded-xl bg-[#F9F9FB]">
              <p className="text-label-caps uppercase text-neutral-400 mb-0.5">
                Curator Score
              </p>
              <p className="text-headline-sm text-[#0071E3] font-semibold">
                {site.curatorScore}
                <span className="text-body-sm text-neutral-400 font-normal">
                  {" "}
                  / 10
                </span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#F9F9FB]">
              <p className="text-label-caps uppercase text-neutral-400 mb-0.5">
                Platforms
              </p>
              <p
                className="text-body-md font-semibold text-[#1D1D1F] truncate"
                title={site.platforms.join(" • ")}
              >
                {site.platforms.join(" • ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main editorial body */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Why it matters */}
            <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                <h2 className="text-headline-sm text-[#1D1D1F]">
                  What it does &amp; Why it matters
                </h2>
              </div>
              <div className="space-y-4 text-body-md text-[#414753] leading-relaxed">
                {site.whyItMatters.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {site.benchmarks && (
                <div className="mt-6 p-5 rounded-2xl bg-[#F9F9FB] border border-black/[0.04]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <p className="text-label-caps uppercase tracking-wider text-[#1D1D1F] font-semibold">
                      {site.benchmarks.title}
                    </p>
                    <span className="text-label-caps uppercase tracking-wider text-emerald-700 font-semibold">
                      {site.benchmarks.subtitle}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {site.benchmarks.bars.map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between gap-3 text-body-sm mb-1">
                          <span
                            className={
                              bar.highlight
                                ? "font-medium text-[#1D1D1F]"
                                : "text-neutral-500"
                            }
                          >
                            {bar.label}
                          </span>
                          <span
                            className={
                              bar.highlight
                                ? "font-mono text-[#0071E3] font-semibold"
                                : "font-mono text-neutral-500"
                            }
                          >
                            {bar.valueLabel}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#E2E2E4] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${bar.highlight ? "bg-[#0071E3]" : "bg-[#717785]"}`}
                            style={{ width: `${bar.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Features */}
            <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    Core Capabilities
                  </h2>
                </div>
                <span className="text-[11px] text-neutral-400 uppercase tracking-wider">
                  {site.features.length} pillar highlights
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {site.features.map((f) => (
                  <div
                    key={f.title}
                    className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03]"
                  >
                    <h3 className="text-headline-md text-[#1D1D1F] mb-1.5">
                      {f.title}
                    </h3>
                    <p className="text-body-sm text-[#414753] leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & limitations */}
            <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                <h2 className="text-headline-sm text-[#1D1D1F]">
                  Real-world Strengths &amp; Limitations
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-body-md font-semibold text-[#1D1D1F]">
                      Strengths
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {site.strengths.map((s) => (
                      <li
                        key={s.title}
                        className="flex items-start gap-2.5 text-body-sm text-[#414753]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>
                          <strong className="text-[#1D1D1F]">
                            {s.title}:
                          </strong>{" "}
                          {s.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-6 h-6 rounded-full bg-[#E8E8EA] text-neutral-600 flex items-center justify-center">
                      <MinusCircle className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-body-md font-semibold text-[#1D1D1F]">
                      Limitations
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {site.limitations.map((l) => (
                      <li
                        key={l.title}
                        className="flex items-start gap-2.5 text-body-sm text-[#414753]"
                      >
                        <MinusCircle className="w-4 h-4 text-neutral-400 mt-0.5 flex-shrink-0" />
                        <span>
                          <strong className="text-[#1D1D1F]">
                            {l.title}:
                          </strong>{" "}
                          {l.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Alternatives */}
            {alternatives.length > 0 && (
              <div className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
                    <h2 className="text-headline-sm text-[#1D1D1F]">
                      Alternatives to Explore
                    </h2>
                  </div>
                  <Link
                    href={`/categories/${site.categorySlug}`}
                    className="text-label-md text-[#0071E3] font-medium hover:underline"
                  >
                    View all in category →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {alternatives.map((alt) => (
                    <Link
                      key={alt.slug}
                      href={`/website/${alt.slug}`}
                      className="apple-press p-4 rounded-2xl bg-[#F9F9FB] hover:bg-[#F5F5F7] flex items-center gap-3 border border-black/[0.03]"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl ${alt.iconBg} ${alt.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                      >
                        {alt.iconText}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-body-md font-semibold text-[#1D1D1F] truncate">
                            {alt.name}
                          </p>
                          <span className="text-[11px] text-neutral-400 flex-shrink-0">
                            {alt.pricingModel}
                          </span>
                        </div>
                        <p className="text-body-sm text-neutral-500 truncate">
                          {alt.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-4">
                <p className="text-label-caps uppercase tracking-wider text-neutral-400 font-semibold">
                  Commercial Model
                </p>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  {site.pricingModel}
                </span>
              </div>
              <div className="space-y-3">
                {site.pricingTiers.map((tier) => (
                  <div
                    key={tier.name}
                    className={`p-4 rounded-2xl ${
                      tier.popular
                        ? "bg-[#d7e2ff]/25 border border-[#0071E3]/15"
                        : "bg-[#F9F9FB] border border-black/[0.03]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <p className="text-body-md font-semibold text-[#1D1D1F]">
                          {tier.name}
                        </p>
                        {tier.popular && (
                          <span className="px-1.5 py-0.5 rounded bg-[#0071E3] text-white text-[9px] font-semibold uppercase">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-body-md font-bold text-[#1D1D1F] whitespace-nowrap">
                        {tier.price}
                        {tier.period && (
                          <span className="text-[11px] font-medium text-neutral-400">
                            {tier.period}
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="text-body-sm text-[#414753]">
                      {tier.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </section>
    </div>
  );
}
