import React from "react";
import type { Metadata } from "next";
import { CountryGrid } from "@/components/DiscoveryGrids";
import { ListingHeader } from "@/components/ListingHeader";

export const metadata: Metadata = {
  title: "Explore Websites by Country",
  description:
    "Discover regional online stores, streaming services, bookstores, and digital platforms by country.",
  alternates: { canonical: "/countries" },
  openGraph: {
    title: "Explore Websites by Country · Siftly",
    description:
      "Curated online stores, streaming platforms, and services grouped by country.",
    url: "/countries",
  },
};

export default function CountriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-6">
      <ListingHeader
        title="Explore by country"
        summary="Find online stores, streaming services, bookstores and sport from around the world. We are starting with six countries."
      />
      <CountryGrid />
    </div>
  );
}
