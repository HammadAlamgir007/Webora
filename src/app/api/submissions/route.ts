import { NextResponse, type NextRequest } from "next/server";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { CATEGORIES } from "@/data/webora-data";
import { supabaseConfig, supabaseRequest } from "@/server/supabase";

const LOCAL_SUBMISSIONS_PATH = "data/submissions.json";

function saveSubmissionLocally(entry: {
  name: string;
  url: string;
  tagline: string;
  category: string;
  email: string;
  details: Record<string, unknown>;
}) {
  let existing: Array<{ url: string; status: string; created_at: string } & typeof entry> = [];
  if (existsSync(LOCAL_SUBMISSIONS_PATH)) {
    try {
      existing = JSON.parse(readFileSync(LOCAL_SUBMISSIONS_PATH, "utf8"));
    } catch {
      existing = [];
    }
  }
  const duplicate = existing.some(
    (s) => s.status === "new" && s.url.toLowerCase() === entry.url.toLowerCase()
  );
  if (duplicate) return "duplicate" as const;

  mkdirSync("data", { recursive: true });
  existing.push({
    ...entry,
    status: "new",
    created_at: new Date().toISOString(),
  });
  try {
    writeFileSync(LOCAL_SUBMISSIONS_PATH, JSON.stringify(existing, null, 2) + "\n");
    return "saved" as const;
  } catch {
    return "error" as const;
  }
}

function isPublicHttpsUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (
      host === "localhost" ||
      host.endsWith(".localhost") ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      host === "::1" ||
      host === "127.0.0.1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return host.includes(".");
  } catch {
    return false;
  }
}

const reply = (status: number, error?: string) =>
  NextResponse.json(error ? { error } : { ok: true }, { status });

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max + 1) : "";

/** POST /api/submissions : saves a website suggested by a visitor. */
export async function POST(request: NextRequest) {
  // Browsers send JSON from our own form; this also blocks cross-site form posts.
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply(415, "Send JSON.");
  }
  const raw = await request.text();
  if (raw.length > 5000) return reply(413, "That submission is too long.");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "That submission could not be read.");
  }
  // A field people never see. Only automated senders fill it in.
  if (body?.website) return reply(201);

  const name = text(body?.name, 100);
  const url = text(body?.url, 300);
  const tagline = text(body?.tagline, 120);
  const category = text(body?.category, 60);
  const email = text(body?.email, 200);

  if (name.length < 2 || name.length > 100) return reply(400, "Enter a name of 2 to 100 characters.");
  if (!isPublicHttpsUrl(url) || url.length > 300) {
    return reply(400, "Enter a full public website address starting with https://");
  }
  if (tagline.length < 5 || tagline.length > 120) return reply(400, "Describe it in 5 to 120 characters.");
  if (!CATEGORIES.some((c) => c.slug === category)) return reply(400, "Choose a category.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 200) {
    return reply(400, "Enter a valid email address.");
  }

  const list = (value: unknown) =>
    Array.isArray(value) ? value.slice(0, 10).map((item) => text(item, 40)) : [];
  const details = {
    subcategory: text(body.subcategory, 80),
    maker: text(body.maker, 100),
    handle: text(body.handle, 60),
    pricing: text(body.pricing, 20),
    track: text(body.track, 20),
    platforms: list(body.platforms),
    disclosures: list(body.disclosures),
  };

  if (!supabaseConfig()) {
    const localResult = saveSubmissionLocally({ name, url, tagline, category, email, details });
    if (localResult === "duplicate") return reply(409, "That address is already waiting for review.");
    if (localResult === "error") return reply(503, "Submissions require database storage in this environment.");
    return reply(201);
  }

  try {
    const response = await supabaseRequest("submissions", {
      method: "POST",
      headers: { "content-type": "application/json", prefer: "return=minimal" },
      body: JSON.stringify({ name, url, tagline, category, email, details }),
    });
    if (response.ok) return reply(201);

    const problem = await response.json().catch(() => ({}));
    if (problem.code === "23505") return reply(409, "That address is already waiting for review.");
    if (problem.message === "submission_limit") {
      return reply(429, "We have received many suggestions. Please try again later.");
    }
    console.error("submission rejected", response.status, problem.code);
  } catch (error) {
    console.warn("Supabase unavailable, saving submission locally:", (error as Error).name);
    const localResult = saveSubmissionLocally({ name, url, tagline, category, email, details });
    if (localResult === "duplicate") return reply(409, "That address is already waiting for review.");
    if (localResult === "error") return reply(503, "Submissions are temporarily unavailable.");
    return reply(201);
  }
  return reply(502, "Your suggestion could not be saved. Please try again.");
}
