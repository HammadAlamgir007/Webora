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
  npm_registry: {
    sourceName: "npm_registry",
    displayName: "npm Registry Search API",
    sourceLicense: "npm Public Package Metadata (package licenses vary per project)",
    attribution: "JavaScript package metadata via npmjs.com",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  maven_central: {
    sourceName: "maven_central",
    displayName: "Maven Central Search API",
    sourceLicense: "Sonatype Central Terms (artifact POM licenses vary per library)",
    attribution: "Java dependency metadata via central.sonatype.com",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  pypi: {
    sourceName: "pypi",
    displayName: "PyPI JSON API",
    sourceLicense: "Python Software Foundation API Terms (package licenses vary)",
    attribution: "Python package metadata via pypi.org",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  nuget: {
    sourceName: "nuget",
    displayName: "NuGet Search API",
    sourceLicense: ".NET Foundation API Terms (package licenses vary)",
    attribution: ".NET package metadata via nuget.org",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  crates_io: {
    sourceName: "crates_io",
    displayName: "crates.io Registry API",
    sourceLicense: "crates.io Data Access Policy (per-crate licenses MIT/Apache-2.0 vary)",
    attribution: "Rust package metadata via crates.io",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  go_packages: {
    sourceName: "go_packages",
    displayName: "pkg.go.dev Index",
    sourceLicense: "BSD-3-Clause / Google Go Module Index",
    attribution: "Go module documentation metadata via pkg.go.dev",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
  },
  postman_api_network: {
    sourceName: "postman_api_network",
    displayName: "Postman API Network",
    sourceLicense: "Postman Public API Network Terms",
    attribution: "API workspace discovery via postman.com/explore",
    commercialUseAllowed: null,
    licenseReviewStatus: "pending",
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
