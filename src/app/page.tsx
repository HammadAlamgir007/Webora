import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATEGORIES, getWebsitesByCategory } from "@/data/webora-data";
import { PLACES } from "@/data/places";
import type { ActivitySlug } from "@/data/activities";
import { openCategoryCounts, openListings } from "@/server/listings";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ActivityGrid, CountryGrid } from "@/components/DiscoveryGrids";
import { DiscoverStrip } from "@/components/DiscoverStrip";
import { FeaturedAICategory } from "@/components/FeaturedAICategory";
import { FeaturedWebsites } from "@/components/FeaturedWebsites";
import { HomeCollections } from "@/components/HomeCollections";
import { LandingHero } from "@/components/LandingHero";

const EXTRA_PLACE_ACTIVITIES: Record<string, ActivitySlug[]> = {
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["sports", "games", "fun"],
};

const SECTION = "max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-10 sm:py-14 md:py-18";
const HEADING = "text-display-section text-[#141416] mb-5 sm:mb-7";

export default async function HomePage() {
  const [popularPage, openCounts] = await Promise.all([
    openListings({ offset: 0 }),
    Promise.resolve(openCategoryCounts()),
  ]);

  return (
    <div className="w-full text-[#141416]">
      <LandingHero />

      <section className={SECTION}>
        <FeaturedAICategory openAiCount={openCounts["ai-machine-intelligence"] ?? 0} />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <FeaturedWebsites popularSites={popularPage.items.slice(0, 6)} />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <h2 className="text-display-section text-[#141416]">
            Websites by category
          </h2>
          <Link
            href="/categories"
            className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#0D9488] hover:underline"
          >
            Browse all {CATEGORIES.length} categories
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {CATEGORIES.map((category, idx) => {
            const placeActs = EXTRA_PLACE_ACTIVITIES[category.slug] ?? [];
            const extraCurated =
              placeActs.length > 0
                ? PLACES.filter((p) => p.activities.some((a) => placeActs.includes(a))).length
                : 0;
            const count =
              getWebsitesByCategory(category.slug).length +
              extraCurated +
              (openCounts[category.slug] ?? 0);
            const subs = category.subcategories.slice(1, 3);

            return (
              <li
                key={category.slug}
                style={{ "--enter-delay": `${Math.min(idx, 9) * 30}ms` } as React.CSSProperties}
                className={`animate-card-enter flex h-full flex-col justify-between rounded-[20px] border p-4 hover-lift ${
                  category.isFeatured
                    ? "border-[#0D9488]/35 bg-gradient-to-br from-[#F0FDFA]/80 via-white to-[#FFF7ED]/40"
                    : "border-black/[0.07] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Link
                      href={`/categories/${category.slug}`}
                      className={`w-9 h-9 flex-shrink-0 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center`}
                      aria-label={category.name}
                    >
                      <CategoryIcon icon={category.icon} className="w-4 h-4" />
                    </Link>
                    {category.isFeatured ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[10px] font-semibold text-[#EA580C]">
                        <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                        Priority · {count}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[11px] font-medium text-[#0F766E]">
                        {count > 0 ? count : category.toolCount} sites
                      </span>
                    )}
                  </div>

                  <Link href={`/categories/${category.slug}`} className="group block">
                    <h3 className="text-[14px] font-semibold leading-snug text-[#141416] group-hover:text-[#0D9488] transition-colors mb-2.5">
                      {category.name}
                    </h3>
                  </Link>
                </div>

                {subs.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-2 border-t border-black/[0.04]">
                    {subs.map((sub) => (
                      <Link
                        key={sub}
                        href={`/categories/${category.slug}?sub=${encodeURIComponent(sub)}`}
                        className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] text-[#55555e] hover:bg-[#CCFBF1] hover:text-[#0F766E] transition-colors truncate max-w-full"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <DiscoverStrip />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <h2 className={HEADING}>Choose what you want to do</h2>
        <ActivityGrid />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <HomeCollections />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <h2 className={HEADING}>Explore by country</h2>
        <CountryGrid />
      </section>
    </div>
  );
}
