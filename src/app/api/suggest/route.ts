import { NextResponse, type NextRequest } from "next/server";
import { searchWebsites } from "@/data/webora-data";
import { searchListings } from "@/server/listings";

interface SuggestResult {
  name: string;
  domain: string;
  url: string;
  internal?: boolean;
  meta?: string;
}

/** GET /api/suggest?q=read+books : up to eight deduplicated websites for the search box. */
export async function GET(request: NextRequest) {
  const text = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 200);
  if (!text) return NextResponse.json({ suggestions: [] });

  const seenDomains = new Set<string>();
  const suggestions: SuggestResult[] = [];

  const pushUnique = (item: SuggestResult) => {
    const key = item.domain.replace(/^www\./, "").toLowerCase();
    if (!key || seenDomains.has(key)) return;
    seenDomains.add(key);
    suggestions.push(item);
  };

  for (const site of searchWebsites(text).slice(0, 5)) {
    pushUnique({
      name: site.name,
      domain: site.domain,
      url: `/website/${site.slug}`,
      internal: true,
      meta: `${site.categoryName} · ${site.pricingBadge}`,
    });
  }

  const { curated, open } = await searchListings(text);
  for (const place of [...curated.local, ...curated.international, ...open.items]) {
    if (suggestions.length >= 8) break;
    pushUnique({
      name: place.name,
      domain: place.domain,
      url: place.url,
      meta: place.cost,
    });
  }

  return NextResponse.json({ suggestions: suggestions.slice(0, 8) });
}
