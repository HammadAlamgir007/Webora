import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  DEV_CATEGORIES,
  getDevCategoryBySlug,
} from "@/data/dev-toolkits";
import { WEBSITES } from "@/data/webora-data";
import { DevCategoryClient } from "@/components/DevCategoryClient";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return DEV_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/dev/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = getDevCategoryBySlug(slug);
  if (!cat) return { title: "Development category not found" };

  return {
    title: `${cat.name} — Developer Tools & Software`,
    description: cat.description,
    alternates: { canonical: `/dev/${cat.slug}` },
    openGraph: {
      title: `${cat.name} · Development & Engineering Toolkit · Siftly`,
      description: cat.tagline,
      url: `/dev/${cat.slug}`,
    },
  };
}

export default async function DevCategoryPage({
  params,
}: PageProps<"/dev/[slug]">) {
  const { slug } = await params;
  const cat = getDevCategoryBySlug(slug);
  if (!cat) notFound();

  const tools = WEBSITES.filter((w) => w.devCategories?.includes(cat.slug));
  const relatedCats = DEV_CATEGORIES.filter(
    (c) => c.slug !== cat.slug && c.sdlcStage === cat.sdlcStage
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Development & Engineering", path: "/dev" },
    { name: cat.name, path: `/dev/${cat.slug}` },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} · Siftly Development Toolkit`,
    description: cat.description,
    url: absoluteUrl(`/dev/${cat.slug}`),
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
        <Link href="/dev" className="hover:text-[#141416]">
          Development &amp; Engineering
        </Link>
        <span>/</span>
        <span className="text-[#141416] font-medium">{cat.name}</span>
      </nav>

      <header className="mb-4 pb-4 border-b border-black/[0.06]">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${cat.accentBg} ${cat.accentText}`}
          >
            {cat.sdlcStage}
          </span>
          <span className="text-[11px] font-mono text-[#71717a]">
            {cat.subcategories.length} subcategories · {tools.length} verified tools
          </span>
        </div>
        <h1 className="text-display-hero text-[#141416] mb-1.5">{cat.name}</h1>
        <p className="text-[14px] text-[#42424a] max-w-3xl leading-snug">
          {cat.description}
        </p>
      </header>

      <Suspense
        fallback={<div className="h-48 animate-pulse rounded-2xl bg-[#faf9f7]" />}
      >
        <DevCategoryClient category={cat} tools={tools} />
      </Suspense>

      <aside className="mt-7 pt-5 border-t border-black/[0.06] grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3.5">
          <h2 className="text-[14px] font-semibold text-[#141416] mb-2">
            More in {cat.sdlcStage}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {relatedCats.map((rel) => (
              <Link
                key={rel.slug}
                href={`/dev/${rel.slug}`}
                className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#141416] hover:border-[#0D9488] hover:text-[#0F766E]"
              >
                {rel.name}
              </Link>
            ))}
            <Link
              href="/dev"
              className="px-2.5 py-1 rounded-full bg-[#1D1D1F] text-white text-[12px] font-medium hover:bg-black"
            >
              All 15 dev categories →
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-[#F0FDFA]/50 p-3.5 flex flex-col justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-semibold text-[#141416]">
              Local Developer Utilities (Zero Uploads)
            </h2>
            <p className="text-[12px] text-[#55555e]">
              Format JSON, decode JWT payloads locally, test regexes, convert cURL snippets, or inspect HTTP status codes right in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Link
              href="/utilities?tool=json"
              className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[11.5px] font-medium hover:border-[#0D9488]"
            >
              JSON Formatter
            </Link>
            <Link
              href="/utilities?tool=jwt"
              className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[11.5px] font-medium hover:border-[#0D9488]"
            >
              JWT Decoder
            </Link>
            <Link
              href="/utilities?tool=regex"
              className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[11.5px] font-medium hover:border-[#0D9488]"
            >
              Regex Tester
            </Link>
            <Link
              href="/utilities?tool=curl"
              className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[11.5px] font-medium hover:border-[#0D9488]"
            >
              cURL Converter
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
