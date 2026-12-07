export interface JwtDecodeResult {
  ok: boolean;
  error?: string;
  header?: Record<string, unknown>;
  payload?: Record<string, unknown>;
  signaturePresent?: boolean;
  status?: "valid" | "expired" | "not_active" | "no_exp";
  statusDetail?: string;
}

export interface HttpStatusEntry {
  code: number;
  title: string;
  group: "1xx" | "2xx" | "3xx" | "4xx" | "5xx";
  meaning: string;
  tip: string;
}

export interface ParsedCurl {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: string | null;
  basicAuth: string | null;
}

export function cleanWordTokens(text: string): string[] {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);
}

export function toTitleCase(text: string): string {
  return text.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export function toSentenceCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase());
}

export function toCamelCase(text: string): string {
  const words = cleanWordTokens(text);
  return words
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

export function toSnakeCase(text: string): string {
  return cleanWordTokens(text)
    .map((w) => w.toLowerCase())
    .join("_");
}

export function makeSlug(text: string): string {
  return cleanWordTokens(text)
    .map((w) => w.toLowerCase())
    .join("-");
}

export function sortJsonValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortJsonValue);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, sortJsonValue(v)])
    );
  }
  return value;
}

export function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary);
}

export function decodeBase64Utf8(text: string): string {
  const cleaned = text.trim().replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (cleaned.length % 4)) % 4;
  const padded = cleaned + "=".repeat(padLen);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function decodeJwt(token: string): JwtDecodeResult {
  const cleaned = token.trim().replace(/^Bearer\s+/i, "");
  if (!cleaned) return { ok: false, error: "Paste a JWT string (header.payload.signature)." };
  const parts = cleaned.split(".");
  if (parts.length < 2 || parts.length > 3) {
    return {
      ok: false,
      error: "A valid JWT must have 2 or 3 dot-separated Base64URL segments.",
    };
  }
  try {
    const header = JSON.parse(decodeBase64Utf8(parts[0])) as Record<string, unknown>;
    const payload = JSON.parse(decodeBase64Utf8(parts[1])) as Record<string, unknown>;
    const nowSec = Math.floor(Date.now() / 1000);
    const exp = typeof payload.exp === "number" ? payload.exp : undefined;
    const nbf = typeof payload.nbf === "number" ? payload.nbf : undefined;

    let status: JwtDecodeResult["status"] = "no_exp";
    let statusDetail = "No exp claim present in payload.";
    if (typeof nbf === "number" && nowSec < nbf) {
      status = "not_active";
      statusDetail = `Not active until ${new Date(nbf * 1000).toISOString()}`;
    } else if (typeof exp === "number") {
      if (exp < nowSec) {
        status = "expired";
        statusDetail = `Expired ${Math.round((nowSec - exp) / 60)} min ago (${new Date(exp * 1000).toISOString()})`;
      } else {
        status = "valid";
        statusDetail = `Expires at ${new Date(exp * 1000).toISOString()}`;
      }
    }

    return {
      ok: true,
      header,
      payload,
      signaturePresent: Boolean(parts[2] && parts[2].length > 0),
      status,
      statusDetail,
    };
  } catch {
    return {
      ok: false,
      error: "Could not decode Base64URL JSON sections in this token.",
    };
  }
}

function tokenizeShellArgs(input: string): string[] {
  const normalized = input.replace(/\\\r?\n/g, " ").trim();
  const tokens: string[] = [];
  let current = "";
  let quote: "'" | '"' | null = null;

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (quote) {
      if (ch === "\\" && quote === '"' && i + 1 < normalized.length) {
        current += normalized[++i];
      } else if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
    } else if (ch === "'" || ch === '"') {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
    } else if (ch === "\\" && i + 1 < normalized.length) {
      current += normalized[++i];
    } else {
      current += ch;
    }
  }
  if (current) tokens.push(current);
  return tokens;
}

export function parseCurlCommand(command: string): ParsedCurl | { error: string } {
  const tokens = tokenizeShellArgs(command);
  if (tokens.length === 0) return { error: "Paste a cURL command to convert." };

  const startIdx = tokens[0].toLowerCase() === "curl" ? 1 : 0;
  let method = "";
  let url = "";
  const headers: Record<string, string> = {};
  const dataParts: string[] = [];
  let basicAuth: string | null = null;
  let useGet = false;

  for (let i = startIdx; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok === "-X" || tok === "--request") {
      method = (tokens[++i] ?? "GET").toUpperCase();
    } else if (tok.startsWith("-X") && tok.length > 2) {
      method = tok.slice(2).toUpperCase();
    } else if (tok === "-H" || tok === "--header") {
      const hdr = tokens[++i] ?? "";
      const colonIdx = hdr.indexOf(":");
      if (colonIdx > 0) {
        const key = hdr.slice(0, colonIdx).trim();
        const val = hdr.slice(colonIdx + 1).trim();
        headers[key] = val;
      }
    } else if (
      tok === "-d" ||
      tok === "--data" ||
      tok === "--data-raw" ||
      tok === "--data-binary" ||
      tok === "--data-urlencode"
    ) {
      dataParts.push(tokens[++i] ?? "");
    } else if (tok === "-u" || tok === "--user") {
      basicAuth = tokens[++i] ?? "";
    } else if (tok === "-G" || tok === "--get") {
      useGet = true;
    } else if (!tok.startsWith("-") && !url) {
      url = tok;
    }
  }

  if (!url) return { error: "No URL found inside the cURL command." };
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

  const body = dataParts.length > 0 ? dataParts.join("&") : null;
  if (!method) method = body && !useGet ? "POST" : "GET";

  if (basicAuth && !headers.Authorization && !headers.authorization) {
    headers.Authorization = `Basic ${encodeBase64Utf8(basicAuth)}`;
  }

  return { method, url, headers, body, basicAuth };
}

export function renderCurlTarget(
  parsed: ParsedCurl,
  target: "fetch" | "python" | "axios" | "java"
): string {
  const hdrEntries = Object.entries(parsed.headers);
  const prettyHdrObj = JSON.stringify(parsed.headers, null, 2);

  if (target === "fetch") {
    const lines = [`const response = await fetch(${JSON.stringify(parsed.url)}, {`];
    lines.push(`  method: ${JSON.stringify(parsed.method)},`);
    if (hdrEntries.length > 0) {
      lines.push(`  headers: ${prettyHdrObj.replace(/\n/g, "\n  ")},`);
    }
    if (parsed.body) {
      lines.push(`  body: ${JSON.stringify(parsed.body)},`);
    }
    lines.push("});");
    lines.push("const data = await response.json();");
    return lines.join("\n");
  }

  if (target === "axios") {
    const lines = ["import axios from 'axios';", "", "const { data } = await axios({"];
    lines.push(`  method: ${JSON.stringify(parsed.method.toLowerCase())},`);
    lines.push(`  url: ${JSON.stringify(parsed.url)},`);
    if (hdrEntries.length > 0) {
      lines.push(`  headers: ${prettyHdrObj.replace(/\n/g, "\n  ")},`);
    }
    if (parsed.body) {
      lines.push(`  data: ${JSON.stringify(parsed.body)},`);
    }
    lines.push("});");
    return lines.join("\n");
  }

  if (target === "python") {
    const lines = ["import requests", ""];
    if (hdrEntries.length > 0) {
      lines.push(`headers = ${prettyHdrObj}`);
    }
    if (parsed.body) {
      lines.push(`data = ${JSON.stringify(parsed.body)}`);
    }
    const args = [`${JSON.stringify(parsed.method)},`, JSON.stringify(parsed.url)];
    if (hdrEntries.length > 0) args.push("headers=headers");
    if (parsed.body) args.push("data=data");
    lines.push(`response = requests.request(${args.join(", ")})`);
    lines.push("print(response.status_code, response.text)");
    return lines.join("\n");
  }

  // Java 11+ HttpClient
  const javaLines = [
    "import java.net.URI;",
    "import java.net.http.*;",
    "",
    "HttpClient client = HttpClient.newHttpClient();",
    "HttpRequest request = HttpRequest.newBuilder()",
    `    .uri(URI.create(${JSON.stringify(parsed.url)}))`,
  ];
  for (const [k, v] of hdrEntries) {
    javaLines.push(`    .header(${JSON.stringify(k)}, ${JSON.stringify(v)})`);
  }
  const bodyExpr = parsed.body
    ? `HttpRequest.BodyPublishers.ofString(${JSON.stringify(parsed.body)})`
    : "HttpRequest.BodyPublishers.noBody()";
  javaLines.push(`    .method(${JSON.stringify(parsed.method)}, ${bodyExpr})`);
  javaLines.push("    .build();");
  javaLines.push("HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());");
  return javaLines.join("\n");
}

export const REGEX_PRESETS: { label: string; pattern: string; flags: string; sample: string }[] = [
  { label: "Email", pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", flags: "g", sample: "Contact dev@webora.org or ops@example.com for support." },
  { label: "UUID v4", pattern: "\\b[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\\b", flags: "gi", sample: "request_id=550e8400-e29b-41d4-a716-446655440000" },
  { label: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", flags: "g", sample: "Upstream connected from 203.0.113.42 via 198.51.100.7" },
  { label: "ISO Date", pattern: "(\\d{4})-(\\d{2})-(\\d{2})", flags: "g", sample: "Released 2026-12-07 and verified 2026-12-05." },
  { label: "SemVer", pattern: "v?(\\d+)\\.(\\d+)\\.(\\d+)(?:-([0-9A-Za-z.-]+))?", flags: "g", sample: "Upgraded next@16.0.3 and react@19.2.1-rc.1" },
];

export const HTTP_STATUS_CODES: HttpStatusEntry[] = [
  { code: 100, title: "Continue", group: "1xx", meaning: "Client may proceed with sending a large request body.", tip: "Seen with Expect: 100-continue cURL uploads." },
  { code: 101, title: "Switching Protocols", group: "1xx", meaning: "Server upgraded connection (commonly HTTP to WebSocket).", tip: "Check Upgrade: websocket headers on proxy servers." },
  { code: 200, title: "OK", group: "2xx", meaning: "Request succeeded cleanly.", tip: "Confirm JSON payload structure or caching headers." },
  { code: 201, title: "Created", group: "2xx", meaning: "POST created a new server resource.", tip: "Best practice: include Location header with created URI." },
  { code: 204, title: "No Content", group: "2xx", meaning: "Success with intentionally empty response body (common for DELETE/OPTIONS).", tip: "Do not call response.json() on 204 responses." },
  { code: 301, title: "Moved Permanently", group: "3xx", meaning: "Resource URL changed forever; caches & search engines follow destination.", tip: "Note: clients may convert POST to GET; use 308 for API redirects." },
  { code: 302, title: "Found (Temporary Redirect)", group: "3xx", meaning: "Temporary redirect location.", tip: "Common in OAuth login flows." },
  { code: 304, title: "Not Modified", group: "3xx", meaning: "Cached ETag or Last-Modified asset is still valid.", tip: "Saves bandwidth when browser revalidates assets." },
  { code: 307, title: "Temporary Redirect", group: "3xx", meaning: "Temporary redirect preserving exact HTTP method and body.", tip: "Safer than 302 for POST endpoints." },
  { code: 308, title: "Permanent Redirect", group: "3xx", meaning: "Permanent redirect preserving HTTP method and payload.", tip: "Preferred over 301 for REST endpoints." },
  { code: 400, title: "Bad Request", group: "4xx", meaning: "Malformed JSON, invalid query param, or missing required schema field.", tip: "Validate request Content-Type: application/json and payload types." },
  { code: 401, title: "Unauthorized", group: "4xx", meaning: "Missing, expired, or invalid authentication credentials / JWT.", tip: "Inspect Authorization Bearer token expiry in JWT Decoder." },
  { code: 403, title: "Forbidden", group: "4xx", meaning: "Authenticated caller lacks permission/role/CORS/WAF clearance.", tip: "Check RBAC scopes, IP allowlists, or CORS Origin headers." },
  { code: 404, title: "Not Found", group: "4xx", meaning: "Endpoint route or resource ID does not exist.", tip: "Verify trailing slashes, base path, and API version prefix." },
  { code: 405, title: "Method Not Allowed", group: "4xx", meaning: "Route exists but rejects that HTTP verb (e.g. GET instead of POST).", tip: "Inspect Allow response header." },
  { code: 409, title: "Conflict", group: "4xx", meaning: "State conflict such as duplicate email or stale optimistic version.", tip: "Return actionable conflict field in error JSON." },
  { code: 413, title: "Content Too Large", group: "4xx", meaning: "Upload payload exceeded reverse proxy or API body limit.", tip: "Check Nginx client_max_body_size or serverless payload limits." },
  { code: 415, title: "Unsupported Media Type", group: "4xx", meaning: "Server expects application/json or multipart/form-data instead of sent Content-Type.", tip: "Set explicit Content-Type header on client request." },
  { code: 422, title: "Unprocessable Content", group: "4xx", meaning: "JSON syntax is valid, but field validation rules failed.", tip: "Common in FastAPI/Pydantic and Zod API validation responses." },
  { code: 429, title: "Too Many Requests", group: "4xx", meaning: "Rate limiter triggered on IP or API key.", tip: "Honor Retry-After header and add exponential backoff." },
  { code: 500, title: "Internal Server Error", group: "5xx", meaning: "Unhandled server exception or crash.", tip: "Check backend logs, Sentry traces, or database connection errors." },
  { code: 502, title: "Bad Gateway", group: "5xx", meaning: "Upstream proxy/load balancer received invalid response or crashed container.", tip: "Check app healthcheck port and container OOM logs." },
  { code: 503, title: "Service Unavailable", group: "5xx", meaning: "Server temporarily overloaded, starting up, or under maintenance.", tip: "Verify readiness probes and connection pool exhaustion." },
  { code: 504, title: "Gateway Timeout", group: "5xx", meaning: "Proxy timed out waiting on slow backend query or external call.", tip: "Move long work to background queues or tune upstream timeout." },
];
