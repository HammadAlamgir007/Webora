import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACTIVITIES, getActivity } from "@/data/activities";
import { curatedListings, openListings } from "@/server/listings";
import { ListingHeader, ListingSkeleton } from "@/components/ListingHeader";
import { PlaceBrowser } from "@/components/PlaceBrowser";
import { UncheckedNote } from "@/components/PlaceCard";
import { OpenListings } from "@/components/OpenListings";

export function generateStaticParams() {
  return ACTIVITIES.map((activity) => ({ activity: activity.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/do/[activity]">): Promise<Metadata> {
  const activity = getActivity((await params).activity);
  if (!activity) return { title: "Activity not found" };
  return {
    title: `${activity.title} websites`,
    description: activity.summary,
    alternates: { canonical: `/do/${activity.slug}` },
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

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <ListingHeader
        title={activity.title}
        summary={activity.summary}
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
        places={curated.filter((p) => p.activities.includes(activity.slug))}
        groupByCountry={activity.slug === "shopping"}
      />
      <OpenListings
        key={`open-${activity.slug}`}
        initial={open}
        params={{ activity: activity.slug }}
      />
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
