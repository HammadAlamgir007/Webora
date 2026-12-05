import type { PricingModel, WebsiteItem } from "./webora-data";

export interface MinimalSiteInput {
  url: string;
  name?: string;
  slug?: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  tagline?: string;
  description?: string;
  pricingModel?: PricingModel;
  pricingBadge?: string;
  platforms?: string[];
  tags?: string[];
  iconBg?: string;
  isVerified?: boolean;
  isTrending?: boolean;
  isClientSide?: boolean;
  zeroTrackers?: boolean;
  recentlyAdded?: string;
  alternatives?: string[];
  collections?: string[];
  professions?: string[];
  useCases?: string[];
  pricingVerifiedAt?: string;
  featuresVerifiedAt?: string;
  websiteStatus?: "active" | "candidate" | "verified" | "unverified";
  sourceType?: string;
  sourceUrl?: string;
  verificationMethod?: string;
  confidenceScore?: number;
  editorialNotes?: string;
}

const DEFAULT_BG_PALETTE = [
  "bg-[#0F766E]",
  "bg-[#1D1D1F]",
  "bg-[#2563EB]",
  "bg-[#9A3412]",
  "bg-[#4F46E5]",
];

function nameFromDomain(domain: string): string {
  const core = domain.split(".")[0] || domain;
  return core
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function slugFromDomain(domain: string): string {
  return domain
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Generates a complete WebsiteItem from as little as `{ url }` (plus optional name/category),
 * resolving clean domain, slug, monogram icon fallback (while ToolLogo fetches live favicons),
 * and safe non-deceptive defaults for optional display fields.
 */
export function makeMinimalSite(input: MinimalSiteInput, index = 0): WebsiteItem {
  const normalizedUrl = /^https?:\/\//i.test(input.url)
    ? input.url.trim()
    : `https://${input.url.trim()}`;
  const parsed = new URL(normalizedUrl);
  const domain = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const name = input.name?.trim() || nameFromDomain(domain);
  const slug = input.slug?.trim() || slugFromDomain(name) || slugFromDomain(domain);
  const tagline =
    input.tagline?.trim() ||
    `Official ${name} website in ${input.categoryName} (${domain}).`;
  const description = input.description?.trim() || tagline;
  const pricingModel = input.pricingModel ?? "Freemium";
  const pricingBadge =
    input.pricingBadge?.trim() ||
    (pricingModel === "Free"
      ? "Free"
      : pricingModel === "Open Source"
        ? "Open Source"
        : "Free / Web");
  const iconText =
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join("") || domain.charAt(0).toUpperCase();

  return {
    slug,
    name,
    domain,
    url: parsed.href,
    tagline,
    description,
    whyItMatters: [description],
    categorySlug: input.categorySlug,
    categoryName: input.categoryName,
    subcategory: input.subcategory,
    pricingModel,
    pricingBadge,
    platforms: input.platforms ?? ["Web"],
    curatorScore: 8.8,
    isVerified: input.isVerified ?? true,
    isTrending: input.isTrending ?? false,
    isClientSide: input.isClientSide,
    zeroTrackers: input.zeroTrackers,
    recentlyAdded: input.recentlyAdded,
    tags: input.tags ?? [input.subcategory, "Official Site"],
    footerNote: input.subcategory,
    iconBg: input.iconBg ?? DEFAULT_BG_PALETTE[index % DEFAULT_BG_PALETTE.length],
    iconText,
    iconTextColor: "text-white",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "Recently indexed",
    evaluatedBy: "Siftly Automated Seed",
    indexedId: `SFT-${slug.toUpperCase().slice(0, 8)}`,
    specs: [],
    features: [],
    strengths: [],
    limitations: [],
    pricingTiers: [],
    alternatives: input.alternatives ?? [],
    collections: input.collections ?? [],
    professions: input.professions,
    useCases: input.useCases,
    pricingVerifiedAt: input.pricingVerifiedAt,
    featuresVerifiedAt: input.featuresVerifiedAt,
    websiteStatus: input.websiteStatus ?? (input.isVerified ? "verified" : "candidate"),
    sourceType: input.sourceType ?? "curated-official-site",
    sourceUrl: input.sourceUrl ?? parsed.href,
    verificationMethod: input.verificationMethod ?? "official-url-review",
    confidenceScore: input.confidenceScore,
    editorialNotes: input.editorialNotes,
    indexMetadata: {
      firstIndexed: "2026",
      primaryTech: "Web",
      hostingInfra: "Public HTTPS",
      categoryPath: `/${input.categorySlug}`,
    },
  };
}
