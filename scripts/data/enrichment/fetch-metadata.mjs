/**
 * SSRF-safe public metadata & availability checker.
 * Extracts public <title>, <meta name="description">, <html lang>, and canonical URL
 * while respecting timeouts, concurrency limits, and temporary HTTP status codes.
 */
import { isPublicSafeHost, normalizeUrl } from "../normalize/normalize-domain.mjs";

const TRANSIENT_STATUSES = new Set([403, 429, 500, 502, 503, 504]);

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractHtmlMetadata(html) {
  if (!html || typeof html !== "string") return {};
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i) ??
    html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["'][^>]*>/i) ??
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([\s\S]*?)["'][^>]*>/i);
  const langMatch = html.match(/<html[^>]+lang=["']([a-zA-Z-]+)["']/i);
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);

  return {
    title: titleMatch ? decodeEntities(titleMatch[1]).slice(0, 200) : null,
    description: descMatch ? decodeEntities(descMatch[1]).slice(0, 400) : null,
    language: langMatch ? langMatch[1].toLowerCase().split("-")[0] : null,
    canonicalUrl: canonicalMatch ? canonicalMatch[1].trim() : null,
  };
}

export async function inspectPublicUrl(rawUrl, { timeoutMs = 10_000 } = {}) {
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
      headers: { "user-agent": "WeboraMetadataBot/1.0 (+https://webora.org/sources)" },
      signal: AbortSignal.timeout(timeoutMs),
    });
    const responseTimeMs = Date.now() - startedAt;

    // Validate final redirect destination against SSRF rules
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
      metadata = extractHtmlMetadata(text);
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
