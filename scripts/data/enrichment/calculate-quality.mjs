/**
 * Independent discovery and editorial quality scoring models (toDo.md Section 6).
 *
 * - Discovery score (0-100): automated candidate prioritization only.
 * - Quality score (0-100): reserved for verified/editorial review (starts null).
 */
import { isCommerciallyCleared } from "../sources/license-registry.mjs";

export function calculateDiscoveryScore(candidate) {
  let score = 0;

  // 1. Popularity rank signal (max 40 pts; never treat rank alone as quality)
  if (Number.isFinite(candidate.rank) && candidate.rank > 0) {
    if (candidate.rank <= 5_000) score += 40;
    else if (candidate.rank <= 25_000) score += 32;
    else if (candidate.rank <= 100_000) score += 24;
    else if (candidate.rank <= 500_000) score += 16;
    else score += 8;
  }

  // 2. Source diversity (max 20 pts)
  const sourceCount = new Set((candidate.sources ?? []).map((s) => s.name)).size;
  score += Math.min(20, sourceCount * 10);

  // 3. Taxonomy fit (max 20 pts)
  if ((candidate.activities?.length ?? 0) > 0) score += 12;
  if ((candidate.categories?.length ?? 0) > 0) score += 8;

  // 4. Metadata completeness (max 10 pts)
  if (candidate.name) score += 4;
  if (candidate.description && candidate.description.length >= 20) score += 6;

  // 5. Commercial license clarity (max 10 pts)
  if (isCommerciallyCleared(candidate.sources)) score += 10;

  return Math.round(score * 100) / 100;
}

/**
 * Editorial quality rubric (100 points total):
 * Usefulness (25%) + Functionality (20%) + Accuracy (20%) +
 * Trust & transparency (15%) + Completeness (10%) + Freshness (10%).
 */
export function calculateEditorialQualityScore({
  usefulness = 0,
  functionality = 0,
  accuracy = 0,
  trust = 0,
  completeness = 0,
  freshness = 0,
}) {
  const clamp = (v) => Math.max(0, Math.min(100, Number(v) || 0));
  const weighted =
    clamp(usefulness) * 0.25 +
    clamp(functionality) * 0.2 +
    clamp(accuracy) * 0.2 +
    clamp(trust) * 0.15 +
    clamp(completeness) * 0.1 +
    clamp(freshness) * 0.1;
  return Math.round(weighted * 100) / 100;
}
