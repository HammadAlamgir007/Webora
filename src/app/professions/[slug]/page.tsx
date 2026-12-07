import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PROFESSIONS,
  getProfessionBySlug,
  getToolsForProfession,
} from "@/data/professions";
import { getCategoryBySlug, type WebsiteItem } from "@/data/webora-data";
import { ProfessionDetailClient } from "@/components/ProfessionDetailClient";
import { ProfessionIcon } from "@/components/ProfessionIcon";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return PROFESSIONS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/professions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const prof = getProfessionBySlug(slug);
  if (!prof) return { title: "Profession not found" };

  return {
    title: `${prof.name} Toolkit — Best Websites & Software`,
    description: prof.description,
    alternates: { canonical: `/professions/${prof.slug}` },
    openGraph: {
      title: `${prof.name} Toolkit · Siftly`,
      description: prof.tagline,
      url: `/professions/${prof.slug}`,
    },
  };
}

export default async function ProfessionDetailPage({
  params,
}: PageProps<"/professions/[slug]">) {
  const { slug } = await params;
  const prof = getProfessionBySlug(slug);
  if (!prof) notFound();

  const tools = getToolsForProfession(prof);
  const toolsBySlug: Record<string, WebsiteItem> = Object.fromEntries(
    tools.map((t) => [t.slug, t])
  );

  const relatedProfs = prof.relatedProfessions
    .map((s) => getProfessionBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedCats = prof.relatedCategories
    .map((s) => getCategoryBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Professional Toolkits", path: "/professions" },
    { name: prof.name, path: `/professions/${prof.slug}` },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${prof.name} Toolkit · Siftly`,
    description: prof.description,
    url: absoluteUrl(`/professions/${prof.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: absoluteUrl(`/website/${tool.slug}`),
      })),
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-[12px] text-neutral-500 mb-2.5"
      >
        <Link href="/" className="hover:text-[#141416]">
          Home
        </Link>
        <span>/</span>
        <Link href="/professions" className="hover:text-[#141416]">
          Professions
        </Link>
        <span>/</span>
        <span className="text-[#141416] font-medium">{prof.name}</span>
      </nav>

      <header className="mb-4 pb-4 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span
            className={`w-9 h-9 rounded-xl ${prof.iconBg} ${prof.accentText} inline-flex items-center justify-center shadow-xs`}
          >
            <ProfessionIcon slug={prof.slug} className="w-5 h-5" />
          </span>
          {prof.priorityBadge && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] border border-[#0D9488]/20 text-[11px] font-semibold text-[#0F766E]">
              {prof.priorityBadge}
            </span>
          )}
          <span className="text-[11px] font-mono text-[#71717a]">
            {prof.subcategories.length} subcategories · {tools.length} tools
          </span>
        </div>
        <h1 className="text-display-hero text-[#141416] mb-1.5">
          {prof.name} Toolkit
        </h1>
        <p className="text-[14px] text-[#42424a] max-w-3xl leading-snug">
          {prof.description}
        </p>
        {prof.slug === "developers" && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href="/dev"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-semibold hover:bg-black transition-colors"
            >
              Open 15-category Development &amp; Engineering Hub (240+ tools) →
            </Link>
            <Link
              href="/utilities"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#0D9488]/30 text-[12px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
            >
              Launch local dev utilities (JSON, JWT, Regex, cURL) →
            </Link>
          </div>
        )}
      </header>

      <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-[#faf9f7]" />}>
        <ProfessionDetailClient
          profession={prof}
          toolsBySlug={toolsBySlug}
        />
      </Suspense>

      <aside className="mt-7 pt-5 border-t border-black/[0.06] grid grid-cols-1 md:grid-cols-2 gap-4">
        {relatedProfs.length > 0 && (
          <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3.5">
            <h2 className="text-[14px] font-semibold text-[#141416] mb-2">
              Related professions
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {relatedProfs.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/professions/${rel.slug}`}
                  className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E]"
                >
                  {rel.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedCats.length > 0 && (
          <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3.5">
            <h2 className="text-[14px] font-semibold text-[#141416] mb-2">
              Explore related software categories
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {relatedCats.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
