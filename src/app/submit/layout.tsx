import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Submit a website",
  description:
    "Suggest a useful website, developer tool, or online resource to Siftly with a quick, free submission form.",
  alternates: { canonical: "/submit" },
  openGraph: {
    title: "Submit a website · Siftly",
    description:
      "Suggest a useful website or online tool to Siftly in under 30 seconds.",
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
