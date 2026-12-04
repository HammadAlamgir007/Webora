import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORIES,
  getCategoryBySlug,
  getWebsitesByCategory,
} from "@/data/webora-data";
import type { ActivitySlug } from "@/data/activities";
import { CategoryView } from "@/components/CategoryView";
import { PlaceGrid } from "@/components/PlaceCard";
import { OpenListings } from "@/components/OpenListings";
import { curatedListings, openListings } from "@/server/listings";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

const FALLBACK_PLACE_ACTIVITIES: Record<string, ActivitySlug[]> = {
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["sports", "games", "fun"],
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category not found" };

  return {
    title: `${category.name} — Best Curated Tools & Websites`,
    description: category.shortDesc,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: {
      title: `${category.name} · Siftly`,
      description: category.shortDesc,
      url: `/categories/${category.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} · Siftly`,
      description: category.shortDesc,
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryTools = getWebsitesByCategory(slug);
  const placeActs = FALLBACK_PLACE_ACTIVITIES[slug] ?? [];
  const curatedPlaces =
    categoryTools.length === 0 && placeActs.length > 0
      ? (await curatedListings()).filter((p) =>
          p.activities.some((a) => placeActs.includes(a))
        )
      : [];

  const openCat = await openListings({ category: slug });
  const relatedCategories = CATEGORIES.filter((c) => c.slug !== slug).slice(0, 4);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: category.name, path: `/categories/${category.slug}` },
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} websites`,
    description: category.shortDesc,
    url: absoluteUrl(`/categories/${category.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categoryTools.length + curatedPlaces.length,
      itemListElement:
        categoryTools.length > 0
          ? categoryTools.map((tool, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: tool.name,
              url: absoluteUrl(`/website/${tool.slug}`),
            }))
          : curatedPlaces.slice(0, 20).map((place, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: place.name,
              url: place.url,
            })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-label-md text-neutral-500">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Home
          </Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-[#1D1D1F]">
            Categories
          </Link>
          <span>/</span>
          <span className="text-[#1D1D1F] font-medium">{category.name}</span>
        </nav>
      </div>

      <Suspense fallback={null}>
        <CategoryView category={category} tools={categoryTools} />
      </Suspense>

      {curatedPlaces.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 pb-8">
          <h2 className="text-headline-lg text-[#141416] mb-4">
            Curated {category.name} picks ({curatedPlaces.length})
          </h2>
          <PlaceGrid places={curatedPlaces} />
        </section>
      )}

      {openCat.total > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 pb-12">
          <OpenListings
            key={`open-cat-${category.slug}`}
            initial={openCat}
            params={{ category: category.slug }}
          />
        </div>
      )}

      <aside className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 pb-14 pt-6 border-t border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-headline-md text-[#141416]">
            Explore more categories
          </h2>
          <div className="flex items-center gap-4 text-[13px] font-semibold text-[#0D9488]">
            <Link href="/compare" className="hover:underline">
              Compare tools
            </Link>
            <Link href="/collections" className="hover:underline">
              Curated collections →
            </Link>
          </div>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {relatedCategories.map((rel) => (
            <li key={rel.slug}>
              <Link
                href={`/categories/${rel.slug}`}
                className="block rounded-[18px] border border-black/[0.07] bg-white p-4 hover-lift"
              >
                <p className="text-[14px] font-semibold text-[#141416] mb-1">
                  {rel.name}
                </p>
                <p className="text-[12px] text-[#55555e] line-clamp-2">
                  {rel.shortDesc}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
