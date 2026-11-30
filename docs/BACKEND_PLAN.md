# Webora backend plan

Goal: store website data in a database, check it, and show it on the site.

## Status on 30 Nov 2026

Built for **Supabase** (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md)), using its REST API in place of Drizzle:

- Tables and access rules: `supabase/migrations/`; data upload: `supabase/seed.sql`.
- Import: Wikidata plus the Majestic rank, screened by `scripts/data/blocklist.mjs` and a link check, saved to `data/seed/open-listings.json`.
- Reading: `src/server/listings.ts`; API at `/api/suggest`, `/api/listings` and `/api/submissions`.
- Review: done in the Supabase Table Editor.
- Imported listings **are shown before a person has checked them**, labelled "Not yet checked". This relaxes the rule in section 4.

Not built: a review screen of our own, Curlie import, scheduled link checks. The sections below are the original plan; further sources are in [DATA_SOURCES.md](DATA_SOURCES.md).

## 1. Data providers

Licenses read on 29 Nov 2026. The three chosen sources were downloaded to `data/raw/` the same day (not stored in Git); `data/sources.json` records each file's size and checksum. Nothing from them is on the site yet.

| Downloaded file | Checked |
| --- | --- |
| `wikidata/websites.json` | 1,788 websites; 1,240 with a country, 444 of them in our six |
| `majestic/majestic_million.csv` | 1,000,000 domains |
| `curlie/curlie-rdf-all.tar.gz` | 30 files, 648 MB unpacked, no unsafe paths; not unpacked yet |

The Wikidata set covers eight website types (see `scripts/data/fetch-wikidata.mjs`), at most 450 of each. Sports, anime, games, coding and privacy types are not included yet.

| Provider | What it gives | License | Size | Decision |
| --- | --- | --- | --- | --- |
| [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) | Names, official websites, countries, types | CC0 | 500 KB query result | Use first |
| [Curlie](https://curlie.org/docs/en/license.html) | Human-edited categories, titles, descriptions | CC BY 3.0, credit required | 177 MB (`curlie-rdf-all.tar.gz`, dated Feb 2026) | Use for leads |
| [Majestic Million](https://majestic.com/reports/majestic-million) | Popularity by linking sites | CC BY 3.0, credit required | 80 MB CSV, daily | Use for ranking |
| [Tranco](https://tranco-list.eu/) | Combined popularity ranking | No license stated; includes non-commercial source data | 10 MB | Skip |
| [CrUX top lists](https://github.com/zakird/crux-top-lists) | Popularity bands | Repository states none | 9 MB | Skip |
| Files already on disk | Ranking and category lists | Unknown | | Do not publish until the source and license are recorded |

Download links:

- Majestic: `https://downloads.majestic.com/majestic_million.csv`
- Curlie: `https://curlie.org/directory-dl` (redirects to `share.innkube.fim.uni-passau.de`)
- Wikidata: queries to `https://query.wikidata.org/sparql`, within its rate limits and user-agent policy

Before launch, add a "Data sources" page with Curlie's required credit text and a credit for Majestic. Read both providers' terms of use as well as the license; they were not reviewed.

## 2. Recommended stack

- **PostgreSQL**, hosted (for example Neon or Supabase). You create the account.
- **Drizzle ORM** for the schema and migrations.
- **Next.js** server components to read, server actions to write. No separate API server.

SQLite would be simpler locally, but most serverless hosts cannot write to a local file.

## 3. Tables

| Table | Main columns |
| --- | --- |
| `sources` | name, license, credit text, URL, fetched date, file checksum |
| `websites` | domain (unique), URL, name, description, cost, downloads, popularity rank, status, last verified, verified by |
| `source_records` | website, source, original category and title, import date |
| `activities` | slug, title, summary |
| `website_activities` | website, activity |
| `website_countries` | website, country code |
| `website_offers` | website, offer |
| `submissions` | URL, note, status, date |
| `link_checks` | website, date, response, result |

`status` is `candidate`, `verified`, `rejected`, or `stale`. Imports can only create candidates. `source_records` keeps where every fact came from.

## 4. Flow

1. Import a provider file into `source_records`.
2. Merge by domain. Block adult and piracy domains first.
3. Apply the quality rule to create candidates.
4. A reviewer verifies or rejects each candidate.
5. The site shows only verified websites.
6. A monthly job checks links and marks stale listings.

## 5. Changes to the site

- `src/data/places.ts` becomes database queries in one module, so pages have a single place to read from.
- Search currently runs in the browser over every listing. Move it to the server (PostgreSQL full-text search) and keep `parseIntent` to read the sentence.
- Components that import `PLACES` (hero search, result cards) receive results as props instead.
- Cache reads with `'use cache'` and `cacheTag`; after a reviewer publishes, call `updateTag`.

## 6. Security and privacy

- Keep the database address in an environment variable, never in Git.
- Protect the review screen with sign-in.
- Rate-limit submissions and store no personal data unless it is needed.
- Treat imported text as untrusted: escape it, and never run or render it as HTML.

## 7. Build order

| Step | Result |
| --- | --- |
| 1 | Database, tables, and a seed from `places.ts` |
| 2 | Wikidata, Majestic, and Curlie importers |
| 3 | Site reads from the database; search on the server |
| 4 | Review screen and public submissions |
| 5 | Scheduled link checks |
