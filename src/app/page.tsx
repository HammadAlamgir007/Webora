import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/webora-data";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ActivityGrid, CountryGrid } from "@/components/DiscoveryGrids";
import { LandingHero } from "@/components/LandingHero";

const SECTION = "max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20";
const HEADING = "text-display-section text-[#141416] mb-7";

export default function HomePage() {
  return (
    <div className="w-full text-[#141416]">
      <LandingHero />

      <section className={SECTION}>
        <h2 className={HEADING}>Choose what you want to do</h2>
        <ActivityGrid />
      </section>

      <section className={`${SECTION} !pt-0`}>
        <h2 className={HEADING}>Explore by country</h2>
        <CountryGrid />
      </section>

      <section className={`${SECTION} border-t border-black/[0.06]`}>
        <h2 className={HEADING}>Software by category</h2>
        <ul className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/categories/${category.slug}`}
                className="flex h-full items-center gap-3 rounded-[18px] border border-black/[0.07] bg-white p-4 hover-lift"
              >
                <span className={`w-9 h-9 flex-shrink-0 rounded-xl ${category.accentBg} ${category.accentText} flex items-center justify-center`}>
                  <CategoryIcon icon={category.icon} className="w-4 h-4" />
                </span>
                <span className="text-[14px] font-semibold leading-snug">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
