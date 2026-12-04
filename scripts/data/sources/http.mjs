/**
 * Shared HTTP helper with bounded timeouts and polite 429/5xx retry backoff.
 */
export const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchWithRetry(url, init = {}, { retries = 2, timeoutMs = 20_000 } = {}) {
  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (response.ok) return response;
      if ((response.status === 429 || response.status >= 500) && attempt < retries) {
        const retryAfter = Number(response.headers.get("retry-after")) || 5 * (attempt + 1);
        await pause(Math.min(retryAfter, 60) * 1000);
        continue;
      }
      throw new Error(`HTTP ${response.status} from ${new URL(url).hostname}`);
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await pause(1500 * (attempt + 1));
        continue;
      }
    }
  }
  throw lastError ?? new Error("Request failed");
}
