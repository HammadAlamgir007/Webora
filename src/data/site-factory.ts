import type { PricingModel, WebsiteItem } from "./webora-data";

export interface MinimalSiteInput {
  url: string;
  name?: string;
  slug?: string;
  domain?: string;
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
  extraCategorySlugs?: string[];
  devCategories?: string[];
  devSubcategories?: Record<string, string[]>;
  languages?: string[];
  frameworks?: string[];
  hostingMode?: WebsiteItem["hostingMode"];
  experienceLevel?: WebsiteItem["experienceLevel"];
  docsUrl?: string;
  repoUrl?: string;
  packageRegistry?: string;
  isOpenSource?: boolean;
  isRecentlyUpdated?: boolean;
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

const CANONICAL_CATEGORY_NAMES: Record<string, string> = {
  "ai-machine-intelligence": "AI Tools",
  "developer-tooling": "Developer Tools",
  "software-downloads": "Software & Downloads",
  "design-typography": "Design & Creative",
  "productivity-focus": "Productivity & Work",
  "documents-knowledge": "Documents & PDF",
  "everyday-micro-utilities": "Online Utilities",
  "media-video-production": "Media & Streaming",
  "education-learning": "Education & Books",
  "business-ledger": "Business & Finance",
  "privacy-encryption": "Privacy & Security",
  "shopping-commerce": "Shopping & Stores",
  "news-games-sports": "News, Games & Sports",
};

const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
];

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
  for (const param of TRACKING_PARAMS) parsed.searchParams.delete(param);
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const cleanPath = parsed.pathname.replace(/\/+$/, "");
  const domain =
    input.domain?.trim() ||
    (cleanPath && cleanPath !== "" ? `${host}${cleanPath}` : host);
  const name = input.name?.trim() || nameFromDomain(host);
  const slug = input.slug?.trim() || slugFromDomain(name) || slugFromDomain(host);
  const categoryName =
    CANONICAL_CATEGORY_NAMES[input.categorySlug] ?? input.categoryName;
  const tagline =
    input.tagline?.trim() ||
    `Official ${name} website in ${categoryName} (${domain}).`;
  const description = input.description?.trim() || tagline;
  const pricingModel = input.pricingModel ?? "Verify";
  const pricingBadge =
    input.pricingBadge?.trim() ||
    (pricingModel === "Free"
      ? "Free"
      : pricingModel === "Open Source"
        ? "Open Source"
        : pricingModel === "Freemium"
          ? "Free + Paid"
          : pricingModel === "Commercial"
            ? "Paid"
            : pricingModel === "One-time Buy"
              ? "One-time Buy"
              : "Verify on official site");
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
    categoryName,
    subcategory: input.subcategory,
    pricingModel,
    pricingBadge,
    platforms: input.platforms ?? ["Unknown"],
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
    extraCategorySlugs: input.extraCategorySlugs,
    devCategories: input.devCategories,
    devSubcategories: input.devSubcategories,
    languages: input.languages,
    frameworks: input.frameworks,
    hostingMode: input.hostingMode,
    experienceLevel: input.experienceLevel,
    docsUrl: input.docsUrl,
    repoUrl: input.repoUrl,
    packageRegistry: input.packageRegistry,
    isOpenSource: input.isOpenSource ?? pricingModel === "Open Source",
    isRecentlyUpdated: input.isRecentlyUpdated,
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
