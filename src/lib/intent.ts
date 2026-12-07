/** Turns a sentence like "free books in Japan" into places to visit. */
import { ACTIVITIES, COUNTRIES, type ActivitySlug, type CountryCode } from "@/data/activities";
import type { Listing } from "@/data/listing";

export interface Intent {
  activities: ActivitySlug[];
  country: CountryCode | null;
  freeOnly: boolean;
  wantsDownload: boolean;
  noInstall: boolean;
  /** Meaningful words left in the sentence. */
  words: string[];
}

export interface PlaceResults {
  /** Places for the chosen country, or every match when none was named. */
  local: Listing[];
  /** International places, only filled when a country was named. */
  international: Listing[];
  /** Conditions skipped because nothing satisfied them. */
  skipped: string[];
}

const SHORT_TERMS = new Set(["ai", "tv", "ui", "os", "3d", "js", "go", "db", "qa", "sql", "css", "xml", "api"]);

const FILLER = new Set(
  ("i am me my we want need to a an the some any find show for in on of and or with without " +
    "from where how can online website websites site sites platform platforms best new " +
    "free download downloading install installing no web something").split(" ")
);

/** "book" matches "books" and "bookstores"; short words must match exactly. */
const matches = (word: string, keyword: string) =>
  word === keyword ||
  word === `${keyword}s` ||
  (keyword.length >= 4 && word.startsWith(keyword));

export function parseIntent(query: string): Intent {
  const text = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const words = text ? text.split(" ") : [];

  // A clear word is worth three hints. The highest score wins; ties all count.
  const scores = ACTIVITIES.map(({ slug, strong, weak }) => ({
    slug,
    score: words.reduce((sum, word) => {
      if (strong.some((k) => matches(word, k))) return sum + 3;
      return weak.some((k) => matches(word, k)) ? sum + 1 : sum;
    }, 0),
  }));
  const best = Math.max(0, ...scores.map((s) => s.score));
  const activities = best ? scores.filter((s) => s.score === best).map((s) => s.slug) : [];

  const padded = ` ${text} `;
  const mentions = (names: string[]) => names.some((n) => padded.includes(` ${n} `));
  const country = COUNTRIES.find(
    (c) =>
      mentions(c.names) || (!activities.includes("learning") && mentions(c.adjectives))
  );

  const noInstall =
    /\b(without|no) (download|downloading|install|installing)\b|\bin (the |your )?browser\b/.test(text);

  return {
    activities,
    country: country?.code ?? null,
    freeOnly: /\bfree\b/.test(text),
    noInstall,
    wantsDownload: !noInstall && /\bdownload/.test(text),
    words: words.filter((w) => (w.length > 2 || SHORT_TERMS.has(w)) && !FILLER.has(w)),
  };
}

/** How many of the visitor's words describe this place. */
function relevance(place: Listing, words: string[]) {
  const text = [place.name, place.domain, ...place.offers].join(" ").toLowerCase();
  return words.filter((w) => text.includes(w.replace(/s$/, ""))).length;
}

/** Picks and orders the places in `all` that answer the visitor. */
export function findPlaces(intent: Intent, all: Listing[]): PlaceResults {
  const { activities, country, words } = intent;
  const inActivity = (p: Listing) => p.activities.some((a) => activities.includes(a));

  let pool: Listing[];
  if (activities.length) pool = all.filter(inActivity);
  else if (country) pool = all.filter((p) => p.countries?.includes(country));
  else pool = all.filter((p) => relevance(p, words) > 0);

  if (country) pool = pool.filter((p) => !p.countries || p.countries.includes(country));

  const skipped: string[] = [];
  const narrow = (wanted: boolean, test: (p: Listing) => boolean, label: string) => {
    if (!wanted || pool.length === 0) return;
    const next = pool.filter(test);
    if (next.length) pool = next;
    else skipped.push(label);
  };
  narrow(intent.freeOnly, (p) => p.cost !== "Paid", "free");
  narrow(intent.noInstall, (p) => p.offers.includes("In browser"), "no installing");
  narrow(intent.wantsDownload, (p) => Boolean(p.downloads), "downloads");

  const score = (p: Listing) =>
    relevance(p, words) + p.activities.filter((a) => activities.includes(a)).length;
  pool = [...pool].sort(
    (a, b) => score(b) - score(a) || Number(Boolean(b.verified)) - Number(Boolean(a.verified))
  );

  return {
    local: country ? pool.filter((p) => p.countries) : pool,
    international: country ? pool.filter((p) => !p.countries) : [],
    skipped,
  };
}
