"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Braces,
  CaseSensitive,
  Check,
  ClipboardCopy,
  Clock,
  FileCode2,
  Fingerprint,
  Globe,
  Hash,
  KeyRound,
  Palette,
  Regex,
  ShieldCheck,
  Sparkles,
  Type,
  Wand2,
} from "lucide-react";
import {
  playClickSound,
  playCopySound,
  playErrorSound,
} from "@/lib/sound";
import {
  HTTP_STATUS_CODES,
  REGEX_PRESETS,
  decodeBase64Utf8,
  decodeJwt,
  encodeBase64Utf8,
  makeSlug,
  parseCurlCommand,
  renderCurlTarget,
  sortJsonValue,
  toCamelCase,
  toSentenceCase,
  toSnakeCase,
  toTitleCase,
} from "@/lib/dev-utils";

type ToolId =
  | "json"
  | "jwt"
  | "regex"
  | "base64"
  | "timestamp"
  | "uuid"
  | "curl"
  | "http"
  | "counter"
  | "case"
  | "color"
  | "slug";

const TOOLS: {
  id: ToolId;
  label: string;
  hint: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "json", label: "JSON Formatter", hint: "Validate, pretty-print, sort & minify", badge: "Dev", icon: Braces },
  { id: "jwt", label: "JWT Decoder", hint: "Header, claims & exp check", badge: "Dev", icon: KeyRound },
  { id: "regex", label: "Regex Tester", hint: "Live matches & capture groups", badge: "Dev", icon: Regex },
  { id: "base64", label: "Base64", hint: "UTF-8 safe encode / decode", badge: "Dev", icon: Hash },
  { id: "timestamp", label: "Timestamp Converter", hint: "Unix sec/ms <-> ISO & UTC", badge: "Dev", icon: Clock },
  { id: "uuid", label: "UUID Generator", hint: "Crypto v4 batch IDs", badge: "Dev", icon: Fingerprint },
  { id: "curl", label: "cURL Converter", hint: "fetch, Python, axios, Java", badge: "Dev", icon: FileCode2 },
  { id: "http", label: "HTTP Statuses", hint: "Search 1xx–5xx response guide", badge: "Ref", icon: Globe },
  { id: "counter", label: "Word Counter", hint: "Words, characters, reading time", icon: Type },
  { id: "case", label: "Case Converter", hint: "Title, camel, snake, kebab", icon: CaseSensitive },
  { id: "color", label: "Color Converter", hint: "HEX, RGB, HSL", icon: Palette },
  { id: "slug", label: "Slug Generator", hint: "URL-safe clean paths", icon: Wand2 },
];

const VALID_IDS = new Set<string>(TOOLS.map((t) => t.id));

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean.split("").map((char) => char + char).join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function generateUuidBatch(count: number, uppercase: boolean, noHyphens: boolean): string[] {
  const safeCount = Math.min(Math.max(count, 1), 25);
  return Array.from({ length: safeCount }, () => {
    let raw: string =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : "00000000-0000-4000-8000-000000000000".replace(/[08]/g, (c) =>
            (Number(c) ^ ((Math.random() * 16) >> 0)).toString(16)
          );
    if (noHyphens) raw = raw.replace(/-/g, "");
    return uppercase ? raw.toUpperCase() : raw;
  });
}

export function QuickUtilities() {
  const searchParams = useSearchParams();
  const paramTool = searchParams.get("tool") ?? "";
  const [active, setActive] = useState<ToolId>(
    VALID_IDS.has(paramTool) ? (paramTool as ToolId) : "json"
  );
  const [copied, setCopied] = useState(false);

  // Existing states
  const [text, setText] = useState("");
  const [caseText, setCaseText] = useState("");
  const [jsonText, setJsonText] = useState(
    '{"name":"Webora","sdlc":"Development & Engineering","localOnly":true,"tools":["json","jwt","regex","curl"]}'
  );
  const [base64Text, setBase64Text] = useState("");
  const [base64Mode, setBase64Mode] = useState<"encode" | "decode">("encode");
  const [hex, setHex] = useState("#0D9488");
  const [slugText, setSlugText] = useState("");

  // New dev utility states
  const [jwtText, setJwtText] = useState("");
  const [regexPattern, setRegexPattern] = useState("(\\d{4})-(\\d{2})-(\\d{2})");
  const [regexFlags, setRegexFlags] = useState("g");
  const [regexSample, setRegexSample] = useState(
    "Release dates: 2026-12-05 and 2026-12-07 verified."
  );
  const [unixInput, setUnixInput] = useState("1796620800");
  const [isoInput, setIsoInput] = useState("2026-12-07T08:00:00.000Z");
  const [uuidCount, setUuidCount] = useState(5);
  const [uuidUpper, setUuidUpper] = useState(false);
  const [uuidNoHyphens, setUuidNoHyphens] = useState(false);
  const [uuids, setUuids] = useState<string[]>([
    "550e8400-e29b-41d4-a716-446655440000",
  ]);
  const [curlInput, setCurlInput] = useState(
    'curl -X POST https://api.example.com/v1/tokens \\\n  -H "Content-Type: application/json" \\\n  -d \'{"grant":"read"}\''
  );
  const [curlTarget, setCurlTarget] = useState<"fetch" | "python" | "axios" | "java">("fetch");
  const [httpFilter, setHttpFilter] = useState("");
  const [httpGroup, setHttpGroup] = useState<string>("All");

  const stats = useMemo(() => {
    const words = countWords(text);
    return {
      words,
      characters: text.length,
      charactersNoSpaces: text.replace(/\s/g, "").length,
      sentences: text.trim()
        ? text.split(/[.!?]+/).filter((part) => part.trim().length > 0).length
        : 0,
      paragraphs: text.trim()
        ? text.split(/\n{2,}/).filter((part) => part.trim().length > 0).length
        : 0,
      readingTime: Math.max(1, Math.ceil(words / 220)),
    };
  }, [text]);

  const jsonOutput = useMemo(() => {
    if (!jsonText.trim()) return { ok: true, value: "", bytes: 0, keys: 0 };
    try {
      const parsed = JSON.parse(jsonText);
      const formatted = JSON.stringify(parsed, null, 2);
      const keys =
        parsed && typeof parsed === "object"
          ? Object.keys(parsed as Record<string, unknown>).length
          : 0;
      return {
        ok: true,
        value: formatted,
        bytes: new TextEncoder().encode(jsonText).length,
        keys,
      };
    } catch (error) {
      return {
        ok: false,
        value: error instanceof Error ? error.message : "Invalid JSON",
        bytes: 0,
        keys: 0,
      };
    }
  }, [jsonText]);

  const base64Output = useMemo(() => {
    if (!base64Text.trim()) return { ok: true, value: "" };
    try {
      return {
        ok: true,
        value:
          base64Mode === "encode"
            ? encodeBase64Utf8(base64Text)
            : decodeBase64Utf8(base64Text),
      };
    } catch {
      return {
        ok: false,
        value: "That does not look like valid Base64 text.",
      };
    }
  }, [base64Text, base64Mode]);

  const jwtOutput = useMemo(() => decodeJwt(jwtText), [jwtText]);

  const regexOutput = useMemo(() => {
    if (!regexPattern) return { ok: true as const, matches: [] };
    try {
      const safeFlags = regexFlags.includes("g") ? regexFlags : `${regexFlags}g`;
      const re = new RegExp(regexPattern, safeFlags);
      const matches: { text: string; index: number; groups: string[] }[] = [];
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(regexSample)) !== null && guard < 100) {
        guard++;
        matches.push({
          text: m[0],
          index: m.index,
          groups: m.slice(1).map((g) => g ?? ""),
        });
        if (m[0] === "") re.lastIndex++;
      }
      return { ok: true as const, matches };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Invalid regular expression",
        matches: [],
      };
    }
  }, [regexPattern, regexFlags, regexSample]);

  const timestampOutput = useMemo(() => {
    const raw = unixInput.trim();
    if (!raw) return null;
    const n = Number(raw);
    if (!Number.isFinite(n)) return null;
    const ms = Math.abs(n) < 1e11 ? n * 1000 : n;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return null;
    return {
      iso: d.toISOString(),
      utc: d.toUTCString(),
      local: d.toLocaleString(),
      seconds: Math.floor(ms / 1000),
      millis: Math.round(ms),
    };
  }, [unixInput]);

  const curlOutput = useMemo(() => {
    const parsed = parseCurlCommand(curlInput);
    if ("error" in parsed) return { ok: false as const, code: parsed.error };
    return { ok: true as const, code: renderCurlTarget(parsed, curlTarget) };
  }, [curlInput, curlTarget]);

  const filteredHttpCodes = useMemo(() => {
    const q = httpFilter.trim().toLowerCase();
    return HTTP_STATUS_CODES.filter((item) => {
      if (httpGroup !== "All" && item.group !== httpGroup) return false;
      if (!q) return true;
      return (
        String(item.code).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.tip.toLowerCase().includes(q)
      );
    });
  }, [httpFilter, httpGroup]);

  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  const slugOutput = makeSlug(slugText);

  const copy = async (value: string) => {
    if (!value) {
      playErrorSound();
      return;
    }
    playCopySound();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const activeTool = TOOLS.find((tool) => tool.id === active) ?? TOOLS[0];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full pt-8 pb-5 px-5 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-2.5">
              Developer &amp; quick utilities, zero uploads.
            </h1>
            <p className="text-body-lg text-[#414753] leading-relaxed">
              Twelve local tools running 100% inside this browser tab — format JSON, inspect JWT claims, test regex, convert cURL or timestamps, and check HTTP status codes without leaking tokens.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/[0.06] text-[11px] text-[#414753] shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Client-side only · nothing leaves your browser
            </span>
            <Link
              href="/dev"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#0D9488]/25 text-[12.5px] font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
            >
              Browse full Development &amp; Engineering Toolkit →
            </Link>
          </div>
        </div>
      </section>

      {/* Tool shell */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Tabs */}
          <aside className="lg:col-span-3">
            <div className="ds-panel p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                const isActive = active === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    data-sound="key"
                    onClick={() => setActive(tool.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left whitespace-nowrap lg:whitespace-normal transition-colors flex-shrink-0 lg:w-full cursor-pointer ${
                      isActive
                        ? "bg-[#171717] text-white shadow-xs"
                        : "text-[#404040] hover:bg-[#F5F5F7]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive ? "text-white" : "text-[#0D9488]"
                        }`}
                      />
                      <span className="min-w-0">
                        <span className="block text-body-sm font-semibold">
                          {tool.label}
                        </span>
                        <span
                          className={`hidden lg:block text-[11.5px] ${
                            isActive ? "text-white/70" : "text-neutral-500"
                          }`}
                        >
                          {tool.hint}
                        </span>
                      </span>
                    </span>
                    {tool.badge && (
                      <span
                        className={`hidden lg:inline-block px-2 py-0.5 rounded-md text-[10.5px] font-mono uppercase ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-[#F0FDFA] text-[#0F766E]"
                        }`}
                      >
                        {tool.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block mt-3 p-4 rounded-[22px] bg-[#F9F9FB] border border-black/[0.04]">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1D1D1F]">
                  Security guarantee
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-relaxed">
                Every transformation runs synchronously using browser APIs only. Never send production secrets or tokens to external websites.
              </p>
            </div>
          </aside>

          {/* Panel */}
          <div className="lg:col-span-9 bg-white rounded-[24px] border border-[#E5E5EA] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-black/[0.05]">
              <div>
                <h2 className="text-headline-md text-[#1D1D1F]">
                  {activeTool.label}
                </h2>
                <p className="text-[11px] text-neutral-400">
                  {activeTool.hint}
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Local only
              </span>
            </div>

            <div className="p-5 md:p-6">
              {active === "json" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    rows={7}
                    spellCheck={false}
                    placeholder='{"hello":"world"}'
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white resize-y"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => {
                        try {
                          setJsonText(JSON.stringify(JSON.parse(jsonText), null, 2));
                          playClickSound("pop");
                        } catch {
                          playErrorSound();
                        }
                      }}
                      className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black cursor-pointer"
                    >
                      Format
                    </button>
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => {
                        try {
                          setJsonText(JSON.stringify(JSON.parse(jsonText)));
                          playClickSound("pop");
                        } catch {
                          playErrorSound();
                        }
                      }}
                      className="apple-press px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA] cursor-pointer"
                    >
                      Minify
                    </button>
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => {
                        try {
                          setJsonText(
                            JSON.stringify(sortJsonValue(JSON.parse(jsonText)), null, 2)
                          );
                          playClickSound("pop");
                        } catch {
                          playErrorSound();
                        }
                      }}
                      className="apple-press px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA] cursor-pointer"
                    >
                      Sort Keys
                    </button>
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => copy(jsonOutput.value)}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA] cursor-pointer"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" /> Copy
                    </button>
                    {jsonOutput.ok && jsonText.trim() && (
                      <span className="text-[11px] font-mono text-neutral-500">
                        {jsonOutput.bytes} bytes · {jsonOutput.keys} top keys
                      </span>
                    )}
                    {copied && (
                      <span className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copied
                      </span>
                    )}
                  </div>
                  {!jsonOutput.ok ? (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700 font-mono">
                      {jsonOutput.value}
                    </div>
                  ) : (
                    <pre className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03] font-mono text-[12px] text-[#1D1D1F] overflow-x-auto max-h-80">
                      {jsonOutput.value || "—"}
                    </pre>
                  )}
                </div>
              )}

              {active === "jwt" && (
                <div className="flex flex-col gap-4">
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-[12px] text-amber-950">
                    Inspect claims locally without network uploads. Note: claim decoding reads Base64URL header/payload only; verify HMAC/RSA signatures server-side.
                  </div>
                  <textarea
                    value={jwtText}
                    onChange={(e) => setJwtText(e.target.value)}
                    rows={4}
                    spellCheck={false}
                    placeholder="Paste eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white resize-y"
                  />
                  {!jwtOutput.ok ? (
                    <div className="p-3.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-[12px] text-[#414753]">
                      {jwtOutput.error}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <span
                          className={`px-2.5 py-1 rounded-full font-semibold ${
                            jwtOutput.status === "expired"
                              ? "bg-red-50 text-red-700 border border-red-200"
                              : jwtOutput.status === "valid"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-[#F5F5F7] text-[#414753]"
                          }`}
                        >
                          {jwtOutput.statusDetail}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[11px] text-neutral-600">
                          Signature segment: {jwtOutput.signaturePresent ? "Present" : "Missing"}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-[#F9F9FB] border border-black/[0.04] p-3.5">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#0F766E]">
                              Header (Algorithm &amp; Type)
                            </span>
                            <button
                              type="button"
                              data-sound="none"
                              onClick={() => copy(JSON.stringify(jwtOutput.header, null, 2))}
                              className="text-[11px] font-semibold text-[#0D9488] hover:underline cursor-pointer"
                            >
                              Copy
                            </button>
                          </div>
                          <pre className="font-mono text-[11.5px] text-[#1D1D1F] overflow-x-auto">
                            {JSON.stringify(jwtOutput.header, null, 2)}
                          </pre>
                        </div>
                        <div className="rounded-2xl bg-[#F9F9FB] border border-black/[0.04] p-3.5">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#0F766E]">
                              Payload Claims
                            </span>
                            <button
                              type="button"
                              data-sound="none"
                              onClick={() => copy(JSON.stringify(jwtOutput.payload, null, 2))}
                              className="text-[11px] font-semibold text-[#0D9488] hover:underline cursor-pointer"
                            >
                              Copy
                            </button>
                          </div>
                          <pre className="font-mono text-[11.5px] text-[#1D1D1F] overflow-x-auto max-h-72">
                            {JSON.stringify(jwtOutput.payload, null, 2)}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {active === "regex" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {REGEX_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        data-sound="pop"
                        onClick={() => {
                          setRegexPattern(preset.pattern);
                          setRegexFlags(preset.flags);
                          setRegexSample(preset.sample);
                        }}
                        className="px-2.5 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#CCFBF1]/60 text-[11.5px] font-medium text-[#1D1D1F] cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      value={regexPattern}
                      onChange={(e) => setRegexPattern(e.target.value)}
                      spellCheck={false}
                      placeholder="Regular expression..."
                      className="sm:col-span-3 px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.06] font-mono text-[12.5px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                    />
                    <input
                      type="text"
                      value={regexFlags}
                      onChange={(e) => setRegexFlags(e.target.value.replace(/[^gimsuyd]/g, ""))}
                      spellCheck={false}
                      placeholder="Flags (gim)"
                      className="px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.06] font-mono text-[12.5px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                    />
                  </div>
                  <textarea
                    value={regexSample}
                    onChange={(e) => setRegexSample(e.target.value)}
                    rows={4}
                    spellCheck={false}
                    placeholder="Test string..."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                  />
                  {!regexOutput.ok ? (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700 font-mono">
                      {regexOutput.error}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-[12px] font-semibold text-[#0F766E]">
                        {regexOutput.matches.length}{" "}
                        {regexOutput.matches.length === 1 ? "match" : "matches"} found
                      </p>
                      <div className="space-y-1.5 max-h-60 overflow-y-auto">
                        {regexOutput.matches.map((m, idx) => (
                          <div
                            key={`${m.index}-${idx}`}
                            className="p-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.04] font-mono text-[11.5px] flex flex-wrap items-center justify-between gap-2"
                          >
                            <span>
                              <strong className="text-[#0F766E]">Match #{idx + 1}:</strong>{" "}
                              <span className="bg-[#CCFBF1] px-1.5 py-0.5 rounded text-[#141416]">
                                {m.text || "(empty)"}
                              </span>
                            </span>
                            <span className="text-neutral-500">
                              index {m.index}
                              {m.groups.length > 0 ? ` · groups: [${m.groups.join(", ")}]` : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {active === "base64" && (
                <div className="flex flex-col gap-4">
                  <div className="inline-flex p-1 rounded-full bg-[#F5F5F7] self-start">
                    {(["encode", "decode"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        data-sound="key"
                        onClick={() => setBase64Mode(mode)}
                        className={`px-4 py-1.5 rounded-full text-label-md font-medium capitalize transition-colors cursor-pointer ${
                          base64Mode === mode
                            ? "bg-white text-[#1D1D1F] shadow-sm"
                            : "text-neutral-500"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={base64Text}
                    onChange={(e) => setBase64Text(e.target.value)}
                    rows={6}
                    spellCheck={false}
                    placeholder={
                      base64Mode === "encode"
                        ? "Type UTF-8 text to encode..."
                        : "Paste Base64 or Base64URL to decode..."
                    }
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white resize-y"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => copy(base64Output.value)}
                      disabled={!base64Output.ok}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black disabled:opacity-40 cursor-pointer"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" /> Copy output
                    </button>
                    {copied && (
                      <span className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copied
                      </span>
                    )}
                  </div>
                  {!base64Output.ok ? (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700">
                      {base64Output.value}
                    </div>
                  ) : (
                    <pre className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03] font-mono text-[12px] text-[#1D1D1F] overflow-x-auto whitespace-pre-wrap break-all">
                      {base64Output.value || "—"}
                    </pre>
                  )}
                </div>
              )}

              {active === "timestamp" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={unixInput}
                      onChange={(e) => setUnixInput(e.target.value)}
                      placeholder="Unix seconds or milliseconds (e.g. 1796620800)"
                      className="flex-1 min-w-52 px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.06] font-mono text-[13px] text-[#1D1D1F]"
                    />
                    <button
                      type="button"
                      data-sound="pop"
                      onClick={() => {
                        const now = new Date();
                        setUnixInput(String(Math.floor(now.getTime() / 1000)));
                        setIsoInput(now.toISOString());
                      }}
                      className="apple-press px-4 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-semibold hover:bg-black cursor-pointer"
                    >
                      Set to Now
                    </button>
                  </div>

                  {timestampOutput ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { label: "ISO 8601 (UTC)", value: timestampOutput.iso },
                        { label: "UTC String", value: timestampOutput.utc },
                        { label: "Unix Seconds", value: String(timestampOutput.seconds) },
                        { label: "Unix Milliseconds", value: String(timestampOutput.millis) },
                      ].map((row) => (
                        <button
                          key={row.label}
                          type="button"
                          data-sound="none"
                          onClick={() => copy(row.value)}
                          className="p-3 rounded-xl bg-[#F9F9FB] border border-black/[0.04] text-left hover:bg-[#F5F5F7] cursor-pointer"
                        >
                          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                            {row.label}
                          </p>
                          <p className="font-mono text-[12px] text-[#1D1D1F] mt-0.5 truncate">
                            {row.value}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[12px] text-red-700">Enter a numeric Unix timestamp in seconds or milliseconds.</p>
                  )}

                  <div className="pt-3 border-t border-black/[0.05] space-y-2">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      ISO 8601 / Date String → Unix
                    </label>
                    <input
                      type="text"
                      value={isoInput}
                      onChange={(e) => {
                        setIsoInput(e.target.value);
                        const parsedMs = Date.parse(e.target.value);
                        if (Number.isFinite(parsedMs)) {
                          setUnixInput(String(Math.floor(parsedMs / 1000)));
                        }
                      }}
                      placeholder="2026-12-07T08:00:00Z"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.06] font-mono text-[12.5px]"
                    />
                  </div>
                </div>
              )}

              {active === "uuid" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex items-center gap-2 text-[12px] text-[#1D1D1F]">
                      <span>Count:</span>
                      <input
                        type="number"
                        min={1}
                        max={25}
                        value={uuidCount}
                        onChange={(e) => setUuidCount(Number(e.target.value) || 1)}
                        className="w-16 px-2.5 py-1.5 rounded-lg bg-[#F9F9FB] border border-black/[0.06] font-mono text-[12px]"
                      />
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[12px] text-[#414753] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={uuidUpper}
                        onChange={(e) => setUuidUpper(e.target.checked)}
                      />
                      Uppercase
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[12px] text-[#414753] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={uuidNoHyphens}
                        onChange={(e) => setUuidNoHyphens(e.target.checked)}
                      />
                      No hyphens
                    </label>
                    <button
                      type="button"
                      data-sound="pop"
                      onClick={() => setUuids(generateUuidBatch(uuidCount, uuidUpper, uuidNoHyphens))}
                      className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-[12px] font-semibold hover:bg-black cursor-pointer"
                    >
                      Generate UUIDv4 Batch
                    </button>
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => copy(uuids.join("\n"))}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] text-[12px] font-medium text-[#1D1D1F] hover:bg-[#E8E8EA] cursor-pointer"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" /> Copy All
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.04] font-mono text-[12.5px] text-[#1D1D1F] leading-relaxed">
                    {uuids.join("\n")}
                  </pre>
                  {copied && (
                    <p className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard
                    </p>
                  )}
                </div>
              )}

              {active === "curl" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={curlInput}
                    onChange={(e) => setCurlInput(e.target.value)}
                    rows={5}
                    spellCheck={false}
                    placeholder='curl -X POST https://api.example.com/items -H "Accept: application/json"'
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex p-1 rounded-full bg-[#F5F5F7]">
                      {(
                        [
                          { id: "fetch", label: "JS fetch" },
                          { id: "axios", label: "Axios" },
                          { id: "python", label: "Python requests" },
                          { id: "java", label: "Java HttpClient" },
                        ] as const
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          data-sound="key"
                          onClick={() => setCurlTarget(t.id)}
                          className={`px-3 py-1.5 rounded-full text-[11.5px] font-medium cursor-pointer ${
                            curlTarget === t.id
                              ? "bg-white text-[#1D1D1F] shadow-sm"
                              : "text-neutral-500"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      data-sound="none"
                      onClick={() => curlOutput.ok ? copy(curlOutput.code) : playErrorSound()}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[12px] font-semibold cursor-pointer"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" /> Copy code
                    </button>
                  </div>
                  {!curlOutput.ok ? (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700">
                      {curlOutput.code}
                    </div>
                  ) : (
                    <pre className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.04] font-mono text-[12px] text-[#1D1D1F] overflow-x-auto">
                      {curlOutput.code}
                    </pre>
                  )}
                </div>
              )}

              {active === "http" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={httpFilter}
                      onChange={(e) => setHttpFilter(e.target.value)}
                      placeholder="Filter by code (429, 308) or keyword (CORS, JWT, timeout)..."
                      className="flex-1 min-w-52 px-4 py-2 rounded-xl bg-[#F9F9FB] border border-black/[0.06] text-[12.5px]"
                    />
                    <div className="flex flex-wrap gap-1">
                      {["All", "1xx", "2xx", "3xx", "4xx", "5xx"].map((grp) => (
                        <button
                          key={grp}
                          type="button"
                          data-sound="key"
                          onClick={() => setHttpGroup(grp)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium cursor-pointer ${
                            httpGroup === grp
                              ? "bg-[#1D1D1F] text-white"
                              : "bg-[#F5F5F7] text-[#414753]"
                          }`}
                        >
                          {grp}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1">
                    {filteredHttpCodes.map((entry) => (
                      <div
                        key={entry.code}
                        className="p-3 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[13px] font-bold text-[#0F766E]">
                            {entry.code} {entry.title}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white text-[10px] font-mono text-neutral-500">
                            {entry.group}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#1D1D1F]">{entry.meaning}</p>
                        <p className="text-[11px] text-[#55555e]">{entry.tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === "counter" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={8}
                    placeholder="Paste or type anything. Counting happens as you type."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white resize-y"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { label: "Words", value: stats.words },
                      { label: "Characters", value: stats.characters },
                      { label: "No spaces", value: stats.charactersNoSpaces },
                      { label: "Sentences", value: stats.sentences },
                      { label: "Paragraphs", value: stats.paragraphs },
                      { label: "Reading time", value: `${stats.readingTime} min` },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-3 rounded-xl bg-[#F9F9FB] border border-black/[0.03]"
                      >
                        <p className="text-headline-sm text-[#1D1D1F] font-semibold">
                          {stat.value}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-neutral-400 mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {active === "case" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={caseText}
                    onChange={(e) => setCaseText(e.target.value)}
                    rows={5}
                    placeholder="Type a headline or variable name (punctuation stripped cleanly for camel/snake/kebab)..."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white resize-y"
                  />
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "UPPER", value: caseText.toUpperCase() },
                      { label: "lower", value: caseText.toLowerCase() },
                      { label: "Title", value: toTitleCase(caseText) },
                      { label: "Sentence", value: toSentenceCase(caseText) },
                      { label: "camelCase", value: toCamelCase(caseText) },
                      { label: "snake_case", value: toSnakeCase(caseText) },
                      { label: "kebab-case", value: makeSlug(caseText) },
                    ].map((variant) => (
                      <button
                        key={variant.label}
                        type="button"
                        data-sound="none"
                        onClick={() => copy(variant.value)}
                        className="apple-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-label-md font-medium text-[#1D1D1F] cursor-pointer"
                      >
                        {variant.label}
                        <ClipboardCopy className="w-3 h-3 text-neutral-400" />
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-black/[0.03]">
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1">
                        camelCase preview
                      </p>
                      <p className="font-mono text-[13px] text-[#1D1D1F] break-all">
                        {toCamelCase(caseText) || "—"}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F9F9FB] border border-black/[0.03]">
                      <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1">
                        snake_case preview
                      </p>
                      <p className="font-mono text-[13px] text-[#1D1D1F] break-all">
                        {toSnakeCase(caseText) || "—"}
                      </p>
                    </div>
                  </div>
                  {copied && (
                    <p className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard
                    </p>
                  )}
                </div>
              )}

              {active === "color" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="color"
                      value={rgb ? hex : "#0D9488"}
                      onChange={(e) => setHex(e.target.value)}
                      aria-label="Pick a color"
                      className="w-12 h-12 rounded-xl border border-black/[0.08] bg-white p-1 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={hex}
                      onChange={(e) => setHex(e.target.value)}
                      placeholder="#0D9488"
                      className="w-40 px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[13px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white"
                    />
                    <span
                      className="w-12 h-12 rounded-xl border border-black/[0.06]"
                      style={{ backgroundColor: rgb ? hex : "transparent" }}
                    />
                  </div>
                  {rgb && hsl ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { label: "HEX", value: hex.toUpperCase() },
                        { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
                        { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          data-sound="none"
                          onClick={() => copy(item.value)}
                          className="p-3 rounded-xl bg-[#F9F9FB] border border-black/[0.03] text-left hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                        >
                          <p className="text-[10px] uppercase tracking-wider text-neutral-400">
                            {item.label}
                          </p>
                          <p className="font-mono text-[12px] text-[#1D1D1F] mt-0.5 truncate">
                            {item.value}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700">
                      Enter a valid 3- or 6-digit hex color.
                    </div>
                  )}
                  {copied && (
                    <p className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard
                    </p>
                  )}
                </div>
              )}

              {active === "slug" && (
                <div className="flex flex-col gap-4">
                  <input
                    type="text"
                    value={slugText}
                    onChange={(e) => setSlugText(e.target.value)}
                    placeholder="The Quiet Renaissance of Single-Purpose Software"
                    className="w-full px-4 py-3 rounded-xl bg-[#F9F9F9] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:bg-white"
                  />
                  <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03]">
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      URL-safe slug
                    </p>
                    <p className="font-mono text-[13px] text-[#1D1D1F] break-all">
                      {slugOutput || "—"}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-sound="none"
                    onClick={() => copy(slugOutput)}
                    className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black self-start cursor-pointer"
                  >
                    <ClipboardCopy className="w-3.5 h-3.5" /> Copy slug
                  </button>
                  {copied && (
                    <p className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm text-neutral-500">
            Looking for external dev services or want a new utility added?
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/dev/developer-utilities"
              className="text-label-md text-[#1D1D1F] font-medium hover:underline"
            >
              External developer parsers →
            </Link>
            <div className="flex items-center gap-1">
              <Link
                href="/submit"
                className="text-label-md text-[#0D9488] font-medium hover:underline"
              >
                Submit a utility
              </Link>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0D9488]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
