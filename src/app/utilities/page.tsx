import React from "react";
import type { Metadata } from "next";
import { QuickUtilities } from "@/components/QuickUtilities";

export const metadata: Metadata = {
  title: "Quick utilities",
  description:
    "Free browser tools that run on your device: word counter, case converter, JSON formatter, Base64, color converter, and slug generator.",
  alternates: { canonical: "/utilities" },
  openGraph: {
    title: "Quick utilities · Webora",
    description:
      "Free browser tools that run on your device, with no upload and no tracking.",
    url: "/utilities",
  },
};

export default function UtilitiesPage() {
  return <QuickUtilities />;
}
