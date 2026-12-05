import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ACTIVITIES } from "@/data/activities";
import { CATEGORIES, getWebsitesByCategory } from "@/data/webora-data";
import { PLACES } from "@/data/places";
import type { ActivitySlug } from "@/data/activities";
import { openCategoryCounts, openListings } from "@/server/listings";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CountryGrid } from "@/components/DiscoveryGrids";
import { DiscoverStrip } from "@/components/DiscoverStrip";
import { FeaturedAICategory } from "@/components/FeaturedAICategory";
import { FEATURED_SLUGS, FeaturedWebsites } from "@/components/FeaturedWebsites";
import { HomeCollections } from "@/components/HomeCollections";
import { LandingHero } from "@/components/LandingHero";
import { ProfessionalToolkits } from "@/components/ProfessionalToolkits";
import { HomeValueBanner, ValueBenefitStrip } from "@/components/ValueBenefits";

const EXTRA_PLACE_ACTIVITIES: Record<string, ActivitySlug[]> = {
  "shopping-commerce": ["shopping"],
  "news-games-sports": ["sports", "games", "fun"],
};

const SECTION = "max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-5 sm:py-7";
const HEADING = "text-display-section text-[#141416] mb-3.5";

export default async function HomePage() {
  const [popularPage, openCounts] = await Promise.all([
    openListings({ offset: 0 }),
    Promise.resolve(openCategoryCounts()),
  ]);

  const initialAiSlugs = [...getWebsitesByCategory("ai-machine-intelligence")]
    .sort((a, b) => {
      if (a.isTrending !== b.isTrending) return a.isTrending ? -1 : 1;
      return b.curatorScore - a.curatorScore;
    })
    .slice(0, 8)
    .map((t) => t.slug);

  const discoverExcludedSlugs = Array.from(new Set([...initialAiSlugs, ...FEATURED_SLUGS]));
  // AI Tools has its own dedicated FeaturedAICategory hub right above; avoid repeating it in the grid.
  const gridCategories = CATEGORIES.filter((category) => !category.isFeatured);

  return (
    <div className="w-full text-[#141416]">
      <LandingHero />

      <ValueBenefitStrip />

      <section className={SECTION}>
        <FeaturedAICategory openAiCount={openCounts["ai-machine-intelligence"] ?? 0} />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <ProfessionalToolkits />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <FeaturedWebsites popularSites={popularPage.items.slice(0, 6)} />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-3.5">
          <h2 className="text-display-section text-[#141416]">
            Websites by category
          </h2>
          <Link
            href="/categories"
            className="group inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0D9488] hover:underline"
          >
            Browse all {CATEGORIES.length} categories
            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {gridCategories.map((category, idx) => {
            const placeActs = EXTRA_PLACE_ACTIVITIES[category.slug] ?? [];
            const extraCurated =
              placeActs.length > 0
                ? PLACES.filter((p) => p.activities.some((a) => placeActs.includes(a))).length
                : 0;
            const count =
              getWebsitesByCategory(category.slug).length +
              extraCurated +
              (openCounts[category.slug] ?? 0);
            const subs = category.subcategories.slice(1, 4);

            return (
              <li
                key={category.slug}
                style={{ "--enter-delay": `${Math.min(idx, 11) * 24}ms` } as React.CSSProperties}
                className={`animate-card-enter flex h-full flex-col justify-between gap-2 rounded-2xl border p-3 hover-lift ${category.isFeatured
                    ? "border-[#0D9488]/35 bg-gradient-to-br from-[#F0FDFA]/80 via-white to-[#FFF7ED]/40"
                    : "border-black/[0.07] bg-white"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Link
                      href={`/categories/${category.slug}`}
                      className={`w-8 h-8 flex-shrink-0 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center`}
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
                      <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[10.5px] font-medium text-[#0F766E]">
                        {count > 0 ? count : category.toolCount} sites
                      </span>
                    )}
                  </div>

                  <Link href={`/categories/${category.slug}`} className="group block">
                    <h3 className="text-[13.5px] font-semibold leading-snug text-[#141416] group-hover:text-[#0D9488] transition-colors">
                      {category.name}
                    </h3>
                  </Link>
                </div>

                {subs.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1.5 border-t border-black/[0.04]">
                    {subs.map((sub) => (
                      <Link
                        key={sub}
                        href={`/categories/${category.slug}?sub=${encodeURIComponent(sub)}`}
                        className="px-1.5 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] text-[#55555e] hover:bg-[#CCFBF1] hover:text-[#0F766E] transition-colors truncate max-w-full"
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

        <div className="mt-4 pt-3.5 border-t border-black/[0.05] flex flex-wrap items-center gap-1.5">
          <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#71717a] mr-1">
            By task:
          </span>
          {ACTIVITIES.map((activity) => (
            <Link
              key={activity.slug}
              href={`/do/${activity.slug}`}
              data-sound="key"
              className="apple-press px-2.5 py-0.5 rounded-full bg-white border border-black/[0.08] text-[11.5px] font-medium text-[#42424a] hover:border-[#0D9488] hover:text-[#0F766E] transition-colors"
            >
              {activity.title}
            </Link>
          ))}
        </div>
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <DiscoverStrip excludeSlugs={discoverExcludedSlugs} />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <HomeCollections />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <h2 className={HEADING}>Explore by country</h2>
        <CountryGrid />
      </section>

      <HomeValueBanner />
    </div>
  );
}
