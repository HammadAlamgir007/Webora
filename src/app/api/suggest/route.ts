import { NextResponse, type NextRequest } from "next/server";
import { searchListings } from "@/server/listings";

/** GET /api/suggest?q=read+books : up to five websites for the search box. */
export async function GET(request: NextRequest) {
  const text = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 200);
  if (!text) return NextResponse.json({ suggestions: [] });

  const { curated, open } = await searchListings(text);
  const suggestions = [...curated.local, ...curated.international, ...open.items]
    .slice(0, 5)
    .map(({ name, domain, url }) => ({ name, domain, url }));
  return NextResponse.json({ suggestions });
}
