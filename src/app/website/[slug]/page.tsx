import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  MinusCircle,
} from "lucide-react";
import {
  WEBSITES,
  CURATED_STACKS,
  getWebsiteBySlug,
} from "@/data/webora-data";
import { PROFESSIONS } from "@/data/professions";
import { DEV_CATEGORIES } from "@/data/dev-toolkits";
import { WebsiteDetailActions } from "@/components/WebsiteDetailActions";
import { ProfessionIcon } from "@/components/ProfessionIcon";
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

  const title = `${site.name} — ${site.categoryName}`;
  const description = site.description || site.tagline;

  return {
    title,
    description,
    alternates: { canonical: `/website/${site.slug}` },
    openGraph: {
      type: "article",
      title: `${site.name} · Siftly`,
      description,
      url: `/website/${site.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} · Siftly`,
      description,
    },
  };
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

  const alternatives =
    relatedSites.length > 0
      ? relatedSites.slice(0, 4)
      : WEBSITES.filter(
          (w) => w.slug !== site.slug && w.categorySlug === site.categorySlug
        ).slice(0, 4);

  const featuredCollections = CURATED_STACKS.filter((st) =>
    site.collections.includes(st.slug)
  );

  const matchingProfessions = PROFESSIONS.filter(
    (p) =>
      site.professions?.includes(p.slug) ||
      p.subcategories.some((s) => s.toolSlugs.includes(site.slug))
  );

  const matchingDevCategories = DEV_CATEGORIES.filter((dc) =>
    site.devCategories?.includes(dc.slug)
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

  const conciseSummary =
    site.description && site.description !== site.tagline
      ? site.description
      : site.tagline;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-5 md:px-8 py-6 sm:py-9 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-label-md text-neutral-500"
      >
        <Link href="/" className="hover:text-[#1D1D1F]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/categories/${site.categorySlug}`} className="hover:text-[#1D1D1F]">
          {site.categoryName}
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${site.categorySlug}?sub=${encodeURIComponent(site.subcategory)}`}
          className="hover:text-[#1D1D1F]"
        >
          {site.subcategory}
        </Link>
        <span>/</span>
        <span className="text-[#1D1D1F] font-medium">{site.name}</span>
      </nav>

      {/* Main Concise Summary Card */}
      <section className="animate-card-enter ds-panel p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-black/[0.06]">
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
            <ToolLogo site={site} size="lg" verified={site.isVerified} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-headline-lg text-[#1D1D1F]">{site.name}</h1>
                {site.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#CCFBF1]/70 text-[#0F766E] text-[11px] font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>

              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-body-sm font-mono text-[#0D9488] hover:underline mb-2.5"
              >
                <span>{site.domain}</span>
                <ArrowUpRight className="w-3.5 h-3.5 arrow-lift" aria-hidden="true" />
              </a>

              <p className="text-body-md text-[#414753] max-w-2xl leading-relaxed">
                {conciseSummary}
              </p>
            </div>
          </div>

          <WebsiteDetailActions slug={site.slug} url={site.url} name={site.name} />
        </div>

        {/* Clean Core Facts Row */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
          <div>
            <dt className="text-label-caps uppercase text-neutral-400 mb-1">
              Category
            </dt>
            <dd className="text-body-md font-semibold text-[#1D1D1F]">
              <Link
                href={`/categories/${site.categorySlug}`}
                className="hover:text-[#0D9488] transition-colors"
              >
                {site.categoryName}
              </Link>
              <span className="text-body-sm font-normal text-neutral-500">
                {" "}
                · {site.subcategory}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-label-caps uppercase text-neutral-400 mb-1">
              Pricing
            </dt>
            <dd className="text-body-md font-semibold text-[#1D1D1F]">
              {site.pricingBadge}
              {site.pricingVerifiedAt && (
                <span className="block text-[11px] font-normal text-neutral-500 mt-0.5">
                  Verified {site.pricingVerifiedAt}
                </span>
              )}
              {site.pricingModel === "Verify" && (
                <span className="block text-[11px] font-normal text-amber-700 mt-0.5">
                  Pricing unverified — confirm tiers on vendor site
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-label-caps uppercase text-neutral-400 mb-1">
              Platforms
            </dt>
            <dd className="text-body-md font-semibold text-[#1D1D1F]">
              {site.platforms.join(" · ")}
            </dd>
          </div>
        </dl>

        {(site.tags.length > 0 ||
          matchingProfessions.length > 0 ||
          matchingDevCategories.length > 0 ||
          (site.languages?.length ?? 0) > 0 ||
          site.docsUrl ||
          site.repoUrl ||
          site.sourceUrl ||
          site.featuresVerifiedAt ||
          site.hostingMode ||
          site.packageRegistry) && (
          <div className="space-y-3 pt-4 mt-4 border-t border-black/[0.05]">
            {(site.languages?.length ||
              site.frameworks?.length ||
              site.hostingMode ||
              site.experienceLevel ||
              site.packageRegistry ||
              site.docsUrl ||
              site.repoUrl ||
              site.sourceUrl ||
              site.featuresVerifiedAt) && (
              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                {site.hostingMode && (
                  <span className="px-2.5 py-1 rounded-full bg-[#faf9f7] border border-black/[0.06] text-[#414753]">
                    <strong className="text-[#141416]">Hosting:</strong> {site.hostingMode}
                  </span>
                )}
                {site.experienceLevel && (
                  <span className="px-2.5 py-1 rounded-full bg-[#faf9f7] border border-black/[0.06] text-[#414753]">
                    <strong className="text-[#141416]">Level:</strong> {site.experienceLevel}
                  </span>
                )}
                {site.packageRegistry && (
                  <span className="px-2.5 py-1 rounded-full bg-[#faf9f7] border border-black/[0.06] font-mono text-[11px] text-[#414753]">
                    Registry: {site.packageRegistry}
                  </span>
                )}
                {(site.languages?.length ?? 0) > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] font-mono text-[11px] text-[#141416]">
                    {site.languages!.slice(0, 5).join(" · ")}
                  </span>
                )}
                {site.docsUrl && (
                  <a
                    href={site.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F0FDFA] border border-[#0D9488]/25 font-semibold text-[#0F766E] hover:bg-[#CCFBF1]"
                  >
                    Official Docs
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {site.repoUrl && (
                  <a
                    href={site.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1D1D1F] font-semibold text-white hover:bg-black"
                  >
                    Source Repo
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {site.sourceUrl && (
                  <a
                    href={site.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#faf9f7] border border-black/[0.08] font-medium text-[#414753] hover:text-[#141416]"
                  >
                    Source Page
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {(site.featuresVerifiedAt || site.lastChecked) && (
                  <span className="px-2.5 py-1 rounded-full bg-[#faf9f7] border border-black/[0.06] font-mono text-[11px] text-neutral-500">
                    Checked {site.featuresVerifiedAt ?? site.lastChecked}
                  </span>
                )}
              </div>
            )}

            {site.devCategories?.includes("website-health-diagnostics") && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-[12px] text-amber-950">
                External diagnostic service: clicking Visit opens the third-party vendor tool. Webora catalogs and compares diagnostic websites rather than running live server or SSL probes itself.
              </div>
            )}

            {site.devCategories?.includes("developer-utilities") && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[12px] text-emerald-900 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Working with private JWTs, JSON payloads, or secrets? Process them 100% locally in Webora without uploading data to external servers.
                </span>
                <Link
                  href="/utilities"
                  className="font-semibold text-emerald-800 underline shrink-0"
                >
                  Open local dev utilities →
                </Link>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5">
              {matchingDevCategories.map((dc) => (
                <Link
                  key={dc.slug}
                  href={`/dev/${dc.slug}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 border border-black/[0.07] text-[11.5px] font-semibold text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E]"
                >
                  Dev · {dc.shortTitle}
                </Link>
              ))}
              {matchingProfessions.map((prof) => (
                <Link
                  key={prof.slug}
                  href={`/professions/${prof.slug}`}
                  data-sound="key"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F0FDFA] border border-[#0D9488]/20 text-[11.5px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
                >
                  <ProfessionIcon slug={prof.slug} className="w-3.5 h-3.5" />
                  {prof.shortTitle} Toolkit
                </Link>
              ))}
              {site.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  data-sound="key"
                  className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[12px] text-[#414753] hover:bg-[#CCFBF1] hover:text-[#0F766E] transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Compact Strengths & Notes */}
      {(site.strengths.length > 0 || site.limitations.length > 0) && (
        <section className="animate-card-enter ds-panel p-6 sm:p-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {site.strengths.length > 0 && (
              <div>
                <h2 className="text-body-md font-semibold text-[#1D1D1F] flex items-center gap-1.5 mb-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Highlights</span>
                </h2>
                <ul className="space-y-2">
                  {site.strengths.slice(0, 3).map((s) => (
                    <li key={s.title} className="text-body-sm text-[#414753]">
                      <strong className="text-[#1D1D1F]">{s.title}:</strong> {s.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {site.limitations.length > 0 && (
              <div>
                <h2 className="text-body-md font-semibold text-[#1D1D1F] flex items-center gap-1.5 mb-2.5">
                  <MinusCircle className="w-4 h-4 text-neutral-500" aria-hidden="true" />
                  <span>Good to know</span>
                </h2>
                <ul className="space-y-2">
                  {site.limitations.slice(0, 2).map((l) => (
                    <li key={l.title} className="text-body-sm text-[#414753]">
                      <strong className="text-[#1D1D1F]">{l.title}:</strong> {l.detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="bg-white rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 border border-[#E5E5EA]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-headline-md text-[#1D1D1F]">
              Similar websites
            </h2>
            <Link
              href={`/categories/${site.categorySlug}`}
              className="group inline-flex items-center gap-1 text-label-md text-[#0D9488] font-medium hover:underline"
            >
              Browse {site.categoryName} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {alternatives.map((alt) => (
              <Link
                key={alt.slug}
                href={`/website/${alt.slug}`}
                className="group p-3.5 rounded-2xl bg-[#F9F9FB] hover:bg-white border border-black/[0.05] hover:border-[#0D9488]/25 flex items-start gap-3 transition-all hover-lift"
              >
                <ToolLogo site={alt} size="sm" verified={alt.isVerified} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-body-md font-semibold text-[#1D1D1F] group-hover:text-[#0D9488] truncate">
                      {alt.name}
                    </h3>
                    <span className="text-[11px] text-neutral-400 shrink-0">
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
        </section>
      )}

      {featuredCollections.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-body-sm text-neutral-500">
          <span className="font-medium text-[#1D1D1F]">Featured in:</span>
          {featuredCollections.map((col) => (
            <Link
              key={col.slug}
              href="/collections"
              data-sound="key"
              className="px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#1D1D1F] hover:border-[#0D9488] hover:text-[#0D9488] transition-colors"
            >
              {col.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
