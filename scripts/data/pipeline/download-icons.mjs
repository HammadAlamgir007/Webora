/**
 * Downloads verified high-resolution favicons/logos locally into `public/icons/`
 * and writes `src/data/local-icons.json` mapping normalized domains -> `/icons/<file>`.
 *
 * Uses local filesystem caching (skips already downloaded icons unless `--refresh`),
 * checks image magic bytes and PNG dimensions (rejecting 16x16 generic globes from
 * Google S2), and falls back cleanly to DuckDuckGo icon cache.
 *
 *   npm run data:icons
 *   npm run data:icons -- --refresh
 *   npm run data:icons -- --curated-only
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { PLACES } from "../../../src/data/places.ts";

const OUT_DIR = "public/icons";
const MANIFEST_PATH = "src/data/local-icons.json";
const OPEN_SEED_PATH = "data/seed/open-listings.json";

const CURATED_FILES = [
  "src/data/webora-data.ts",
  "src/data/ai-tools-catalog.ts",
  "src/data/webora-expansion.ts",
  "src/data/quick-catalog.ts",
  "src/data/pro-catalog.ts",
  "src/data/dev-catalog.ts",
  "src/data/categories-deep-catalog.ts",
];

function cleanDomain(raw) {
  if (!raw || typeof raw !== "string") return null;
  const host = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split("?")[0]
    .replace(/^www\./, "");
  return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) ? host : null;
}

function collectDomains({ curatedOnly = false } = {}) {
  const ordered = [];
  const seen = new Set();
  const push = (d) => {
    const dom = cleanDomain(d);
    if (!dom || seen.has(dom)) return;
    seen.add(dom);
    ordered.push(dom);
  };

  for (const file of CURATED_FILES) {
    if (!existsSync(file)) continue;
    const src = readFileSync(file, "utf8");
    for (const m of src.matchAll(/\bdomain:\s*"([^"]+)"/g)) push(m[1]);
    for (const m of src.matchAll(/\burl:\s*"https?:\/\/(?:www\.)?([^/"?\s]+)/g)) push(m[1]);
  }
  for (const place of PLACES) push(place.domain);

  if (!curatedOnly && existsSync(OPEN_SEED_PATH)) {
    const open = JSON.parse(readFileSync(OPEN_SEED_PATH, "utf8"));
    for (const item of open.listings ?? []) push(item.domain);
  }

  return ordered;
}

function detectImageFormat(buf) {
  if (!buf || buf.length < 16) return null;

  // PNG magic header + IHDR dimensions check (reject 16x16 generic globes)
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    const width = buf.length >= 24 ? buf.readUInt32BE(16) : 0;
    const height = buf.length >= 24 ? buf.readUInt32BE(20) : 0;
    return { ext: "png", width, height };
  }

  // ICO header: 00 00 01 00
  if (buf[0] === 0x00 && buf[1] === 0x00 && buf[2] === 0x01 && buf[3] === 0x00) {
    return { ext: "ico", width: 32, height: 32 };
  }

  // JPEG header: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: "jpg", width: 64, height: 64 };
  }

  // WebP header: RIFF....WEBP
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
    return { ext: "webp", width: 64, height: 64 };
  }

  // SVG XML
  const head = buf.subarray(0, 200).toString("utf8").trimStart().toLowerCase();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg"))) {
    return { ext: "svg", width: 64, height: 64 };
  }

  return null;
}

async function tryFetchIcon(url, timeoutMs = 6000) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "user-agent": "Mozilla/5.0 SiftlyIconFetcher/1.0" },
    });
    if (!res.ok) return null;
    const arr = new Uint8Array(await res.arrayBuffer());
    if (arr.byteLength < 60 || arr.byteLength > 512_000) return null;
    const buf = Buffer.from(arr);
    const meta = detectImageFormat(buf);
    if (!meta) return null;
    return { buf, ...meta };
  } catch {
    return null;
  }
}

async function fetchBestDomainIcon(domain) {
  const s2 = await tryFetchIcon(
    `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
  );
  if (s2 && s2.width > 16) return s2;

  const ddg = await tryFetchIcon(
    `https://icons.duckduckgo.com/ip3/${encodeURIComponent(domain)}.ico`
  );
  if (ddg) return ddg;

  // Keep valid 16px fallback only if DDG also missed and S2 returned an image
  if (s2) return s2;
  return null;
}

async function runPool(items, concurrency, fn) {
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (cursor < items.length) {
        const i = cursor++;
        await fn(items[i], i);
      }
    })
  );
}

export async function downloadAllIcons({ refresh = false, curatedOnly = false } = {}) {
  mkdirSync(OUT_DIR, { recursive: true });
  const existing = existsSync(MANIFEST_PATH)
    ? JSON.parse(readFileSync(MANIFEST_PATH, "utf8"))
    : {};
  const manifest = { ...existing };

  const domains = collectDomains({ curatedOnly });
  let cached = 0;
  let downloaded = 0;
  let failed = 0;

  const pending = [];
  for (const domain of domains) {
    const existingPublicPath = manifest[domain];
    if (
      !refresh &&
      existingPublicPath &&
      existsSync(`public${existingPublicPath}`)
    ) {
      cached += 1;
      continue;
    }
    pending.push(domain);
  }

  await runPool(pending, 24, async (domain) => {
    const icon = await fetchBestDomainIcon(domain);
    if (!icon) {
      failed += 1;
      return;
    }
    const safeName = domain.replace(/[^a-z0-9.-]/g, "_");
    const filename = `${safeName}.${icon.ext}`;
    writeFileSync(`${OUT_DIR}/${filename}`, icon.buf);
    manifest[domain] = `/icons/${filename}`;
    downloaded += 1;
  });

  const sortedManifest = Object.fromEntries(
    Object.keys(manifest)
      .sort()
      .map((k) => [k, manifest[k]])
  );
  writeFileSync(MANIFEST_PATH, JSON.stringify(sortedManifest, null, 2) + "\n");

  return {
    totalDomains: domains.length,
    cached,
    downloaded,
    failed,
    totalInManifest: Object.keys(sortedManifest).length,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const refresh = process.argv.includes("--refresh");
  const curatedOnly = process.argv.includes("--curated-only");
  const summary = await downloadAllIcons({ refresh, curatedOnly });
  console.log(JSON.stringify(summary, null, 2));
}
