import React from "react";
import type { Metadata } from "next";
import { DirectoryView } from "@/components/DirectoryView";

export const metadata: Metadata = {
  title: "A–Z directory",
  description:
    "Every website in the Webora index, sorted from A to Z. Filter by category, pricing, and privacy at a glance.",
  alternates: { canonical: "/directory" },
  openGraph: {
    title: "A–Z directory · Webora",
    description:
      "Every website in the Webora index, sorted from A to Z.",
    url: "/directory",
  },
};

export default function DirectoryPage() {
  return <DirectoryView />;
}
