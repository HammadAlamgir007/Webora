# Plan for downloading website data

Goal: more listings per activity and country, from sources whose licences allow a public, money-making site. Licences were checked on 29 and 30 Nov 2026 unless marked "not checked".

## Sources

| Order | Source | Adds | Licence and duty | Size | How often |
| --- | --- | --- | --- | --- | --- |
| Done | Wikidata, 8 website types | 414 listings | CC0 | 0.5 MB | Monthly |
| 1 | Wikidata, more types and our six countries | Sport, games, anime, coding and privacy sites; local shops | CC0 | A few MB (estimate) | Monthly |
| 2 | [Curlie](https://curlie.org/docs/en/license.html) (downloaded, not unpacked) | Categorised sites with descriptions | CC BY 3.0, required credit text | 177 MB packed, 648 MB unpacked | Quarterly |
| Done | [Majestic Million](https://majestic.com/reports/majestic-million) | Popularity order | CC BY 3.0, credit | 80 MB | Monthly |
| 3 | [public-apis](https://github.com/public-apis/public-apis) | Developer APIs for the coding activity | MIT, keep the notice | Small (not measured) | Quarterly |
| 4 | Visitor suggestions | Sites people actually want | Ours, with consent | | Weekly review |
| Decide first | [OpenStreetMap](https://www.openstreetmap.org/copyright) | Local shops with websites, by country | ODbL: credit, and a published database built from it must be shared under ODbL | Large | Quarterly |

## Not used

| Source | Reason |
| --- | --- |
| [Product Hunt API](https://www.producthunt.com/v2/docs) | No commercial use without their permission |
| Tranco ranking | No licence stated; includes non-commercial source data |
| CrUX top lists mirror | Repository states no licence |
| F-Droid, "awesome" lists | Licence not checked |
| The lists first downloaded to this folder | Source and licence unknown |
| Copying other directories or search results | Against most sites' terms |

## Steps for every source

1. **Download** into `data/raw/<source>/`, over HTTPS.
2. **Record** file, size, checksum, date and licence in `data/sources.json`.
3. **Convert** to one shape: name, address, summary, activities, countries.
4. **Screen** with `scripts/data/blocklist.mjs` (adult, piracy, closed services).
5. **Check** that each link answers, and drop duplicates by domain.
6. **Review** the new domain names by eye before publishing.
7. **Upload** with `npm run supabase:seed`, then run the SQL in Supabase.
8. **Credit** the source on the `/sources` page.

## Schedule

| When | Work | Result |
| --- | --- | --- |
| Week 1 | Source 1: extend `fetch-wikidata.mjs` | Every activity has imported listings |
| Week 2 | Source 2: unpack Curlie, map English categories to activities | Largest gain in listings |
| Week 3 | Source 3 and a monthly refresh job | Data stays current |
| Ongoing | Review suggestions; mark popular listings `verified` | Trust |

Targets to measure: at least 20 listings per activity, and 50 per country, with dead links under 2%.

## Commands today

```
npm run data:wikidata
npm run data:import
npm run supabase:seed
```

The Majestic file is downloaded by hand from `https://downloads.majestic.com/majestic_million.csv` into `data/raw/majestic/`.
