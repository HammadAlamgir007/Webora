import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACTIVITIES, COUNTRIES, getCountry } from "@/data/activities";
import { curatedListings, openListings } from "@/server/listings";
import { ListingHeader, ListingSkeleton } from "@/components/ListingHeader";
import { CountryFlag } from "@/components/CountryFlag";
import { PlaceGrid, UncheckedNote } from "@/components/PlaceCard";
import { OpenListings } from "@/components/OpenListings";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return COUNTRIES.map((country) => ({ code: country.code }));
}

export async function generateMetadata({
  params,
}: PageProps<"/countries/[code]">): Promise<Metadata> {
  const country = getCountry((await params).code);
  if (!country) return { title: "Country not found" };
  const title = `Useful Websites in ${country.name}`;
  const description = `Curated online stores, streaming services, libraries, and regional resources available in ${country.name}.`;
  return {
    title,
    description,
    alternates: { canonical: `/countries/${country.code}` },
    openGraph: {
      title: `${title} · Siftly`,
      description,
      url: `/countries/${country.code}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Siftly`,
      description,
    },
  };
}

async function CountryListing({
  params,
}: {
  params: PageProps<"/countries/[code]">["params"];
}) {
  const country = getCountry((await params).code);
  if (!country) notFound();

  const [curated, open] = await Promise.all([
    curatedListings(),
    openListings({ country: country.code }),
  ]);
  const local = curated.filter((p) => p.countries?.includes(country.code));
  const sections = ACTIVITIES.map((activity) => ({
    activity,
    places: local.filter((p) => p.activities[0] === activity.slug),
  })).filter((section) => section.places.length > 0);
  const otherCountries = COUNTRIES.filter((c) => c.code !== country.code);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Countries", path: "/countries" },
    { name: country.name, path: `/countries/${country.code}` },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Useful Websites in ${country.name}`,
    description: `Curated online resources and regional websites for ${country.name}.`,
    url: absoluteUrl(`/countries/${country.code}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: local.length,
      itemListElement: local.map((place, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: place.name,
        url: place.url,
      })),
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] text-neutral-500 mb-2.5">
        <Link href="/" className="hover:text-[#141416]">
          Home
        </Link>
        <span>/</span>
        <Link href="/countries" className="hover:text-[#141416]">
          Countries
        </Link>
        <span>/</span>
        <span className="text-[#141416] font-medium">{country.name}</span>
      </nav>

      <ListingHeader
        icon={<CountryFlag code={country.code} size="lg" />}
        title={`Websites in ${country.name}`}
        summary={`${local.length} curated and ${open.total} open-data websites verified or recorded for ${country.name}.`}
      >
        <div className="mt-3">
          <UncheckedNote />
        </div>
      </ListingHeader>

      {sections.map(({ activity, places }) => (
        <section key={activity.slug} className="mb-6">
          <h2 className="text-headline-lg text-[#141416] mb-2.5">{activity.title}</h2>
          <PlaceGrid places={places} />
        </section>
      ))}

      <OpenListings key={country.code} initial={open} params={{ country: country.code }} />

      <aside className="mt-8 pt-5 border-t border-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <h2 className="text-headline-md text-[#141416]">
            Explore other countries
          </h2>
          <Link
            href="/do"
            className="text-[13px] font-semibold text-[#0D9488] hover:underline"
          >
            Browse by activity →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {otherCountries.map((other) => (
            <Link
              key={other.code}
              href={`/countries/${other.code}`}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] text-[13px] font-medium text-[#141416] hover:border-[#0D9488]"
            >
              <CountryFlag code={other.code} size="sm" />
              <span>{other.name}</span>
            </Link>
          ))}
        </div>
      </aside>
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
