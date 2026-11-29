import React from "react";
import type { Metadata } from "next";
import { CountryGrid } from "@/components/DiscoveryGrids";
import { ListingHeader } from "@/components/ListingHeader";

export const metadata: Metadata = {
  title: "Explore by country",
  description:
    "Discover online stores, streaming services, bookstores and more by country.",
  alternates: { canonical: "/countries" },
};

export default function CountriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <ListingHeader
        title="Explore by country"
        summary="Find online stores, streaming services, bookstores and sport from around the world. We are starting with six countries."
      />
      <CountryGrid />
    </div>
  );
}
