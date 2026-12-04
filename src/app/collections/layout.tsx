import React from "react";
import type { Metadata } from "next";
import { CURATED_STACKS } from "@/data/webora-data";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Curated collections & toolkits",
  description:
    "Hand-picked collections of useful websites and online tools for research, modern developers, privacy, and independent learning.",
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Curated collections & toolkits · Siftly",
    description:
      "Hand-picked toolkits and curated website stacks across AI, developer workflows, privacy, and study.",
    url: "/collections",
  },
};

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Collections", path: "/collections" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Curated collections & toolkits",
    description:
      "Hand-picked collections of useful websites and online tools across AI, development, privacy, and study.",
    url: absoluteUrl("/collections"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CURATED_STACKS.length,
      itemListElement: CURATED_STACKS.map((stack, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stack.title,
        description: stack.subtitle,
        url: absoluteUrl("/collections"),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      {children}
    </>
  );
}
