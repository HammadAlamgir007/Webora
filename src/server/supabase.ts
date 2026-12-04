/**
 * A small client for Supabase's REST API. Server only.
 * The key is the *publishable* one; database rules decide what it may do.
 * Never put a secret or service-role key in this project.
 */
import "server-only";

export function supabaseConfig() {
  if (process.env.USE_LOCAL_DATA === "true" || process.env.SIFTLY_USE_LOCAL_DATA === "true") {
    return null;
  }
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (key.startsWith("sb_secret_")) {
    throw new Error("SUPABASE_PUBLISHABLE_KEY holds a secret key. Use the publishable key.");
  }
  return { url, key };
}

export async function supabaseRequest(path: string, init: RequestInit = {}) {
  const config = supabaseConfig();
  if (!config) throw new Error("Supabase is not configured");
  return fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    // Publishable keys go in the apikey header only.
    headers: { ...init.headers, apikey: config.key },
    signal: AbortSignal.timeout(5_000),
  });
}
