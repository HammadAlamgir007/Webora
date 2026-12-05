import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACTIVITIES, getActivity } from "@/data/activities";
import { CATEGORIES } from "@/data/webora-data";
import { curatedListings, openListings } from "@/server/listings";
import { ListingHeader, ListingSkeleton } from "@/components/ListingHeader";
import { PlaceBrowser } from "@/components/PlaceBrowser";
import { UncheckedNote } from "@/components/PlaceCard";
import { OpenListings } from "@/components/OpenListings";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return ACTIVITIES.map((activity) => ({ activity: activity.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/do/[activity]">): Promise<Metadata> {
  const activity = getActivity((await params).activity);
  if (!activity) return { title: "Activity not found" };
  const title = `Best ${activity.title} Websites`;
  return {
    title,
    description: activity.summary,
    alternates: { canonical: `/do/${activity.slug}` },
    openGraph: {
      title: `${title} · Siftly`,
      description: activity.summary,
      url: `/do/${activity.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Siftly`,
      description: activity.summary,
    },
  };
}

async function ActivityListing({
  params,
}: {
  params: PageProps<"/do/[activity]">["params"];
}) {
  const activity = getActivity((await params).activity);
  if (!activity) notFound();

  const [curated, open] = await Promise.all([
    curatedListings(),
    openListings({ activities: [activity.slug] }),
  ]);
  const activityPlaces = curated.filter((p) => p.activities.includes(activity.slug));
  const relatedActivities = ACTIVITIES.filter((a) => a.slug !== activity.slug).slice(0, 4);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Activities", path: "/do" },
    { name: activity.title, path: `/do/${activity.slug}` },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Best ${activity.title} Websites`,
    description: activity.summary,
    url: absoluteUrl(`/do/${activity.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: activityPlaces.length,
      itemListElement: activityPlaces.map((place, index) => ({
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
        <Link href="/do" className="hover:text-[#141416]">
          Activities
        </Link>
        <span>/</span>
        <span className="text-[#141416] font-medium">{activity.title}</span>
      </nav>

      <ListingHeader
        title={`Best ${activity.title} websites`}
        summary={`${activity.summary} Includes ${activityPlaces.length} curated services${
          open.total > 0 ? ` and ${open.total} open-data destinations` : ""
        }.`}
      >
        {activity.notice && (
          <p className="mt-3 text-[13px] text-[#42424a] max-w-2xl">{activity.notice}</p>
        )}
        <div className="mt-2">
          <UncheckedNote />
        </div>
      </ListingHeader>

      <PlaceBrowser
        key={activity.slug}
        places={activityPlaces}
        groupByCountry={activity.slug === "shopping"}
      />

      <OpenListings
        key={`open-${activity.slug}`}
        initial={open}
        params={{ activity: activity.slug }}
      />

      <aside className="mt-8 pt-5 border-t border-black/[0.06] space-y-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <h2 className="text-headline-md text-[#141416]">Related activities</h2>
            <div className="flex items-center gap-3.5 text-[12.5px] font-semibold text-[#0D9488]">
              <Link href="/categories" className="hover:underline">
                Software categories
              </Link>
              <Link href="/collections" className="hover:underline">
                Curated collections →
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {relatedActivities.map((rel) => (
              <li key={rel.slug}>
                <Link
                  href={`/do/${rel.slug}`}
                  className="block rounded-2xl border border-black/[0.07] bg-white p-3 hover-lift"
                >
                  <p className="text-[13.5px] font-semibold text-[#141416] mb-0.5">
                    {rel.title}
                  </p>
                  <p className="text-[11.5px] text-[#55555e] line-clamp-2">
                    {rel.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-[#faf9f7] p-3.5">
          <h2 className="text-[15px] font-semibold text-[#141416] mb-1.5">
            Explore software categories &amp; verification
          </h2>
          <p className="text-[12.5px] text-[#42424a] mb-2.5">
            Looking for dedicated software tools instead of web services? Browse
            Siftly&apos;s evaluated categories or review our source methodology.
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[12px] font-medium text-[#141416] hover:border-[#0D9488]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function ActivityPage({ params }: PageProps<"/do/[activity]">) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ActivityListing params={params} />
    </Suspense>
  );
}
