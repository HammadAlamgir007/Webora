import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data sources",
  description: "Where Siftly's website listings come from, and their licences.",
  alternates: { canonical: "/sources" },
};

const SOURCES = [
  {
    name: "Siftly's curated list",
    use: "Websites chosen and reviewed by Siftly editors. Evaluated separately from unverified automated discoveries.",
  },
  {
    name: "Wikidata",
    href: "https://www.wikidata.org/",
    use: "Structured names, descriptions, official URLs, software classifications, and countries of imported websites.",
    licence: { name: "CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  {
    name: "Curlie.org",
    href: "https://curlie.org/",
    use: "Human-edited web directory categories, titles, and editorial descriptions across all general website categories.",
    licence: { name: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" },
  },
  {
    name: "Majestic Million",
    href: "https://majestic.com/reports/majestic-million",
    use: "Popularity rank, used to order imported websites. Data © Majestic.",
    licence: { name: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" },
  },
  {
    name: "OpenAlex",
    href: "https://openalex.org/",
    use: "Open-access academic sources, journals, and research institutions for educational discovery.",
    licence: { name: "CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  {
    name: "Candidate discovery feeds (review-gated)",
    use: "GitHub API, Tranco, Common Crawl URL indexes, Cloudflare Radar, and Open Library dumps feed internal candidate discovery and are held from publication until licensing and quality checks pass.",
  },
];

export default function SourcesPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-14">
      <h1 className="text-display-hero text-[#141416] mb-5">Data sources</h1>
      <p className="text-body-lg text-[#42424a] mb-10">
        Imported listings are screened automatically and marked
        &ldquo;Not yet checked&rdquo;. Always confirm details on the official
        website.
      </p>

      <ul className="space-y-3.5">
        {SOURCES.map((source) => (
          <li key={source.name} className="ds-card p-5 sm:p-6">
            <h2 className="text-headline-md text-[#171717] mb-1.5">
              {source.href ? (
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#0D9488] hover:underline transition-colors">
                  {source.name}
                </a>
              ) : (
                source.name
              )}
            </h2>
            <p className="text-body-sm text-[#404040]">{source.use}</p>
            {source.licence && (
              <p className="text-body-sm text-[#737373] mt-1.5">
                Licence:{" "}
                <a href={source.licence.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#171717]">
                  {source.licence.name}
                </a>
              </p>
            )}
          </li>
        ))}
      </ul>

      <p className="text-body-md text-[#42424a] mt-10">
        Found a listing that should be removed?{" "}
        <Link href="/submit" className="underline">
          Tell us
        </Link>
        .
      </p>
    </div>
  );
}
