/**
 * The only module that supplies listings to pages and API routes.
 *
 * Uses Supabase when configured and reachable, merges any un-synced local
 * entries from the repository seed, and falls back seamlessly to local files
 * whenever offline or `USE_LOCAL_DATA=true` is set.
 */
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { ActivitySlug, CountryCode } from "@/data/activities";
import type { Listing, ListingPage } from "@/data/listing";
import { PLACES } from "@/data/places";
import { WEBSITES } from "@/data/webora-data";
import { findPlaces, parseIntent } from "@/lib/intent";
import moderation from "../../data/moderation.json";
import openSeed from "../../data/seed/open-listings.json";
import localIcons from "../data/local-icons.json";
import { supabaseConfig, supabaseRequest } from "./supabase";

const LOCAL_ICONS_BY_DOMAIN = localIcons as Record<string, string>;

export const OPEN_PAGE_SIZE = 24;
const FETCH_SIZE = 1000;

const FIELDS =
  "source,name,domain,url,summary,cost,downloads,offers,activities,countries,status";

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

type Row = Omit<Listing, "cost" | "downloads" | "countries" | "countryNames" | "verified"> & {
  cost?: Listing["cost"] | null;
  downloads?: Listing["downloads"] | null;
  countries?: string[];
  categories?: string[];
  status?: string;
};

const LOCAL_CATEGORIES_BY_DOMAIN = new Map<string, string[]>(
  openSeed.listings.map((item) => [
    item.domain,
    "categories" in item && Array.isArray(item.categories) ? item.categories : [],
  ])
);

function toListing({ cost, downloads, countries = [], status, iconUrl, ...row }: Row): Listing {
  const cleanDomain = row.domain.replace(/^www\./, "").toLowerCase();
  return {
    ...row,
    iconUrl: iconUrl ?? LOCAL_ICONS_BY_DOMAIN[cleanDomain],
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

const CURATED_WEBSITE_DOMAINS = new Set<string>(
  WEBSITES.map((w) => w.domain.replace(/^www\./, "").toLowerCase())
);

function fromFiles(): Row[] {
  const hidden = new Set<string>(moderation.hidden);
  const curated: Row[] = PLACES.map((place) => ({ ...place, source: "webora" }));
  const curatedPlaceDomains = new Set(
    curated.map((p) => p.domain.replace(/^www\./, "").toLowerCase())
  );
  const open: Row[] = [];
  const seenOpen = new Set<string>();
  for (const item of openSeed.listings) {
    const dom = item.domain.replace(/^www\./, "").toLowerCase();
    if (
      hidden.has(item.domain) ||
      curatedPlaceDomains.has(dom) ||
      CURATED_WEBSITE_DOMAINS.has(dom) ||
      seenOpen.has(dom)
    ) {
      continue;
    }
    seenOpen.add(dom);
    open.push({
      source: "wikidata",
      name: item.name,
      domain: item.domain,
      url: item.url,
      summary: item.summary,
      iconUrl: LOCAL_ICONS_BY_DOMAIN[dom],
      offers: [],
      activities: item.activities as ActivitySlug[],
      categories: "categories" in item && Array.isArray(item.categories) ? item.categories : [],
      countries: item.countries,
    });
  }
  return [...curated, ...open];
}

async function loadMergedRows(): Promise<Row[]> {
  const localRows = fromFiles();
  if (!supabaseConfig()) return localRows;

  try {
    const remoteRows = await fromSupabase();
    if (process.env.MERGE_LOCAL_DATA === "false") {
      return remoteRows;
    }
    const seen = new Set(remoteRows.map((r) => `${r.source}:${r.domain}`));
    const extraLocal = localRows.filter((r) => !seen.has(`${r.source}:${r.domain}`));
    return [...remoteRows, ...extraLocal];
  } catch (err) {
    console.warn("Supabase unavailable, serving local repository data:", (err as Error).message);
    return localRows;
  }
}

/** Every visible listing, in display order. Refreshed from the source hourly. */
async function allListings(): Promise<Listing[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("listings");
  const rows = await loadMergedRows();
  return rows.map(toListing);
}

export async function curatedListings(): Promise<Listing[]> {
  return (await allListings()).filter((listing) => listing.source === "webora");
}

export interface OpenFilter {
  activities?: ActivitySlug[];
  category?: string;
  country?: string;
  /** Matched against names, addresses and descriptions. */
  words?: string[];
  offset?: number;
  includeCurated?: boolean;
}

/** A page of imported (or combined local/open) listings, most popular first. */
export async function openListings({
  activities = [],
  category,
  country,
  words = [],
  offset = 0,
  includeCurated = false,
}: OpenFilter): Promise<ListingPage> {
  const matching = (await allListings()).filter((listing) => {
    if (!includeCurated && listing.source !== "wikidata") return false;
    if (activities.length && !listing.activities.some((a) => activities.includes(a))) return false;
    if (category) {
      const cats = LOCAL_CATEGORIES_BY_DOMAIN.get(listing.domain) ?? [];
      if (!cats.includes(category)) return false;
    }
    if (country && !listing.countries?.includes(country)) return false;
    if (!words.length) return true;
    const text = `${listing.name} ${listing.domain} ${listing.summary} ${listing.activities.join(" ")}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return { items: matching.slice(offset, offset + OPEN_PAGE_SIZE), total: matching.length };
}

export function openCategoryCounts(): Record<string, number> {
  const hidden = new Set<string>(moderation.hidden);
  const counts: Record<string, number> = {};
  for (const item of openSeed.listings) {
    if (hidden.has(item.domain)) continue;
    const cats = "categories" in item && Array.isArray(item.categories) ? item.categories : [];
    for (const slug of cats) {
      counts[slug] = (counts[slug] ?? 0) + 1;
    }
  }
  return counts;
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
