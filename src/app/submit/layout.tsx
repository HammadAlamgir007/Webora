import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Submit a website",
  description:
    "Submit a useful website, AI tool, or online resource to Siftly for human review and indexing.",
  alternates: { canonical: "/submit" },
  openGraph: {
    title: "Submit a website · Siftly",
    description:
      "Submit a useful website or online tool to Siftly's editorial review queue.",
    url: "/submit",
  },
};

export default function SubmitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
