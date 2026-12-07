import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing the use of Siftly, open-data listings, and website submissions.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use · Siftly",
    description:
      "Terms governing the use of Siftly, open-data listings, and website submissions.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <p className="text-label-caps uppercase text-[#0F766E] mb-2">
        Siftly Legal &amp; Transparency
      </p>
      <h1 className="text-display-hero text-[#171717] mb-4">Terms of Use</h1>
      <p className="text-body-lg text-[#52525b] mb-8">
        Effective December 2026. By browsing or submitting websites to Siftly,
        you agree to the following terms.
      </p>

      <div className="ds-panel p-6 sm:p-8 space-y-7 text-body-md text-[#404040]">
        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            1. Directory Nature &amp; Third-Party Sites
          </h2>
          <p>
            Siftly indexes curated tools and open-data website listings for
            informational and discovery purposes. Open-data records are marked
            &ldquo;Not yet checked&rdquo; and should always be verified directly
            on the official website. Siftly is not responsible for the content,
            uptime, or pricing changes of external websites.
          </p>
        </section>

        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            2. Submissions &amp; Moderation
          </h2>
          <p>
            Submitters confirm they have the right to share the submitted URL
            and metadata. Siftly reserves the right to edit, decline, or remove
            any listing that violates safety, legal, or quality standards.
          </p>
        </section>

        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            3. Open Data Attribution
          </h2>
          <p>
            Imported datasets retain their respective open licenses and
            attributions, detailed on our{" "}
            <Link href="/sources" className="text-[#0D9488] underline font-medium">
              Data sources
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
