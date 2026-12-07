import React, { Suspense } from "react";
import type { Metadata } from "next";
import { QuickUtilities } from "@/components/QuickUtilities";

export const metadata: Metadata = {
  title: "Developer & Quick Utilities (JSON, JWT, Regex, cURL, UUID, Timestamp)",
  description:
    "Free zero-upload browser developer tools: JSON formatter, JWT claim decoder, regex tester, Base64 encoder, timestamp converter, UUIDv4 batch generator, cURL code converter, and HTTP status guide.",
  alternates: { canonical: "/utilities" },
  openGraph: {
    title: "Developer & Quick Utilities · Siftly",
    description:
      "Twelve zero-upload developer & text utilities running locally in your browser with no tracking.",
    url: "/utilities",
  },
};

export default function UtilitiesPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-8 h-64 animate-pulse" />}>
      <QuickUtilities />
    </Suspense>
  );
}
