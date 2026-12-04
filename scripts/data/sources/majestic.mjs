/**
 * Streams Majestic Million (`data/raw/majestic/majestic_million.csv`, CC BY 3.0)
 * for only the domains present in the candidate pool.
 */
import { createReadStream, existsSync } from "node:fs";
import { createInterface } from "node:readline";

export const MAJESTIC_RAW_PATH = "data/raw/majestic/majestic_million.csv";

export async function loadMajesticRanks(wantedDomains) {
  const ranks = new Map();
  if (!existsSync(MAJESTIC_RAW_PATH) || wantedDomains.size === 0) {
    return ranks;
  }

  const lines = createInterface({ input: createReadStream(MAJESTIC_RAW_PATH), crlfDelay: Infinity });
  for await (const line of lines) {
    const [rankStr, , domain] = line.split(",");
    if (!domain || !wantedDomains.has(domain)) continue;
    const rank = Number(rankStr);
    if (Number.isFinite(rank) && rank > 0) {
      ranks.set(domain, rank);
    }
  }
  return ranks;
}
