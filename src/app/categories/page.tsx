import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";

export const metadata: Metadata = {
  title: "All categories",
  description:
    "Browse every Webora category: AI, developer tools, design, productivity, media, documents, business, privacy, utilities, and learning.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "All categories · Webora",
    description:
      "Browse every Webora category, from AI and developer tools to privacy and learning.",
    url: "/categories",
  },
};

export default function CategoriesDirectoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <h1 className="text-display-hero text-[#1D1D1F] mb-8">Software categories</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/categories/${cat.slug}`}
              className="flex h-full flex-col rounded-[22px] border border-[#E5E5EA] bg-white p-6 hover-lift"
            >
              <span
                className={`mb-4 w-11 h-11 rounded-2xl ${cat.accentBg} ${cat.accentText} flex items-center justify-center`}
              >
                <CategoryIcon icon={cat.icon} className="w-5 h-5" />
              </span>
              <h2 className="text-headline-md text-[#1D1D1F] mb-2">{cat.name}</h2>
              <p className="text-body-sm text-[#414753]">{cat.shortDesc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
