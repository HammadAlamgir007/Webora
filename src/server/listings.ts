/**
 * The only module that supplies listings to pages and API routes.
 *
 * With SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY set, listings come from
 * Supabase. Without them, they come from the files in this repository.
 */
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { ActivitySlug, CountryCode } from "@/data/activities";
import type { Listing, ListingPage } from "@/data/listing";
import { PLACES } from "@/data/places";
import { findPlaces, parseIntent } from "@/lib/intent";
import moderation from "../../data/moderation.json";
import openSeed from "../../data/seed/open-listings.json";
import { supabaseConfig, supabaseRequest } from "./supabase";

export const OPEN_PAGE_SIZE = 12;
const FETCH_SIZE = 1000;

const FIELDS =
  "source,name,domain,url,summary,cost,downloads,offers,activities,countries,status";

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

type Row = Omit<Listing, "cost" | "downloads" | "countries" | "countryNames" | "verified"> & {
  cost?: Listing["cost"] | null;
  downloads?: Listing["downloads"] | null;
  countries?: string[];
  status?: string;
};

function toListing({ cost, downloads, countries = [], status, ...row }: Row): Listing {
  return {
    ...row,
    cost: cost ?? undefined,
    downloads: downloads ?? undefined,
    verified: status === "verified",
    ...(countries.length && {
      countries,
      countryNames: countries.map((code) =>
        /^[a-z]{2}$/.test(code) ? (regionNames.of(code.toUpperCase()) ?? code) : code
      ),
    }),
  };
}

/** Reads every visible listing; Supabase returns at most 1,000 per request. */
async function fromSupabase(): Promise<Row[]> {
  const rows: Row[] = [];
  for (let offset = 0; ; offset += FETCH_SIZE) {
    const response = await supabaseRequest(
      `listings?select=${FIELDS}&order=position.asc,id.asc&limit=${FETCH_SIZE}&offset=${offset}`
    );
    if (!response.ok) {
      throw new Error(`Supabase answered ${response.status} while reading listings`);
    }
    const page: Row[] = await response.json();
    rows.push(...page);
    if (page.length < FETCH_SIZE) return rows;
  }
}

function fromFiles(): Row[] {
  const hidden = new Set<string>(moderation.hidden);
  const curated: Row[] = PLACES.map((place) => ({ ...place, source: "webora" }));
  const open: Row[] = openSeed.listings.map(({ name, domain, url, summary, activities, countries }) => ({
    source: "wikidata",
    name,
    domain,
    url,
    summary,
    offers: [],
    activities: activities as ActivitySlug[],
    countries,
  }));
  return [...curated, ...open].filter((row) => !hidden.has(row.domain));
}

/** Every visible listing, in display order. Refreshed from the source hourly. */
async function allListings(): Promise<Listing[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("listings");
  const rows = supabaseConfig() ? await fromSupabase() : fromFiles();
  return rows.map(toListing);
}

export async function curatedListings(): Promise<Listing[]> {
  return (await allListings()).filter((listing) => listing.source === "webora");
}

export interface OpenFilter {
  activities?: ActivitySlug[];
  country?: string;
  /** Matched against names, addresses and descriptions. */
  words?: string[];
  offset?: number;
}

/** A page of imported listings, most popular first. */
export async function openListings({
  activities = [],
  country,
  words = [],
  offset = 0,
}: OpenFilter): Promise<ListingPage> {
  const matching = (await allListings()).filter((listing) => {
    if (listing.source !== "wikidata") return false;
    if (activities.length && !listing.activities.some((a) => activities.includes(a))) return false;
    if (country && !listing.countries?.includes(country)) return false;
    if (!words.length) return true;
    const text = `${listing.name} ${listing.domain} ${listing.summary}`.toLowerCase();
    return words.some((word) => text.includes(word));
  });
  return { items: matching.slice(offset, offset + OPEN_PAGE_SIZE), total: matching.length };
}

export async function listingStats() {
  const listings = await allListings();
  const byActivity: Partial<Record<ActivitySlug, number>> = {};
  const byCountry: Partial<Record<CountryCode, number>> = {};
  for (const listing of listings) {
    for (const activity of listing.activities) {
      byActivity[activity] = (byActivity[activity] ?? 0) + 1;
    }
    for (const code of (listing.countries ?? []) as CountryCode[]) {
      byCountry[code] = (byCountry[code] ?? 0) + 1;
    }
  }
  return { total: listings.length, byActivity, byCountry };
}

/** Answers a sentence such as "find online stores in Japan". */
export async function searchListings(text: string) {
  const intent = parseIntent(text);
  const curated = findPlaces(intent, await curatedListings());
  const hasTopic = intent.activities.length > 0 || intent.country !== null;

  const openFilter: OpenFilter = {
    activities: intent.activities,
    country: intent.country ?? undefined,
    words: hasTopic ? [] : intent.words,
  };
  const open: ListingPage =
    hasTopic || intent.words.length ? await openListings(openFilter) : { items: [], total: 0 };

  return { intent, curated, open, openFilter };
}
