import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Saved bookmarks",
  description: "Your locally saved Siftly bookmarks and browsing history.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function SavedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
