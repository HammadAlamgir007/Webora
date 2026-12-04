/**
 * Unified candidate record builder and multi-source deduplicator.
 * Merges matching canonical domains across sources while preserving full provenance.
 */
import { getSourcePolicy } from "../sources/license-registry.mjs";
import { formatNameFromDomain, isBlockedRecord, normalizeUrl } from "./normalize-domain.mjs";

function mergeUnique(existing = [], incoming = []) {
  const seen = new Set(existing);
  const out = [...existing];
  for (const item of incoming) {
    if (item && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function cleanName(name, domain) {
  if (!name || /^Q\d+$/.test(name.trim())) {
    return formatNameFromDomain(domain);
  }
  return name.trim().slice(0, 200);
}

function cleanDescription(description) {
  if (!description || typeof description !== "string") return "";
  const trimmed = description.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : "";
}

/**
 * Converts a raw adapter item into a normalized candidate fragment, or returns
 * `{ rejectedReason }` if invalid/blocked.
 */
export function normalizeSourceRecord(raw, { requireHttps = false } = {}) {
  const parsed = normalizeUrl(raw.website ?? raw.url ?? raw.domain, { requireHttps });
  if (!parsed) {
    return { rejectedReason: "invalid or unsafe url" };
  }
  if (parsed.isSharedHost && parsed.isDeepLink && !raw.allowSharedHostPath) {
    return { rejectedReason: "page on a shared host" };
  }
  const textToCheck = `${raw.name ?? ""} ${raw.description ?? ""} ${(raw.tags ?? []).join(" ")}`;
  if (isBlockedRecord(parsed.domain, textToCheck)) {
    return { rejectedReason: "blocked" };
  }

  const policy = getSourcePolicy(raw.sourceName);
  const retrievedAt = raw.retrievedAt ?? new Date().toISOString();

  return {
    candidate: {
      domain: parsed.domain,
      url: raw.preservePath && parsed.isDeepLink ? parsed.url : parsed.originUrl,
      name: cleanName(raw.name, parsed.domain),
      description: cleanDescription(raw.description),
      categories: raw.categories ?? [],
      activities: raw.activities ?? [],
      countries: raw.countries ?? [],
      tags: raw.tags ?? [],
      rank: Number.isFinite(raw.rank) && raw.rank > 0 ? raw.rank : null,
      sources: [
        {
          name: policy.sourceName,
          recordId: String(raw.recordId ?? parsed.domain),
          sourceUrl: raw.sourceUrl ?? null,
          license: raw.licenseOverride ?? policy.sourceLicense,
          attribution: policy.attribution,
          commercialUseAllowed:
            raw.commercialUseAllowedOverride !== undefined
              ? raw.commercialUseAllowedOverride
              : policy.commercialUseAllowed,
          licenseReviewStatus: policy.licenseReviewStatus,
          retrievedAt,
        },
      ],
      verification: {
        status: "discovered",
        availabilityStatus: "unknown",
        lastChecked: null,
      },
      editorialStatus: "standard",
      qualityScore: null,
      discoveryScore: null,
    },
  };
}

/**
 * Deduplicates normalized candidates by canonical `domain`, merging source provenance,
 * categories, activities, countries, tags, and retaining the best rank & richer description.
 */
export function mergeCandidates(fragments) {
  const byDomain = new Map();
  const duplicateEvents = [];

  for (const item of fragments) {
    const existing = byDomain.get(item.domain);
    if (!existing) {
      byDomain.set(item.domain, structuredClone(item));
      continue;
    }

    duplicateEvents.push({
      domain: item.domain,
      mergedSource: item.sources[0]?.name ?? "unknown",
      existingSources: existing.sources.map((s) => s.name),
    });

    // Prefer non-placeholder name and longer clean description
    const existingAuto = existing.name === formatNameFromDomain(existing.domain);
    const incomingAuto = item.name === formatNameFromDomain(item.domain);
    if (existingAuto && !incomingAuto) existing.name = item.name;
    if (item.description.length > existing.description.length) {
      existing.description = item.description;
    }

    existing.categories = mergeUnique(existing.categories, item.categories);
    existing.activities = mergeUnique(existing.activities, item.activities);
    existing.countries = mergeUnique(existing.countries, item.countries);
    existing.tags = mergeUnique(existing.tags, item.tags);

    if (item.rank !== null && (existing.rank === null || item.rank < existing.rank)) {
      existing.rank = item.rank;
    }

    for (const src of item.sources) {
      const alreadyHas = existing.sources.some(
        (s) => s.name === src.name && s.recordId === src.recordId
      );
      if (!alreadyHas) existing.sources.push(src);
    }
  }

  return {
    candidates: [...byDomain.values()],
    duplicateEvents,
  };
}
