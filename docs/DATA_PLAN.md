# Webora data plan

Goal: turn downloaded lists of websites into listings people can trust. A listing is published only after a person has checked it.

## 1. What we have

| File | Contents | Decision |
| --- | --- | --- |
| `archive.zip`, `archive (1).zip` | Identical files: 1M domains with a rank, dated 2019-09-26. Includes adult sites and ad networks. | Do not use. Old, and replaced by the newer list. |
| `top-1m.csv` | 1M domains with a rank and a count of linking domains. | Use as a popularity signal only. |
| `archive (2).zip` | `website_classification.csv`: 1,408 rows with a URL, scraped page text, and one of 16 categories. | Use as the source of leads. Never publish the scraped text. |

**Open item:** record where each file was downloaded from and its license before anything built on it goes public.

## 2. What the import produced

| Measure | Count |
| --- | --- |
| Unique domains | 1,335 |
| Blocked (adult) | 16 |
| Dropped: not in the newer ranking | 895 |
| Dropped: new category and outside the top 10,000 | 198 |
| **Review queue** | **226** |
| In categories the site already has | 149 |
| In new categories | 77 |

The queue rule lives in `scripts/data/quality-filter.mjs`: a site must be in the newer ranking, and a site in a new category must also be in its top 10,000.

These are leads, not verified websites. The data does not show whether a site is still online, safe, or useful. Dataset categories are sometimes wrong (for example, `bbc.com` is filed under photography and `reddit.com` under health), so the reviewer must confirm each one.

## 3. Fields: where each one comes from

| Field | Source |
| --- | --- |
| Domain and URL | Dataset; reviewer confirms it is the official site |
| Category | Dataset (coarse); reviewer confirms |
| Popularity rank, linking domains | `top-1m.csv` |
| Name, subcategory, description | Reviewer, in our own words |
| Features, pricing, free plan, platforms | Reviewer, from the official site |
| Best for, alternatives | Reviewer |
| Privacy notes | Reviewer, from the privacy policy |
| Logo or screenshot | Official brand assets, following the brand's terms |
| Status, last verified, reviewer | Reviewer |

## 4. Pipeline

1. **Import** (built): `npm run data:candidates` writes `data/processed/candidates.csv`. It is regenerated every run.
2. **Review** (manual): copy a row to `data/reviewed.csv`, fill in the fields, and set `status` to `verified` or `rejected`. The script never touches this file; commit it.
3. **Publish** (to build): convert only `verified` rows into site data.
4. **Re-check** (to build): test links monthly. Mark a listing `stale` after 90 days without a check.

A row is `verified` only when all of these are true:

- The URL opens over HTTPS and belongs to the named product or organisation.
- The description and pricing were checked on the site itself.
- `last_verified` and `reviewer` are filled in.

## 5. Categories

The site's categories are about tools. The dataset is mostly consumer websites, so these have no home yet: shopping, travel, news, health, food, games, sports, government, community. They are written as `new:<name>` in the queue.

Recommendation: launch with the existing categories and add a new one only once it has about 20 verified listings.

## 6. Targets

1. Verify 100 listings in existing categories, most popular first. The queue holds 149, so this leaves room to reject about one in three.
2. Build the publish step and replace sample counts with real ones.
3. Grow to 500 verified listings. This needs more sources (user submissions and manual research), because the datasets cannot supply that many.

## 7. Fix before launch

- The About page says "4,820 verified entries" and category pages show counts such as 340 tools. The site currently lists 47.
- `src/data/verified-sites.ts` shows dataset records as verified without a check by a person.
