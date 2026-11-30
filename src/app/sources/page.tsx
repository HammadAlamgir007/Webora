import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data sources",
  description: "Where Webora's website listings come from, and their licences.",
  alternates: { canonical: "/sources" },
};

const SOURCES = [
  {
    name: "Webora's curated list",
    use: "Websites chosen by us. Details are a first draft until checked on each site.",
  },
  {
    name: "Wikidata",
    href: "https://www.wikidata.org/",
    use: "Names, descriptions, official addresses and countries of imported websites.",
    licence: { name: "CC0 1.0", href: "https://creativecommons.org/publicdomain/zero/1.0/" },
  },
  {
    name: "Majestic Million",
    href: "https://majestic.com/reports/majestic-million",
    use: "Popularity rank, used to order imported websites. Data © Majestic.",
    licence: { name: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" },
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

      <ul className="space-y-3">
        {SOURCES.map((source) => (
          <li key={source.name} className="rounded-[20px] border border-black/[0.07] bg-white p-5">
            <h2 className="text-headline-md text-[#141416] mb-1">
              {source.href ? (
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {source.name}
                </a>
              ) : (
                source.name
              )}
            </h2>
            <p className="text-body-sm text-[#42424a]">{source.use}</p>
            {source.licence && (
              <p className="text-body-sm text-[#71717a] mt-1">
                Licence:{" "}
                <a href={source.licence.href} target="_blank" rel="noopener noreferrer" className="underline">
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
