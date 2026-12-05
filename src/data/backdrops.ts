/**
 * Plain abstract background images. This is original artwork kept in
 * public/assets/backgrounds, so there is nothing to license or hotlink.
 */
import { getActivity } from "./activities";

export const BACKDROPS = {
  sky: "/assets/backgrounds/sky.svg",
  peach: "/assets/backgrounds/peach.svg",
  sage: "/assets/backgrounds/sage.svg",
  lilac: "/assets/backgrounds/lilac.svg",
  sand: "/assets/backgrounds/sand.svg",
  /** Dark. Only use it behind white text. */
  ink: "/assets/backgrounds/ink.svg",
} as const;

export type BackdropName = keyof typeof BACKDROPS;

const PAGE_BACKDROPS: Record<string, BackdropName> = {
  "/": "sky",
  "/about": "peach",
  "/categories": "sage",
  "/collections": "lilac",
  "/compare": "sand",
  "/countries": "sage",
  "/directory": "sand",
  "/do": "sky",
  "/phases": "lilac",
  "/professions": "sage",
  "/search": "sky",
  "/submit": "peach",
  "/utilities": "sage",
};

const CATEGORY_BACKDROPS: Record<string, BackdropName> = {
  "ai-machine-intelligence": "lilac",
  "developer-tooling": "sky",
  "design-typography": "peach",
  "productivity-focus": "sage",
  "media-video-production": "peach",
  "documents-knowledge": "sand",
  "business-ledger": "sand",
  "privacy-encryption": "sage",
  "everyday-micro-utilities": "sky",
  "education-learning": "lilac",
};

/** Used on category page headers and on the homepage tool cards. */
export function backdropForCategory(slug: string): BackdropName {
  return CATEGORY_BACKDROPS[slug] ?? "sky";
}

export function backdropForPath(pathname: string): BackdropName {
  const [, section, slug] = pathname.split("/");
  if (section === "categories" && slug) return backdropForCategory(slug);
  if (section === "do" && slug) return getActivity(slug)?.backdrop ?? "sky";
  if (section === "countries") return "sage";
  if (section === "professions") return "sage";
  return PAGE_BACKDROPS[pathname] ?? "sky";
}
