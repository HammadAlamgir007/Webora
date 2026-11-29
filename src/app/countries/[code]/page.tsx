import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACTIVITIES, COUNTRIES, getCountry } from "@/data/activities";
import { placesForCountry } from "@/data/places";
import { ListingHeader, ListingSkeleton } from "@/components/ListingHeader";
import { PlaceGrid, UncheckedNote } from "@/components/PlaceCard";

export function generateStaticParams() {
  return COUNTRIES.map((country) => ({ code: country.code }));
}

export async function generateMetadata({
  params,
}: PageProps<"/countries/[code]">): Promise<Metadata> {
  const country = getCountry((await params).code);
  if (!country) return { title: "Country not found" };
  return {
    title: `Websites in ${country.name}`,
    description: `Online stores, streaming, books and more in ${country.name}.`,
    alternates: { canonical: `/countries/${country.code}` },
  };
}

async function CountryListing({
  params,
}: {
  params: PageProps<"/countries/[code]">["params"];
}) {
  const country = getCountry((await params).code);
  if (!country) notFound();

  const local = placesForCountry(country.code);
  // Each place is shown once, under its first activity.
  const sections = ACTIVITIES.map((activity) => ({
    activity,
    places: local.filter((p) => p.activities[0] === activity.slug),
  })).filter((section) => section.places.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <ListingHeader
        title={country.name}
        summary={`${local.length} websites based in or made for ${country.name}.`}
      >
        <div className="mt-3">
          <UncheckedNote />
        </div>
      </ListingHeader>
      {sections.map(({ activity, places }) => (
        <section key={activity.slug} className="mb-10">
          <h2 className="text-headline-lg text-[#141416] mb-4">{activity.title}</h2>
          <PlaceGrid places={places} />
        </section>
      ))}
    </div>
  );
}

export default function CountryPage({ params }: PageProps<"/countries/[code]">) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <CountryListing params={params} />
    </Suspense>
  );
}
