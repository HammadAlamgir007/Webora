import React from "react";
import type { Metadata } from "next";
import { SubmitForm } from "@/components/SubmitForm";

export const metadata: Metadata = {
  title: "Submit a website",
  description:
    "Nominate a useful website for the Webora index. Tell us what it does, who it is for, and why it deserves a place.",
  alternates: { canonical: "/submit" },
  openGraph: {
    title: "Submit a website · Webora",
    description:
      "Nominate a useful website for the Webora index.",
    url: "/submit",
  },
};

export default function SubmitPage() {
  return <SubmitForm />;
}
