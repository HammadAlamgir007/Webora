import type { ActivitySlug } from "./activities";
import type { Cost, Place } from "./places";

/** A website as the pages show it, whether curated or imported. */
export interface Listing {
  /** "webora" is our curated list; "wikidata" is imported and unchecked. */
  source: "webora" | "wikidata";
  /** Set when a person has checked the listing in Supabase. */
  verified?: boolean;
  name: string;
  domain: string;
  url: string;
  summary: string;
  iconUrl?: string;
  cost?: Cost;
  downloads?: Place["downloads"];
  offers: string[];
  activities: ActivitySlug[];
  /** Two-letter country codes. Missing means no particular country is recorded. */
  countries?: string[];
  /** Country names in the same order, worked out on the server. */
  countryNames?: string[];
}

export interface ListingPage {
  items: Listing[];
  total: number;
}
