/**
 * Domain, URL, and SSRF safety normalization helpers for Webora ingestion.
 */
import { isIP } from "node:net";
import { BLOCKED_DOMAINS, BLOCKED_TEXT, SHARED_HOSTS } from "../blocklist.mjs";

const DOMAIN_RE =
  /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]+)$/;

const TRACKING_PARAMS = new Set([
  "aid",
  "fbclid",
  "gclid",
  "mc_cid",
  "mc_eid",
  "ref",
  "ref_src",
  "si",
  "source",
]);

function isPrivateIpv4(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateIpv6(ip) {
  const lower = ip.toLowerCase();
  return (
    lower === "::1" ||
    lower === "::" ||
    lower.startsWith("fc") ||
    lower.startsWith("fd") ||
    lower.startsWith("fe80") ||
    lower.startsWith("::ffff:127.") ||
    lower.startsWith("::ffff:10.") ||
    lower.startsWith("::ffff:192.168.")
  );
}

/** Rejects localhost, private IP ranges, link-local addresses, and internal hostnames. */
export function isPublicSafeHost(hostname) {
  if (!hostname) return false;
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    lower === "localhost" ||
    lower.endsWith(".localhost") ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal") ||
    lower.endsWith(".lan") ||
    lower.endsWith(".home")
  ) {
    return false;
  }
  const ipKind = isIP(lower);
  if (ipKind === 4) return !isPrivateIpv4(lower);
  if (ipKind === 6) return !isPrivateIpv6(lower);
  return DOMAIN_RE.test(lower);
}

/**
 * Normalizes a raw website URL or domain into canonical form:
 * - Requires https:// or http:// (or bare domain coerced to https:// if valid)
 * - Strips www., default ports, fragments, and tracking parameters
 * - Validates public host safety
 */
export function normalizeUrl(rawValue, { requireHttps = false } = {}) {
  if (!rawValue || typeof rawValue !== "string") return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  let candidateUrl;
  try {
    candidateUrl = new URL(
      /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`
    );
  } catch {
    return null;
  }

  if (candidateUrl.protocol !== "https:" && candidateUrl.protocol !== "http:") {
    return null;
  }
  if (requireHttps && candidateUrl.protocol !== "https:") {
    return null;
  }

  // Normalize port & hostname (strip www., lowercase)
  const rawHost = candidateUrl.hostname.toLowerCase();
  if (!isPublicSafeHost(rawHost)) return null;
  const domain = rawHost.replace(/^www\./, "");
  if (!isPublicSafeHost(domain)) return null;

  candidateUrl.hostname = domain;
  if (
    (candidateUrl.protocol === "https:" && candidateUrl.port === "443") ||
    (candidateUrl.protocol === "http:" && candidateUrl.port === "80")
  ) {
    candidateUrl.port = "";
  }
  candidateUrl.hash = "";

  for (const key of [...candidateUrl.searchParams.keys()]) {
    if (key.toLowerCase().startsWith("utm_") || TRACKING_PARAMS.has(key.toLowerCase())) {
      candidateUrl.searchParams.delete(key);
    }
  }

  // Upgrade http -> https as canonical target URL when storing
  const canonicalUrl = `https://${domain}${candidateUrl.pathname === "/" && !candidateUrl.search ? "/" : `${candidateUrl.pathname}${candidateUrl.search}`}`;
  const isDeepLink = candidateUrl.pathname.replace(/\/$/, "") !== "" || candidateUrl.search !== "";

  return {
    domain,
    url: canonicalUrl,
    originUrl: `https://${domain}/`,
    originalProtocol: candidateUrl.protocol,
    isSharedHost: SHARED_HOSTS.has(domain),
    isDeepLink,
  };
}

export function isBlockedRecord(domain, text = "") {
  if (BLOCKED_DOMAINS.has(domain)) return true;
  return BLOCKED_TEXT.test(`${domain} ${text}`);
}

export function formatNameFromDomain(domain) {
  const stem = domain.split(".")[0] ?? domain;
  return stem
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
