import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATEGORIES, getWebsitesByCategory } from "@/data/webora-data";
import { openCategoryCounts } from "@/server/listings";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CountryGrid } from "@/components/DiscoveryGrids";
import { DiscoverStrip } from "@/components/DiscoverStrip";
import { FeaturedAICategory } from "@/components/FeaturedAICategory";
import { LandingHero } from "@/components/LandingHero";
import { ProfessionalToolkits } from "@/components/ProfessionalToolkits";

const SECTION_INNER = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11";
const HEADING = "text-display-section text-[#171717] mb-4";

export default async function HomePage() {
  const openCounts = openCategoryCounts();

  const initialAiSlugs = [...getWebsitesByCategory("ai-machine-intelligence")]
    .sort((a, b) => {
      if (a.isTrending !== b.isTrending) return a.isTrending ? -1 : 1;
      return b.curatorScore - a.curatorScore;
    })
    .slice(0, 8)
    .map((t) => t.slug);

  const gridCategories = CATEGORIES.filter((category) => !category.isFeatured);

  return (
    <div className="w-full text-[#171717]">
      <LandingHero />

      <section className={SECTION_INNER}>
        <FeaturedAICategory openAiCount={openCounts["ai-machine-intelligence"] ?? 0} />
      </section>

      <section className="w-full bg-white border-y border-black/[0.06]">
        <div className={SECTION_INNER}>
          <DiscoverStrip excludeSlugs={initialAiSlugs} />
        </div>
      </section>

      <section className={SECTION_INNER}>
        <ProfessionalToolkits />
      </section>

      <section className="w-full bg-white border-y border-black/[0.06]">
        <div className={SECTION_INNER}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-5">
            <h2 className="text-display-section text-[#171717]">
              Websites by category
            </h2>
            <Link
              href="/categories"
              className="group inline-flex items-center gap-1 text-[14px] font-semibold text-[#0D9488] hover:underline"
            >
              Browse all {CATEGORIES.length} categories
              <ArrowRight className="w-4 h-4 arrow-slide" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {gridCategories.map((category, idx) => {
              const count =
                getWebsitesByCategory(category.slug).length +
                (openCounts[category.slug] ?? 0);
              const subs = category.subcategories.slice(1, 4);

              return (
                <li
                  key={category.slug}
                  style={{ "--enter-delay": `${Math.min(idx, 11) * 24}ms` } as React.CSSProperties}
                  className={`animate-card-enter flex h-full flex-col justify-between gap-3 rounded-[20px] border p-4 hover-lift ${
                    category.isFeatured
                      ? "border-[#0D9488]/35 bg-gradient-to-br from-[#F0FDFA]/80 via-white to-[#FFF7ED]/40"
                      : "border-black/[0.075] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <Link
                        href={`/categories/${category.slug}`}
                        className={`w-9 h-9 flex-shrink-0 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center`}
                        aria-label={category.name}
                      >
                        <CategoryIcon icon={category.icon} className="w-4.5 h-4.5" />
                      </Link>
                      {category.isFeatured ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[11.5px] font-semibold text-[#EA580C]">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Priority · {count}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[12px] font-medium text-[#0F766E]">
                          {count > 0 ? count : category.toolCount} sites
                        </span>
                      )}
                    </div>

                    <Link href={`/categories/${category.slug}`} className="group block">
                      <h3 className="text-[15.5px] font-semibold leading-snug text-[#171717] group-hover:text-[#0D9488] transition-colors">
                        {category.name}
                      </h3>
                    </Link>
                  </div>

                  {subs.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/[0.05]">
                      {subs.map((sub) => (
                        <Link
                          key={sub}
                          href={`/categories/${category.slug}?sub=${encodeURIComponent(sub)}`}
                          className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[12px] text-[#52525b] hover:bg-[#CCFBF1] hover:text-[#0F766E] transition-colors truncate max-w-full"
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
        </div>
      </section>

      <section className={SECTION_INNER}>
        <h2 className={HEADING}>Explore by country</h2>
        <CountryGrid />
      </section>
    </div>
  );
}
