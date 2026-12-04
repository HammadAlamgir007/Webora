import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Curator Admin",
  description: "Internal curation and moderation console for Siftly.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
