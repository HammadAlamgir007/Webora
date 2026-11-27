import React from "react";
import type { Metadata } from "next";
import { CollectionsView } from "@/components/CollectionsView";

export const metadata: Metadata = {
  title: "Curated stacks",
  description:
    "Ready-made software stacks for writing, design, development, study, and privacy. Start with a setup that already works together.",
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Curated stacks · Webora",
    description:
      "Ready-made software stacks for writing, design, development, study, and privacy.",
    url: "/collections",
  },
};

export default function CollectionsPage() {
  return <CollectionsView />;
}
