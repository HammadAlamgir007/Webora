import { NextResponse, type NextRequest } from "next/server";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SUBMISSIONS_PATH = "data/submissions.json";
const MODERATION_PATH = "data/moderation.json";
const REPORT_PATH = "data/processed/ingestion-report.json";
const CANDIDATES_PATH = "data/processed/candidates.json";

interface LocalSubmission {
  name: string;
  url: string;
  tagline: string;
  category: string;
  email: string;
  details?: Record<string, unknown>;
  status: string;
  created_at: string;
}

function readJson<T>(filePath: string, fallback: T): T {
  if (!existsSync(filePath)) return fallback;
  try {
    return JSON.parse(readFileSync(filePath, "utf8")) as T;
  } catch {
    return fallback;
  }
}

function canWriteLocal(request: NextRequest): boolean {
  if (process.env.NODE_ENV === "development") return true;
  const configuredToken = process.env.ADMIN_TOKEN;
  if (!configuredToken) return false;
  return request.headers.get("x-admin-token") === configuredToken;
}

export async function GET(request: NextRequest) {
  if (!canWriteLocal(request)) {
    return NextResponse.json(
      { error: "Admin access requires ADMIN_TOKEN outside local development." },
      { status: 403 }
    );
  }
  const submissions = readJson<LocalSubmission[]>(SUBMISSIONS_PATH, []);
  const moderation = readJson<{ hidden: string[] }>(MODERATION_PATH, { hidden: [] });
  const report = readJson<Record<string, unknown> | null>(REPORT_PATH, null);
  const candidateFile = readJson<{
    candidates?: Array<{
      domain: string;
      name: string;
      description: string;
      categories: string[];
      activities: string[];
      rank: number | null;
      discoveryScore: number | null;
      sources: Array<{ name: string; license: string; commercialUseAllowed: boolean | null }>;
    }>;
  }>(CANDIDATES_PATH, { candidates: [] });

  return NextResponse.json({
    writable: process.env.NODE_ENV === "development" || Boolean(process.env.ADMIN_TOKEN),
    submissions,
    hiddenDomains: moderation.hidden ?? [],
    report,
    candidates: (candidateFile.candidates ?? []).slice(0, 40),
  });
}

export async function POST(request: NextRequest) {
  if (!canWriteLocal(request)) {
    return NextResponse.json(
      { error: "Local review mutations are disabled in production without ADMIN_TOKEN." },
      { status: 403 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const action = String(body.action ?? "");

  if (action === "submission_decision") {
    const url = String(body.url ?? "");
    const decision = String(body.decision ?? "");
    if (!url || !["approved", "rejected"].includes(decision)) {
      return NextResponse.json({ error: "Invalid submission decision" }, { status: 400 });
    }
    const submissions = readJson<LocalSubmission[]>(SUBMISSIONS_PATH, []);
    const updated = submissions.map((s) =>
      s.url.toLowerCase() === url.toLowerCase() ? { ...s, status: decision } : s
    );
    mkdirSync("data", { recursive: true });
    writeFileSync(SUBMISSIONS_PATH, JSON.stringify(updated, null, 2) + "\n");
    return NextResponse.json({ ok: true, submissions: updated });
  }

  if (action === "hide_domain" || action === "unhide_domain") {
    const domain = String(body.domain ?? "")
      .trim()
      .toLowerCase()
      .replace(/^www\./, "");
    if (!domain) {
      return NextResponse.json({ error: "Domain required" }, { status: 400 });
    }
    const moderation = readJson<{ hidden: string[] }>(MODERATION_PATH, { hidden: [] });
    const set = new Set(moderation.hidden ?? []);
    if (action === "hide_domain") set.add(domain);
    else set.delete(domain);
    const next = { hidden: [...set].sort() };
    mkdirSync("data", { recursive: true });
    writeFileSync(MODERATION_PATH, JSON.stringify(next, null, 2) + "\n");
    return NextResponse.json({ ok: true, hiddenDomains: next.hidden });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
