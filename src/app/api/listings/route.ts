import { NextResponse, type NextRequest } from "next/server";
import { ACTIVITIES } from "@/data/activities";
import { CATEGORIES } from "@/data/webora-data";
import { openListings } from "@/server/listings";

/**
 * GET /api/listings?activity=books,movies&category=developer-tooling&country=jp&words=manga&q=...&offset=12
 * A page of imported/local listings, for pagination and search.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const list = (name: string) => (params.get(name) ?? "").split(",").filter(Boolean);

  const wanted = list("activity");
  const activities = ACTIVITIES.map((a) => a.slug).filter((slug) => wanted.includes(slug));
  const category = params.get("category") ?? "";
  const country = params.get("country") ?? "";
  const query = (params.get("q") ?? "").trim().toLowerCase();
  const queryWords = query ? query.split(/\s+/).filter(Boolean).slice(0, 8) : [];
  const words = [...list("words").slice(0, 8), ...queryWords].slice(0, 8);
  const includeCurated = params.get("includeCurated") === "1";
  const offset = Number(params.get("offset") ?? 0);

  if (
    activities.length !== wanted.length ||
    (category && !CATEGORIES.some((c) => c.slug === category)) ||
    (country && !/^[a-z]{2}$/.test(country)) ||
    !Number.isInteger(offset) ||
    offset < 0 ||
    offset > 10_000
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const page = await openListings({
    activities,
    category: category || undefined,
    country: country || undefined,
    words,
    offset,
    includeCurated,
  });
  return NextResponse.json(page);
}
