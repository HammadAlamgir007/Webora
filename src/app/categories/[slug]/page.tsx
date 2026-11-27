import React from "react";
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

export default async function CategoryDetailPage({
  params,
}: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryTools = getWebsitesByCategory(slug);
  const tools = categoryTools.length > 0 ? categoryTools : WEBSITES.slice(0, 6);

  return <CategoryView category={category} tools={tools} />;
}
