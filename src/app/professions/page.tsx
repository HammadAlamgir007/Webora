import React from "react";
import type { Metadata } from "next";
import { PROFESSIONS } from "@/data/professions";
import { ProfessionsDirectoryClient } from "@/components/ProfessionsDirectoryClient";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Professional Toolkits — Tools & Websites by Profession",
  description:
    "Discover vetted websites, software, research databases, and cloud services for SEO specialists, doctors, musicians, editors, developers, and 14 more professions.",
  alternates: { canonical: "/professions" },
  openGraph: {
    title: "Professional Toolkits · Siftly",
    description:
      "Browse role-based digital toolkits organized around what professionals need to accomplish.",
    url: "/professions",
  },
};

export default function ProfessionsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Professional Toolkits", path: "/professions" },
  ]);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Professional Toolkits · Siftly",
    description:
      "Directory of websites and digital tools organized by profession and task.",
    url: absoluteUrl("/professions"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROFESSIONS.length,
      itemListElement: PROFESSIONS.map((prof, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: prof.name,
        url: absoluteUrl(`/professions/${prof.slug}`),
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
      <ProfessionsDirectoryClient />
    </>
  );
}
