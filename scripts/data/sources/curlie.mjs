/**
 * Curlie Directory adapter (CC BY 3.0) backed by `data/raw/curlie/curlie-rdf-all.tar.gz`
 * and filtered by `Majestic Million` (CC BY 3.0) popularity rank.
 *
 * Strictly skips Adult/gambling/conference-archive entries, requires clean HTTPS root
 * homepages (`pathname === "/"` or empty), maps directory paths into Siftly's 12
 * general categories & activities, and balances representation across categories.
 */
import { spawn } from "node:child_process";
import { createReadStream, existsSync } from "node:fs";
import { createInterface } from "node:readline";
import { pathToFileURL } from "node:url";

export const CURLIE_ARCHIVE_PATH = "data/raw/curlie/curlie-rdf-all.tar.gz";
const MAJESTIC_PATH = "data/raw/majestic/majestic_million.csv";

const BRANCHES = ["Top", "Arts", "Business", "KT", "Society"];
const EXCLUDED_PATH =
  /(\/Adult\/|\/Gambling\/|\/Casino|\/Betting|\/Tobacco|\/Weapons|\/Firearms|\/Alcohol|\/Conferences|\/Directories\/|\/Chats_and_Forums|\/Weblogs|\/Personal_Pages|\/Fan_Pages|\/Organizations\/|\/Researchers|\/Publications|\/Journals|\/Magazines)/i;
const STALE_DESC_RE = /\b(199\d|200[0-8])\s+(conference|symposium|workshop|deadline|proceedings)\b/i;

function stripHtml(text) {
  return String(text ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function mapCurliePath(path) {
  if (!path || EXCLUDED_PATH.test(path)) return null;

  if (
    /^Computers\/(Artificial_Intelligence|Robotics\/Artificial)/i.test(path) ||
    /Machine_Learning|Neural_Networks|Natural_Language_Processing|Computer_Vision|Expert_Systems|Intelligent_Agents|Data_Mining/i.test(
      path
    )
  ) {
    return { category: "ai-machine-intelligence", activities: ["coding", "learning"] };
  }
  if (
    /^Computers\/(Security|Internet\/Privacy|Hacking\/Cryptography)/i.test(path) ||
    /\/Privacy\b|Cybersecurity|Encryption/i.test(path)
  ) {
    return { category: "privacy-encryption", activities: ["privacy"] };
  }
  if (
    /^Computers\/Software\/(Word_Processors|Spreadsheets|Typesetting|Desktop_Publishing|Editors)/i.test(
      path
    ) ||
    /^Computers\/Data_Formats\/Document/i.test(path)
  ) {
    return { category: "documents-knowledge", activities: ["documents"] };
  }
  if (
    /^Computers\/Software\/(Groupware|Project_Management|Personal_Information|Calendars|Time_Tracking)/i.test(
      path
    ) ||
    /^Business\/Management\/Project/i.test(path)
  ) {
    return { category: "productivity-focus", activities: ["documents"] };
  }
  if (
    /^Computers\/Software\/(Compression|File_Management|Fonts|Utilities|Backup)/i.test(path) ||
    /^Reference\/(Dictionaries|Thesauri|Almanacs|Encyclopedias|Conversion)/i.test(path) ||
    /^Computers\/Internet\/Searching/i.test(path)
  ) {
    return { category: "everyday-micro-utilities", activities: ["documents", "fun"] };
  }
  if (
    /^Computers\/Software\/(Shareware|Freeware|Packaging|Installers|Mobile)|^Computers\/Systems\/.*\/Downloads/i.test(
      path
    )
  ) {
    return { category: "software-downloads", activities: ["coding"] };
  }
  if (
    /^Computers\/(Programming|Open_Source|Systems|Data_Formats|Software\/(Build|Operating_Systems|Databases|Configuration|Internet)|Internet\/Web_Design_and_Development)/i.test(
      path
    )
  ) {
    return { category: "developer-tooling", activities: ["coding"] };
  }
  if (
    /^Arts\/(Design|Graphic_Design|Illustration|Photography|Visual_Arts|Animation|Architecture)/i.test(
      path
    ) ||
    /^Computers\/(Graphics|Multimedia\/Graphics)/i.test(path)
  ) {
    return { category: "design-typography", activities: ["fun"] };
  }
  if (
    /^Arts\/(Movies|Television|Music|Radio|Performing_Arts)/i.test(path) ||
    /^Computers\/Multimedia\/(Audio|Video)/i.test(path) ||
    /^Recreation\/Audio/i.test(path)
  ) {
    return { category: "media-video-production", activities: ["streaming", "movies"] };
  }
  if (
    /^Reference\/(Education|Libraries|Museums)/i.test(path) ||
    /^Arts\/Literature/i.test(path) ||
    /^Science\//i.test(path) ||
    /^Kids_and_Teens\/School_Time/i.test(path)
  ) {
    const acts = /^Arts\/Literature|^Reference\/Libraries/i.test(path)
      ? ["books", "learning"]
      : ["learning"];
    return { category: "education-learning", activities: acts };
  }
  if (
    /^Business\/(E-Commerce|Financial_Services|Accounting|Investing|Small_Business|Marketing_and_Advertising|Management|Publishing_and_Printing|Human_Resources)/i.test(
      path
    )
  ) {
    return { category: "business-ledger", activities: ["documents"] };
  }
  if (/^Shopping\//i.test(path)) {
    return { category: "shopping-commerce", activities: ["shopping"] };
  }
  if (/^Sports\//i.test(path)) {
    return { category: "news-games-sports", activities: ["sports"] };
  }
  if (/^(Games\/|Kids_and_Teens\/Games)/i.test(path)) {
    return { category: "news-games-sports", activities: ["games"] };
  }
  if (/^(News\/|Recreation\/(Travel|Outdoors|Food)|Health\/(Fitness|Nutrition))/i.test(path)) {
    return { category: "news-games-sports", activities: ["fun"] };
  }

  return null;
}

async function loadTopMajesticRanks(rankLimit = 300_000) {
  const ranks = new Map();
  if (!existsSync(MAJESTIC_PATH)) return ranks;
  const lines = createInterface({
    input: createReadStream(MAJESTIC_PATH),
    crlfDelay: Infinity,
  });
  let isHeader = true;
  for await (const line of lines) {
    if (isHeader) {
      isHeader = false;
      continue;
    }
    const c1 = line.indexOf(",");
    const c2 = line.indexOf(",", c1 + 1);
    const c3 = line.indexOf(",", c2 + 1);
    if (c1 === -1 || c2 === -1 || c3 === -1) continue;
    const rank = Number(line.slice(0, c1));
    if (!Number.isFinite(rank) || rank > rankLimit) continue;
    const domain = line.slice(c2 + 1, c3).trim().toLowerCase().replace(/^www\./, "");
    if (domain && !ranks.has(domain)) ranks.set(domain, rank);
  }
  return ranks;
}

function streamTarEntry(entryPath) {
  const child = spawn("tar", ["-xOzf", CURLIE_ARCHIVE_PATH, entryPath]);
  child.stderr.resume();
  return child;
}

export async function collectCurlie({
  rankLimit = 300_000,
  perCategoryPool = 220,
} = {}) {
  if (!existsSync(CURLIE_ARCHIVE_PATH)) {
    return { source: "curlie", status: "skipped", reason: "no archive", records: [] };
  }
  if (!existsSync(MAJESTIC_PATH)) {
    return { source: "curlie", status: "skipped", reason: "no majestic_million.csv", records: [] };
  }

  const ranks = await loadTopMajesticRanks(rankLimit);
  const categoryPaths = new Map();

  for (const branch of BRANCHES) {
    const child = streamTarEntry(`curlie-rdf/rdf-${branch}-s.tsv`);
    const lines = createInterface({ input: child.stdout, crlfDelay: Infinity });
    for await (const line of lines) {
      const tab1 = line.indexOf("\t");
      if (tab1 === -1) continue;
      const tab2 = line.indexOf("\t", tab1 + 1);
      const id = line.slice(0, tab1).trim();
      const path = (tab2 === -1 ? line.slice(tab1 + 1) : line.slice(tab1 + 1, tab2)).trim();
      if (id && path) categoryPaths.set(id, path);
    }
  }

  const bestByDomain = new Map();
  for (const branch of BRANCHES) {
    const child = streamTarEntry(`curlie-rdf/rdf-${branch}-c.tsv`);
    const lines = createInterface({ input: child.stdout, crlfDelay: Infinity });
    for await (const line of lines) {
      const parts = line.split("\t");
      if (parts.length < 4) continue;
      const [rawUrl, rawTitle, rawDesc, rawCatId] = parts;
      if (!rawUrl || !rawUrl.startsWith("https://")) continue;

      let parsed;
      try {
        parsed = new URL(rawUrl);
      } catch {
        continue;
      }
      // Strictly keep clean root homepages so articles/subpages on unrelated portals don't misclassify domains.
      if (parsed.pathname !== "/" && parsed.pathname !== "") continue;
      if (parsed.search || parsed.hash) continue;

      const domain = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const rank = ranks.get(domain);
      if (!rank) continue;

      const path = categoryPaths.get(rawCatId.trim());
      const mapped = mapCurliePath(path);
      if (!mapped) continue;

      const name = stripHtml(rawTitle);
      const description = stripHtml(rawDesc);
      if (!name || name.length < 2 || STALE_DESC_RE.test(description)) continue;

      const cleanDesc =
        description.length > 200
          ? `${description.slice(0, 197).replace(/\s+\S*$/, "")}…`
          : description;

      if (!bestByDomain.has(domain)) {
        bestByDomain.set(domain, {
          sourceName: "curlie",
          recordId: `curlie-${rawCatId.trim()}-${domain}`,
          sourceUrl: `https://curlie.org/${encodeURI(path)}`,
          name,
          description: cleanDesc || `Listed in Curlie under ${path.split("/").slice(0, 2).join(" / ")}.`,
          website: `${parsed.protocol}//${parsed.host}/`,
          rank,
          activities: [...mapped.activities],
          categories: [mapped.category],
          tags: path.split("/").slice(0, 2).map((s) => s.toLowerCase().replace(/_/g, " ")),
        });
      }
    }
  }

  const perCategory = new Map();
  for (const item of bestByDomain.values()) {
    const primaryCat = item.categories[0];
    if (!perCategory.has(primaryCat)) perCategory.set(primaryCat, []);
    perCategory.get(primaryCat).push(item);
  }

  const selected = [];
  for (const list of perCategory.values()) {
    list.sort((a, b) => a.rank - b.rank);
    selected.push(...list.slice(0, perCategoryPool));
  }

  return { source: "curlie", status: "ok", count: selected.length, records: selected };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const res = await collectCurlie();
  const byCat = {};
  for (const r of res.records) {
    for (const c of r.categories) byCat[c] = (byCat[c] || 0) + 1;
  }
  console.log({ status: res.status, count: res.count, byCat });
}
