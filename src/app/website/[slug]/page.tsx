import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  CheckCircle2,
  MinusCircle,
  Command,
  GitBranch,
  RefreshCw,
  Inbox,
  ShieldCheck,
  Zap,
  Layers,
  Cpu,
  Lock,
  ArrowUpRight,
} from "lucide-react";
import {
  WEBSITES,
  CURATED_STACKS,
  getWebsiteBySlug,
  type WebsiteFeature,
} from "@/data/webora-data";
import { WebsiteDetailActions } from "@/components/WebsiteDetailActions";
import { ToolLogo } from "@/components/ToolLogo";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return WEBSITES.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/website/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) return { title: "Website not found" };

  const title = `${site.name} — ${site.categoryName} Review & Alternatives`;
  const description = site.description || site.tagline;

  return {
    title,
    description,
    alternates: { canonical: `/website/${site.slug}` },
    openGraph: {
      type: "article",
      title: `${title} · Siftly`,
      description,
      url: `/website/${site.slug}`,
      images: [
        {
          url: site.previewImage,
          width: 1200,
          height: 675,
          alt: `${site.name} interface preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Siftly`,
      description,
      images: [site.previewImage],
    },
  };
}

function FeatureIcon({ icon }: { icon: WebsiteFeature["icon"] }) {
  const cls = "w-4 h-4 text-[#0D9488]";
  switch (icon) {
    case "command":
      return <Command className={cls} />;
    case "git":
      return <GitBranch className={cls} />;
    case "cycle":
      return <RefreshCw className={cls} />;
    case "triage":
      return <Inbox className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
  }
}

export default async function WebsiteDetailPage({
  params,
}: PageProps<"/website/[slug]">) {
  const { slug } = await params;
  const site = getWebsiteBySlug(slug);
  if (!site) notFound();

  const relatedSites = site.alternatives
    .map((altSlug) => getWebsiteBySlug(altSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const fallbackAlternatives =
    relatedSites.length > 0
      ? relatedSites
      : WEBSITES.filter((w) => w.slug !== site.slug).slice(0, 4);

  const featuredCollections = CURATED_STACKS.filter((st) =>
    site.collections.includes(st.slug)
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: site.categoryName, path: `/categories/${site.categorySlug}` },
    { name: site.name, path: `/website/${site.slug}` },
  ]);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    url: site.url,
    mainEntityOfPage: absoluteUrl(`/website/${site.slug}`),
    description: site.description || site.tagline,
    applicationCategory: site.categoryName,
    operatingSystem: site.platforms.join(", "),
    isAccessibleForFree:
      site.pricingModel === "Free" || site.pricingModel === "Open Source",
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      {/* Breadcrumb + Indexed ID */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-label-md text-neutral-500">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/categories/${site.categorySlug}`}
            className="hover:text-[#1D1D1F]"
          >
            {site.categoryName}
          </Link>
          <span>/</span>
          <Link
            href={`/categories/${site.categorySlug}?sub=${encodeURIComponent(
              site.subcategory
            )}`}
            className="hover:text-[#1D1D1F]"
          >
            {site.subcategory}
          </Link>
          <span>/</span>
          <span className="text-[#1D1D1F] font-medium">{site.name}</span>
        </nav>

        <span className="px-3 py-1 rounded-full bg-white border border-black/[0.06] font-mono text-[11px] text-neutral-500">
          INDEXED ID: {site.indexedId}
        </span>
      </div>

      {/* Hero Identity Card */}
      <div className="bg-white rounded-[28px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-black/[0.05]">
          <div className="flex items-start gap-4">
            <ToolLogo site={site} size="lg" verified={site.isVerified} />
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <h1 className="text-headline-lg text-[#1D1D1F]">{site.name}</h1>
                {site.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#CCFBF1]/70 text-[#0F766E] text-[11px] font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Curated &amp; Verified
                  </span>
                )}
                {site.version && (
                  <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] font-mono text-neutral-500">
                    {site.version}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-body-sm text-neutral-500 mb-2">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0D9488] font-medium hover:underline inline-flex items-center gap-1"
                >
                  {site.domain} <ArrowUpRight className="w-3 h-3" />
                </a>
                {site.location && (
                  <>
                    <span>•</span>
                    <span>{site.location}</span>
                  </>
                )}
                {site.uptime && (
                  <>
                    <span>•</span>
                    <span className="text-emerald-600 font-medium">
                      • {site.uptime}
                    </span>
                  </>
                )}
              </div>
              <p className="text-body-md text-[#414753] max-w-2xl">
                {site.tagline}
              </p>
            </div>
          </div>

          <WebsiteDetailActions slug={site.slug} url={site.url} name={site.name} />
        </div>

        {/* 4-column Telemetry Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-5">
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Curator Score
            </p>
            <p className="text-headline-sm text-[#0D9488]">
              {site.curatorScore}{" "}
              <span className="text-body-sm text-neutral-400 font-normal">
                / 10
              </span>
            </p>
          </div>
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Category
            </p>
            <Link
              href={`/categories/${site.categorySlug}`}
              className="text-body-md font-semibold text-[#1D1D1F] hover:text-[#0D9488]"
            >
              {site.categoryName}
            </Link>
          </div>
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Pricing Model
            </p>
            <p className="text-body-md font-semibold text-[#1D1D1F]">
              {site.pricingBadge}
            </p>
          </div>
          <div>
            <p className="text-label-caps uppercase text-neutral-400 mb-1">
              Platforms
            </p>
            <p className="text-body-md font-semibold text-[#1D1D1F]">
              {site.platforms.join(" • ")}
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Content Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Preview & Workspace Architecture */}
          <div className="bg-white rounded-[26px] p-6 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-label-caps uppercase text-neutral-500">
                Interface Preview &amp; Workspace Architecture
              </span>
              <span className="text-[11px] font-mono text-neutral-400">
                4K Retina Capture
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-black/[0.06] mb-4 aspect-[16/9]">
              <Image
                src={site.previewImage}
                alt={`${site.name} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
                className="object-cover"
              />
              {site.previewCaption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-xs text-white/95">{site.previewCaption}</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {site.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-black/[0.04] text-center"
                >
                  <p className="text-[11px] text-neutral-400 mb-0.5">
                    {spec.label}
                  </p>
                  <p className="text-body-md font-semibold text-[#1D1D1F]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What it does & Why it matters */}
          <div className="bg-white rounded-[26px] p-6 md:p-8 border border-[#E5E5EA]">
            <h2 className="text-headline-md text-[#1D1D1F] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              What it does &amp; Why it matters
            </h2>
            <div className="space-y-4 text-body-md text-[#414753] leading-relaxed">
              {site.whyItMatters.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {site.benchmarks && (
              <div className="mt-6 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] p-5">
                <div className="flex items-center justify-between text-[11px] mb-3">
                  <span className="font-semibold uppercase tracking-wider text-neutral-500">
                    {site.benchmarks.title}
                  </span>
                  <span className="font-mono font-semibold text-[#0D9488]">
                    {site.benchmarks.subtitle}
                  </span>
                </div>
                <div className="space-y-3">
                  {site.benchmarks.bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="flex justify-between text-xs text-neutral-600 mb-1">
                        <span>{bar.label}</span>
                        <span
                          className={`font-mono ${
                            bar.highlight ? "text-[#0D9488] font-semibold" : ""
                          }`}
                        >
                          {bar.valueLabel}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-neutral-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            bar.highlight ? "bg-[#0D9488]" : "bg-neutral-500"
                          }`}
                          style={{ width: `${bar.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Key Features & Capabilities */}
          <div className="bg-white rounded-[26px] p-6 md:p-8 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-headline-md text-[#1D1D1F] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                Key Features &amp; Capabilities
              </h2>
              <span className="text-label-md text-neutral-400">
                {site.features.length} Pillar Highlights
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {site.features.map((feat) => (
                <div
                  key={feat.title}
                  className="p-5 rounded-2xl bg-[#F9F9FB] border border-black/[0.04]"
                >
                  <div className="w-8 h-8 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center mb-3">
                    <FeatureIcon icon={feat.icon} />
                  </div>
                  <h3 className="text-body-md font-semibold text-[#1D1D1F] mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-body-sm text-[#414753] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Limitations */}
          <div className="bg-white rounded-[26px] p-6 md:p-8 border border-[#E5E5EA]">
            <h2 className="text-headline-md text-[#1D1D1F] mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              Real-world Strengths &amp; Limitations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-body-md font-semibold text-emerald-700 flex items-center gap-1.5 mb-3">
                  <CheckCircle2 className="w-4 h-4" /> Strengths
                </p>
                <ul className="space-y-3">
                  {site.strengths.map((s) => (
                    <li
                      key={s.title}
                      className="flex items-start gap-2 text-body-sm text-[#414753]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong className="text-[#1D1D1F]">{s.title}:</strong>{" "}
                        {s.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-body-md font-semibold text-neutral-700 flex items-center gap-1.5 mb-3">
                  <MinusCircle className="w-4 h-4 text-neutral-500" />{" "}
                  Limitations
                </p>
                <ul className="space-y-3">
                  {site.limitations.map((l) => (
                    <li
                      key={l.title}
                      className="flex items-start gap-2 text-body-sm text-[#414753]"
                    >
                      <MinusCircle className="w-4 h-4 text-neutral-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong className="text-[#1D1D1F]">{l.title}:</strong>{" "}
                        {l.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Similar Websites & Alternatives */}
          <div className="bg-white rounded-[26px] p-6 md:p-8 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-headline-md text-[#1D1D1F] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                Similar Websites &amp; Alternatives
              </h2>
              <Link
                href={`/categories/${site.categorySlug}`}
                className="text-label-md text-[#0D9488] font-medium hover:underline"
              >
                View All in Category →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fallbackAlternatives.map((alt) => (
                <Link
                  key={alt.slug}
                  href={`/website/${alt.slug}`}
                  className="p-4 rounded-2xl bg-[#F9F9FB] hover:bg-[#F1F1F4] border border-black/[0.04] flex items-start gap-3 transition-colors"
                >
                  <div
                    className={`w-9 h-9 rounded-xl ${alt.iconBg} ${alt.iconTextColor ?? "text-white"} flex items-center justify-center font-bold text-xs flex-shrink-0`}
                  >
                    {alt.iconText}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-body-md font-semibold text-[#1D1D1F]">
                        {alt.name}
                      </h3>
                      <span className="text-[11px] text-neutral-400">
                        {alt.pricingModel}
                      </span>
                    </div>
                    <p className="text-body-sm text-neutral-500 line-clamp-2 mt-0.5">
                      {alt.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Commercial Model */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-label-caps uppercase text-neutral-400">
                Commercial Model
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                {site.pricingModel}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              {site.pricingTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-4 rounded-2xl border ${
                    tier.popular
                      ? "bg-[#F2F7FF] border-[#0D9488]/30"
                      : "bg-[#F9F9FB] border-black/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-body-md font-semibold text-[#1D1D1F]">
                        {tier.name}
                      </span>
                      {tier.popular && (
                        <span className="px-2 py-0.5 rounded-full bg-[#0D9488] text-white text-[9px] font-bold uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <span className="text-headline-sm text-[#0D9488]">
                      {tier.price}
                      {tier.period && (
                        <span className="text-[11px] text-neutral-400 font-normal">
                          {tier.period}
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="text-body-sm text-[#414753]">
                    {tier.description}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              View Full Feature Matrix ↗
            </a>
          </div>

          {/* Curator Trust Audit */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <h3 className="text-headline-sm text-[#1D1D1F] flex items-center gap-2 mb-4">
              <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
              Curator Trust Audit
            </h3>

            <dl className="space-y-3 text-body-sm mb-4">
              <div className="flex items-center justify-between">
                <dt className="text-neutral-500">Evaluated By</dt>
                <dd className="font-medium text-[#1D1D1F]">
                  {site.evaluatedBy}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-neutral-500">Security &amp; SSL</dt>
                <dd className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <Lock className="w-3.5 h-3.5" /> Strict TLS 1.3 Validated
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-neutral-500">Affiliate Cloaking</dt>
                <dd className="text-[#1D1D1F]">None (Clean Direct URL)</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-neutral-500">Last Checked</dt>
                <dd className="text-[#1D1D1F]">{site.lastChecked}</dd>
              </div>
            </dl>

            <div className="p-3.5 rounded-2xl bg-[#F5F5F7] text-center text-[11px] text-[#414753]">
              <p className="font-semibold text-[#1D1D1F] mb-0.5">
                Siftly Independence Guarantee
              </p>
              <p>
                Siftly never accepts payment to alter Curator Scores or organic
                rankings. Any sponsored placements are clearly labeled.
              </p>
            </div>
          </div>

          {/* Featured in Collections */}
          {featuredCollections.length > 0 && (
            <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
              <p className="text-label-caps uppercase text-neutral-400 mb-3">
                Featured in Collections
              </p>
              <div className="space-y-2.5">
                {featuredCollections.map((col) => (
                  <Link
                    key={col.slug}
                    href="/collections"
                    className="block p-3 rounded-2xl bg-[#F9F9FB] hover:bg-[#F1F1F4] transition-colors"
                  >
                    <p className="text-body-sm font-semibold text-[#1D1D1F]">
                      {col.title}
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {col.toolCount} Core Essentials • {col.savesLabel}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Index Metadata */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <p className="text-label-caps uppercase text-neutral-400 mb-3">
              Index Metadata
            </p>
            <dl className="space-y-2.5 text-body-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-neutral-400">First Indexed</dt>
                <dd className="text-[#1D1D1F] font-medium">
                  {site.indexMetadata.firstIndexed}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-neutral-400">Primary Technology</dt>
                <dd className="text-[#1D1D1F] text-right">
                  {site.indexMetadata.primaryTech}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-neutral-400">Hosting Infra</dt>
                <dd className="text-[#1D1D1F]">
                  {site.indexMetadata.hostingInfra}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-neutral-400">Curator Path</dt>
                <dd className="font-mono text-xs text-neutral-600">
                  {site.indexMetadata.categoryPath}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
