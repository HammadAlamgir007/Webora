import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Siftly handles browser storage, website submissions, and third-party services.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy · Siftly",
    description:
      "How Siftly handles browser storage, website submissions, and privacy.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <p className="text-label-caps uppercase text-[#0F766E] mb-2">
        Siftly Legal &amp; Transparency
      </p>
      <h1 className="text-display-hero text-[#171717] mb-4">Privacy Policy</h1>
      <p className="text-body-lg text-[#52525b] mb-8">
        Effective December 2026. Siftly is designed so you can search, filter,
        compare, and save websites without creating an account.
      </p>

      <div className="ds-panel p-6 sm:p-8 space-y-7 text-body-md text-[#404040]">
        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            1. Local Browser Storage
          </h2>
          <p>
            Features such as Saved Bookmarks, Recently Viewed websites, sound
            mute preferences, and submission form drafts are stored locally in
            your browser via <code>localStorage</code> and never leave your
            device unless you clear site data.
          </p>
        </section>

        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            2. Website Submissions
          </h2>
          <p>
            When you submit a website via{" "}
            <Link href="/submit" className="text-[#0D9488] underline font-medium">
              /submit
            </Link>
            , we collect the website name, URL, description, category, and
            contact email solely to review and manage the listing queue.
          </p>
        </section>

        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            3. External Links &amp; Favicons
          </h2>
          <p>
            Siftly displays public website icons via favicon providers and links
            out to third-party websites. Once you visit an external website, that
            site&apos;s own privacy policy and terms apply.
          </p>
        </section>

        <section>
          <h2 className="text-headline-md text-[#171717] mb-2">
            4. Advertising &amp; Sponsored Placements
          </h2>
          <p>
            When display advertising or labeled sponsorships are active on Siftly,
            any third-party ad partners may use cookies or standard telemetry in
            accordance with applicable consent notices. Sponsored listings are
            always clearly marked and never affect Curator Scores.
          </p>
        </section>
      </div>
    </div>
  );
}
