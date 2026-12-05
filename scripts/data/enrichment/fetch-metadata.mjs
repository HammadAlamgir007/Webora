/**
 * SSRF-safe public metadata & availability checker.
 * Extracts public <title>, <meta name="description">, og:title, og:description,
 * favicon/icon URLs, <html lang>, and canonical URL cleanly.
 */
import { isPublicSafeHost, normalizeUrl } from "../normalize/normalize-domain.mjs";

const TRANSIENT_STATUSES = new Set([403, 429, 500, 502, 503, 504]);

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/gi, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/\s+/g, " ")
    .trim();
}

function resolveMaybeRelative(rawHref, baseUrl) {
  if (!rawHref) return null;
  if (!baseUrl) return rawHref.trim();
  try {
    return new URL(rawHref.trim(), baseUrl).href;
  } catch {
    return null;
  }
}

const SCHEMA_TARGET_TYPES = new Set([
  "SoftwareApplication",
  "WebApplication",
  "Organization",
  "Product",
  "WebSite",
]);

function flattenJsonLdNodes(parsed) {
  if (!parsed) return [];
  if (Array.isArray(parsed)) return parsed.flatMap(flattenJsonLdNodes);
  if (typeof parsed !== "object") return [];
  const list = [parsed];
  if (Array.isArray(parsed["@graph"])) {
    list.push(...parsed["@graph"].flatMap(flattenJsonLdNodes));
  }
  return list;
}

/** Extracts factual Schema.org SoftwareApplication / Organization / Product / WebSite fields without inventing missing pricing or features. */
export function extractSchemaOrgJsonLd(html) {
  if (!html || typeof html !== "string") return null;
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const match of scripts) {
    try {
      const parsed = JSON.parse(match[1].trim());
      for (const node of flattenJsonLdNodes(parsed)) {
        const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
        const matchedType = types.find((t) => SCHEMA_TARGET_TYPES.has(t));
        if (!matchedType) continue;
        const offers = Array.isArray(node.offers) ? node.offers[0] : node.offers;
        return {
          type: matchedType,
          name: typeof node.name === "string" ? decodeEntities(node.name).slice(0, 160) : null,
          description:
            typeof node.description === "string"
              ? decodeEntities(node.description).slice(0, 320)
              : null,
          applicationCategory:
            typeof node.applicationCategory === "string" ? node.applicationCategory : null,
          operatingSystem:
            typeof node.operatingSystem === "string" ? node.operatingSystem : null,
          explicitPrice:
            offers && (typeof offers.price === "number" || typeof offers.price === "string")
              ? `${offers.priceCurrency ?? ""} ${offers.price}`.trim()
              : null,
        };
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return null;
}

export function extractHtmlMetadata(html, baseUrl = null) {
  if (!html || typeof html !== "string") return {};
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const ogTitleMatch =
    html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i) ??
    html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+property=["']og:title["'][^>]*>/i);
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i) ??
    html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["'][^>]*>/i) ??
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i);
  const iconMatch =
    html.match(/<link[^>]+rel=["'][^"']*apple-touch-icon[^"']*["'][^>]+href=["']([^"']+)["'][^>]*>/i) ??
    html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]+href=["']([^"']+)["'][^>]*>/i) ??
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i);
  const langMatch = html.match(/<html[^>]+lang=["']([a-zA-Z-]+)["']/i);
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  const schemaOrg = extractSchemaOrgJsonLd(html);

  return {
    title: titleMatch ? decodeEntities(titleMatch[1]).slice(0, 200) : null,
    ogTitle: ogTitleMatch ? decodeEntities(ogTitleMatch[1]).slice(0, 120) : null,
    description: descMatch ? decodeEntities(descMatch[1]).slice(0, 400) : null,
    iconUrl: iconMatch ? resolveMaybeRelative(iconMatch[1], baseUrl) : null,
    language: langMatch ? langMatch[1].toLowerCase().split("-")[0] : null,
    canonicalUrl: canonicalMatch ? canonicalMatch[1].trim() : null,
    schemaOrg,
  };
}

/** Respectfully checks robots.txt for declared sitemap URLs on a verified public origin. */
export async function discoverRobotsAndSitemap(originUrl, { timeoutMs = 5_000 } = {}) {
  const normalized = normalizeUrl(originUrl, { requireHttps: true });
  if (!normalized || !isPublicSafeHost(normalized.domain)) {
    return { allowCrawl: false, sitemaps: [] };
  }
  try {
    const robotsRes = await fetch(`https://${normalized.domain}/robots.txt`, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "user-agent": "SiftlyMetadataBot/1.0 (+https://webora-tau-red.vercel.app/sources)" },
    });
    if (!robotsRes.ok) return { allowCrawl: true, sitemaps: [] };
    const text = (await robotsRes.text()).slice(0, 32_000);
    const sitemaps = [...text.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1].trim());
    return { allowCrawl: true, sitemaps: sitemaps.slice(0, 5) };
  } catch {
    return { allowCrawl: true, sitemaps: [] };
  }
}

export async function inspectPublicUrl(rawUrl, { timeoutMs = 8_000 } = {}) {
  const normalized = normalizeUrl(rawUrl, { requireHttps: true });
  if (!normalized || !isPublicSafeHost(normalized.domain)) {
    return {
      availabilityStatus: "rejected_ssrf",
      httpStatus: null,
      finalUrl: null,
      metadata: {},
    };
  }

  const startedAt = Date.now();
  try {
    const response = await fetch(normalized.url, {
      redirect: "follow",
      headers: { "user-agent": "SiftlyMetadataBot/1.0 (+https://webora-tau-red.vercel.app/sources)" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const responseTimeMs = Date.now() - startedAt;

    const finalParsed = normalizeUrl(response.url);
    if (!finalParsed || !isPublicSafeHost(finalParsed.domain)) {
      return {
        availabilityStatus: "rejected_ssrf",
        httpStatus: response.status,
        finalUrl: response.url,
        responseTimeMs,
        metadata: {},
      };
    }

    if (!response.ok) {
      return {
        availabilityStatus: TRANSIENT_STATUSES.has(response.status) ? "transient_error" : "unavailable",
        httpStatus: response.status,
        finalUrl: finalParsed.url,
        responseTimeMs,
        metadata: {},
      };
    }

    const contentType = response.headers.get("content-type") ?? "";
    let metadata = {};
    if (contentType.includes("text/html")) {
      const text = (await response.text()).slice(0, 64_000);
      metadata = extractHtmlMetadata(text, finalParsed.url);
    }

    return {
      availabilityStatus: "available",
      httpStatus: response.status,
      finalUrl: finalParsed.url,
      responseTimeMs,
      metadata,
    };
  } catch {
    return {
      availabilityStatus: "unreachable",
      httpStatus: null,
      finalUrl: null,
      responseTimeMs: Date.now() - startedAt,
      metadata: {},
    };
  }
}
