import { NextResponse, type NextRequest } from "next/server";
import { ACTIVITIES } from "@/data/activities";
import { CATEGORIES } from "@/data/webora-data";
import { parseIntent } from "@/lib/intent";
import { openListings } from "@/server/listings";

/**
 * GET /api/listings?activity=books,movies&category=developer-tooling&country=jp&words=manga&q=...&offset=12
 * A page of imported/local listings, for pagination and search.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const list = (name: string) => (params.get(name) ?? "").split(",").filter(Boolean);

  const wanted = list("activity");
  const explicitActivities = ACTIVITIES.map((a) => a.slug).filter((slug) =>
    wanted.includes(slug)
  );
  const category = params.get("category") ?? "";
  const explicitCountry = params.get("country") ?? "";
  const query = (params.get("q") ?? "").trim();
  const intent = query ? parseIntent(query) : null;

  const activities =
    explicitActivities.length > 0
      ? explicitActivities
      : (intent?.activities ?? []);
  const country = explicitCountry || intent?.country || "";
  const words = [
    ...list("words").slice(0, 8),
    ...(intent?.words ?? []),
  ].slice(0, 8);
  const includeCurated = params.get("includeCurated") === "1";
  const offset = Number(params.get("offset") ?? 0);

  if (
    wanted.length !== explicitActivities.length ||
    (category && !CATEGORIES.some((c) => c.slug === category)) ||
    (explicitCountry && !/^[a-z]{2}$/.test(explicitCountry)) ||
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
