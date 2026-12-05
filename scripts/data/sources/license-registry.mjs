/**
 * Source-level licensing and commercial-use policy registry.
 *
 * Unknown or unreviewed licenses must never silently become commercial permission.
 * `commercialUseAllowed` may be true, false, or null (pending review).
 */
export const LICENSE_REGISTRY = {
  wikidata: {
    sourceName: "wikidata",
    displayName: "Wikidata",
    sourceLicense: "CC0-1.0",
    attribution: "Website details: Wikidata (CC0)",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
  curlie: {
    sourceName: "curlie",
    displayName: "Curlie Directory",
    sourceLicense: "CC BY 3.0",
    attribution: "Directory data: Curlie.org (CC BY 3.0)",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
  url_catalog: {
    sourceName: "url_catalog",
    displayName: "Siftly Seeded URL Catalog",
    sourceLicense: "Public URL Metadata",
    attribution: "Website URLs & public site titles",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
  classification_csv: {
    sourceName: "classification_csv",
    displayName: "Website Classification Dataset",
    sourceLicense: "Unknown / Research Dataset",
    attribution: "Categorized website classification dataset",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  majestic_million: {
    sourceName: "majestic_million",
    displayName: "Majestic Million",
    sourceLicense: "CC BY 3.0",
    attribution: "Popularity rank: Majestic Million (CC BY 3.0)",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
  tranco: {
    sourceName: "tranco",
    displayName: "Tranco",
    sourceLicense: "Tranco / Provider-Dependent Terms",
    attribution: "Tranco domain ranking list",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  github: {
    sourceName: "github",
    displayName: "GitHub REST API",
    sourceLicense: "GitHub API Terms (repository license does not cover linked sites)",
    attribution: "Discovered via GitHub public repository metadata",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  commoncrawl: {
    sourceName: "commoncrawl",
    displayName: "Common Crawl",
    sourceLicense: "Common Crawl Terms (crawl index metadata only)",
    attribution: "Discovered via Common Crawl URL index",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  cloudflare_radar: {
    sourceName: "cloudflare_radar",
    displayName: "Cloudflare Radar",
    sourceLicense: "Cloudflare API Terms",
    attribution: "Popularity signal: Cloudflare Radar",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  open_library: {
    sourceName: "open_library",
    displayName: "Open Library",
    sourceLicense: "CC0 / Open Library Dumps (API not for high-traffic commercial backend)",
    attribution: "Open Library catalog dumps",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  openalex: {
    sourceName: "openalex",
    displayName: "OpenAlex",
    sourceLicense: "CC0-1.0",
    attribution: "Research sources: OpenAlex (CC0)",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
  ncbi: {
    sourceName: "ncbi",
    displayName: "NCBI E-utilities",
    sourceLicense: "US Government Public Domain / CC0",
    attribution: "Biomedical indexes: National Library of Medicine / NCBI",
    commercialUseAllowed: true,
    licenseReviewStatus: "approved",
  },
};

export function getSourcePolicy(sourceName) {
  return (
    LICENSE_REGISTRY[sourceName] ?? {
      sourceName,
      displayName: sourceName,
      sourceLicense: "Unknown",
      attribution: "",
      commercialUseAllowed: null,
      licenseReviewStatus: "pending",
    }
  );
}

/**
 * A candidate can only be published automatically into the commercial open-listings
 * seed if at least one of its provenance sources is explicitly cleared for commercial use.
 */
export function isCommerciallyCleared(sources = []) {
  return sources.some((s) => s.commercialUseAllowed === true && s.licenseReviewStatus === "approved");
}
