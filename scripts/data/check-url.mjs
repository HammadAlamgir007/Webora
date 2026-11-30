/** Requests a website once. Used by the link report and the importer. */
export async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; link-check/1.0)", accept: "text/html" },
    });
    await response.body?.cancel();
    const { status } = response;
    // 401, 403 and 429 usually mean the site refuses scripts, not that it is gone.
    const result = response.ok ? "ok" : [401, 403, 429].includes(status) ? "blocked" : "failed";
    return { status, result, finalUrl: response.url };
  } catch (error) {
    return { status: error.cause?.code ?? error.name, result: "failed", finalUrl: "" };
  }
}

/** Runs `task` over every item, a few at a time. */
export async function inParallel(items, limit, task) {
  const queue = [...items.entries()];
  const results = new Array(items.length);
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        results[next[0]] = await task(next[1]);
      }
    })
  );
  return results;
}
