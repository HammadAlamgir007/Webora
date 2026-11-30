import { NextResponse, type NextRequest } from "next/server";
import { ACTIVITIES } from "@/data/activities";
import { openListings } from "@/server/listings";

/**
 * GET /api/listings?activity=books,movies&country=jp&words=manga&offset=12
 * A page of imported listings, for the "Show more" button.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const list = (name: string) => (params.get(name) ?? "").split(",").filter(Boolean);

  const wanted = list("activity");
  const activities = ACTIVITIES.map((a) => a.slug).filter((slug) => wanted.includes(slug));
  const country = params.get("country") ?? "";
  const offset = Number(params.get("offset") ?? 0);

  if (
    activities.length !== wanted.length ||
    (country && !/^[a-z]{2}$/.test(country)) ||
    !Number.isInteger(offset) ||
    offset < 0 ||
    offset > 10_000
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const page = await openListings({
    activities,
    country: country || undefined,
    words: list("words").slice(0, 8),
    offset,
  });
  return NextResponse.json(page);
}
