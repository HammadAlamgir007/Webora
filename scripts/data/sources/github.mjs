/**
 * GitHub REST API adapter for developer tools, online IDEs, cybersecurity,
 * self-hosted, productivity, learning, and design projects.
 * Reads `data/raw/github/repos.json` by default or queries GitHub when `--fetch` is passed.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fetchWithRetry, pause } from "./http.mjs";

export const GITHUB_RAW_PATH = "data/raw/github/repos.json";

export const GITHUB_TOPICS = {
  "developer-tools": { activities: ["coding"], categories: ["developer-tooling"] },
  "online-ide": { activities: ["coding"], categories: ["developer-tooling"] },
  productivity: { activities: ["documents"], categories: ["productivity-focus"] },
  cybersecurity: { activities: ["privacy"], categories: ["privacy-encryption"] },
  learning: { activities: ["learning"], categories: ["education-learning"] },
  "design-tools": { activities: [], categories: ["design-typography"] },
  "open-source": { activities: ["coding"], categories: ["developer-tooling"] },
};

export async function fetchGithubRepos({ perTopic = 50 } = {}) {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "WeboraDataImporter/1.0",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const byRepo = new Map();
  for (const topic of Object.keys(GITHUB_TOPICS)) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(
      `topic:${topic} fork:false`
    )}&sort=stars&per_page=${Math.min(perTopic, 100)}`;
    const response = await fetchWithRetry(url, { headers }, { retries: 1, timeoutMs: 20_000 });
    const data = await response.json();
    for (const item of data.items ?? []) {
      if (!item.homepage || !item.homepage.startsWith("https://")) continue;
      const prev = byRepo.get(item.id);
      const topics = new Set([...(prev?.matchedTopics ?? []), topic]);
      byRepo.set(item.id, {
        id: item.id,
        fullName: item.full_name,
        name: item.name,
        description: item.description ?? "",
        homepage: item.homepage,
        htmlUrl: item.html_url,
        stars: item.stargazers_count ?? 0,
        license: item.license?.spdx_id ?? null,
        matchedTopics: [...topics],
      });
    }
    await pause(1200);
  }

  const payload = { fetched: new Date().toISOString(), repos: [...byRepo.values()] };
  mkdirSync("data/raw/github", { recursive: true });
  writeFileSync(GITHUB_RAW_PATH, JSON.stringify(payload, null, 1) + "\n");
  return payload;
}

export async function collectGithub({ fetchRemote = false } = {}) {
  let payload;
  if (fetchRemote) {
    payload = await fetchGithubRepos();
  } else if (existsSync(GITHUB_RAW_PATH)) {
    payload = JSON.parse(readFileSync(GITHUB_RAW_PATH, "utf8"));
  } else {
    return { source: "github", status: "skipped", reason: "no raw file (run with --fetch)", records: [] };
  }

  const retrievedAt = payload.fetched ?? new Date().toISOString();
  const records = (payload.repos ?? []).map((repo) => {
    const activities = new Set();
    const categories = new Set();
    for (const topic of repo.matchedTopics ?? []) {
      const map = GITHUB_TOPICS[topic];
      if (!map) continue;
      for (const a of map.activities) activities.add(a);
      for (const c of map.categories) categories.add(c);
    }
    return {
      sourceName: "github",
      recordId: String(repo.id),
      sourceUrl: repo.htmlUrl,
      name: repo.name,
      description: repo.description,
      website: repo.homepage,
      activities: [...activities],
      categories: [...categories],
      tags: [...(repo.matchedTopics ?? []), ...(repo.license ? [`oss-${repo.license.toLowerCase()}`] : [])],
      retrievedAt,
    };
  });

  return { source: "github", status: "ok", count: records.length, records };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fetchRemote = process.argv.includes("--fetch");
  const result = await collectGithub({ fetchRemote });
  console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
}
