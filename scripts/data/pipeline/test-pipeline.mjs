/**
 * Unit tests for Webora's multi-source acquisition, normalization, SSRF guard,
 * licensing policy, deduplication, classification, and scoring modules.
 *
 *   npm run test:data
 */
import test from "node:test";
import assert from "node:assert/strict";
import { isPublicSafeHost, normalizeUrl } from "../normalize/normalize-domain.mjs";
import { mergeCandidates, normalizeSourceRecord } from "../normalize/normalize-listing.mjs";
import { isCommerciallyCleared } from "../sources/license-registry.mjs";
import { classifyCandidate } from "../enrichment/classify-listings.mjs";
import { extractSchemaOrgJsonLd } from "../enrichment/fetch-metadata.mjs";
import { calculateDiscoveryScore, calculateEditorialQualityScore } from "../enrichment/calculate-quality.mjs";

test("SSRF safety blocks localhost, private IPs, and link-local hosts", () => {
  assert.equal(isPublicSafeHost("localhost"), false);
  assert.equal(isPublicSafeHost("127.0.0.1"), false);
  assert.equal(isPublicSafeHost("10.0.0.5"), false);
  assert.equal(isPublicSafeHost("192.168.1.1"), false);
  assert.equal(isPublicSafeHost("169.254.169.254"), false);
  assert.equal(isPublicSafeHost("service.internal"), false);
  assert.equal(isPublicSafeHost("example.org"), true);
});

test("URL normalization strips www, fragments, and tracking params", () => {
  const parsed = normalizeUrl("https://www.Example.org:443/tools?utm_source=x&fbclid=1&q=ai#top");
  assert.ok(parsed);
  assert.equal(parsed.domain, "example.org");
  assert.equal(parsed.url, "https://example.org/tools?q=ai");
  assert.equal(parsed.originUrl, "https://example.org/");
  assert.equal(parsed.isDeepLink, true);
});

test("Candidate normalization filters unsafe descriptions, preserves legitimate words, and guards shared host pages", () => {
  const blockedContent = normalizeSourceRecord({
    sourceName: "wikidata",
    name: "Example Stream",
    description: "Discontinued adult film streaming service",
    website: "https://example-stream.org/",
  });
  assert.equal(blockedContent.rejectedReason, "blocked");

  for (const legitimateRecord of [
    {
      name: "Pearson Learning",
      description: "Produces educational resources for PreK to adult.",
      website: "https://pearson.com/",
    },
    {
      name: "OneSpan",
      description: "Specializes in digital identity and anti-fraud solutions.",
      website: "https://onespan.com/",
    },
    {
      name: "FIRST",
      description: "For Inspiration and Recognition of Science and Technology.",
      website: "https://firstinspires.org/",
    },
    {
      name: "Kick",
      description: "Australian livestreaming site",
      website: "https://kick.com/",
    },
  ]) {
    const res = normalizeSourceRecord({
      sourceName: "curlie",
      ...legitimateRecord,
    });
    assert.equal(res.rejectedReason, undefined);
    assert.ok(res.candidate);
  }

  const shared = normalizeSourceRecord({
    sourceName: "wikidata",
    name: "Some Repo",
    website: "https://github.com/user/repo",
  });
  assert.equal(shared.rejectedReason, "page on a shared host");
});

test("Deduplication merges multi-source provenance and respects commercial license gate", () => {
  const a = normalizeSourceRecord({
    sourceName: "github",
    recordId: "gh-1",
    name: "cool-tool",
    description: "Developer tool",
    website: "https://www.cooltool.dev/",
    activities: ["coding"],
  }).candidate;

  const b = normalizeSourceRecord({
    sourceName: "wikidata",
    recordId: "Q999999",
    name: "CoolTool",
    description: "Open-source developer IDE and workspace platform.",
    website: "https://cooltool.dev/?utm_medium=social",
    activities: ["documents"],
    rank: 1200,
  }).candidate;

  assert.equal(isCommerciallyCleared(a.sources), false);
  assert.equal(isCommerciallyCleared(b.sources), true);

  const { candidates, duplicateEvents } = mergeCandidates([a, b]);
  assert.equal(candidates.length, 1);
  assert.equal(duplicateEvents.length, 1);
  assert.equal(candidates[0].sources.length, 2);
  assert.deepEqual(candidates[0].activities, ["coding", "documents"]);
  assert.equal(candidates[0].rank, 1200);
  assert.equal(isCommerciallyCleared(candidates[0].sources), true);
});

test("Classification and scoring keep discovery score separate from editorial quality", () => {
  const classified = classifyCandidate({
    name: "OpenAI Docs",
    description: "API documentation for LLM coding workflows",
    tags: ["developer-tools"],
    activities: [],
    categories: [],
    rank: 500,
    sources: [{ name: "wikidata", commercialUseAllowed: true, licenseReviewStatus: "approved" }],
  });

  assert.ok(classified.activities.includes("coding"));
  assert.ok(classified.categories.includes("ai-machine-intelligence"));
  const discoveryScore = calculateDiscoveryScore(classified);
  assert.ok(discoveryScore >= 70 && discoveryScore <= 100);

  const editorialScore = calculateEditorialQualityScore({
    usefulness: 90,
    functionality: 85,
    accuracy: 90,
    trust: 95,
    completeness: 80,
    freshness: 100,
  });
  assert.equal(editorialScore, 89.75);
});

test("Schema.org JSON-LD extraction and profession assignment enrich candidates accurately", () => {
  const html = `<html><head><script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"SiteCrawler","applicationCategory":"DeveloperApplication","operatingSystem":"Windows, macOS","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}</script></head></html>`;
  const parsed = extractSchemaOrgJsonLd(html);
  assert.ok(parsed);
  assert.equal(parsed.type, "SoftwareApplication");
  assert.equal(parsed.name, "SiteCrawler");
  assert.equal(parsed.explicitPrice, "USD 0");

  const seoTool = classifyCandidate({
    name: "Backlink Checker",
    description: "Keyword research and backlink SEO audit platform with SERP rank tracking.",
    tags: [],
    activities: [],
    categories: [],
    sources: [],
  });
  assert.ok(seoTool.professions.includes("seo-specialists"));
  assert.ok(seoTool.confidenceScore >= 0.45 && seoTool.confidenceScore <= 1);
  assert.equal(seoTool.websiteStatus, "candidate");

  const medTool = classifyCandidate({
    name: "MedRef",
    description: "Clinical guidelines, biomedical PubMed citations, and medical calculator reference.",
    tags: [],
    activities: [],
    categories: [],
    sources: [],
  });
  assert.ok(medTool.professions.includes("doctors-healthcare"));
});

test("Developer SDLC classification and package registry license review gating", () => {
  const apiAndHealth = classifyCandidate({
    name: "Postman & SSL Checker",
    description: "REST API client with Spring Boot mock server, PostgreSQL migrations, and SSL certificate checks.",
    tags: ["api-testing"],
    activities: [],
    categories: [],
    sources: [{ name: "npm_registry", commercialUseAllowed: null, licenseReviewStatus: "pending" }],
  });
  assert.ok(apiAndHealth.devCategories.includes("api-development"));
  assert.ok(apiAndHealth.devCategories.includes("backend-development"));
  assert.ok(apiAndHealth.devCategories.includes("databases-data"));
  assert.ok(apiAndHealth.devCategories.includes("website-health-diagnostics"));
  assert.equal(isCommerciallyCleared(apiAndHealth.sources), false);
});
