import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CATEGORIES,
  getCategoryBySlug,
  getWebsitesByCategory,
  WEBSITES,
} from "@/data/webora-data";
import { CategoryView } from "@/components/CategoryView";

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
    title: `${category.name} tools`,
    description: category.shortDesc,
    alternates: { canonical: `/categories/${category.slug}` },
    openGraph: {
      title: `${category.name} tools · Webora`,
      description: category.shortDesc,
      url: `/categories/${category.slug}`,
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
  const tools = categoryTools.length > 0 ? categoryTools : WEBSITES.slice(0, 6);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} tools`,
    description: category.shortDesc,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: `/website/${tool.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CategoryView category={category} tools={tools} />
    </>
  );
}
