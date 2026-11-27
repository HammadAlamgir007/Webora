"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Braces,
  CaseSensitive,
  Check,
  ClipboardCopy,
  Hash,
  Palette,
  ShieldCheck,
  Sparkles,
  Type,
  Wand2,
} from "lucide-react";

type ToolId = "counter" | "case" | "json" | "base64" | "color" | "slug";

const TOOLS: {
  id: ToolId;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "counter",
    label: "Word Counter",
    hint: "Words, characters, reading time",
    icon: Type,
  },
  {
    id: "case",
    label: "Case Converter",
    hint: "Title, camel, snake, kebab",
    icon: CaseSensitive,
  },
  {
    id: "json",
    label: "JSON Formatter",
    hint: "Pretty-print or minify",
    icon: Braces,
  },
  {
    id: "base64",
    label: "Base64",
    hint: "UTF-8 safe encode / decode",
    icon: Hash,
  },
  {
    id: "color",
    label: "Color Converter",
    hint: "HEX, RGB, HSL",
    icon: Palette,
  },
  {
    id: "slug",
    label: "Slug Generator",
    hint: "URL-safe titles",
    icon: Wand2,
  },
];

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function toTitleCase(text: string) {
  return text
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

function toSentenceCase(text: string) {
  const lower = text.toLowerCase();
  return lower.replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase());
}

function toCamelCase(text: string) {
  return text
    .trim()
    .split(/[\s_-]+/)
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join("");
}

function encodeBase64(text: string) {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary);
}

function decodeBase64(text: string) {
  const binary = atob(text.trim());
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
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

function makeSlug(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function QuickUtilities() {
  const [active, setActive] = useState<ToolId>("counter");
  const [copied, setCopied] = useState(false);

  const [text, setText] = useState("");
  const [caseText, setCaseText] = useState("");
  const [jsonText, setJsonText] = useState(
    '{"name":"Webora","phase":4,"verified":true,"tools":["compare","utilities"]}'
  );
  const [base64Text, setBase64Text] = useState("");
  const [base64Mode, setBase64Mode] = useState<"encode" | "decode">("encode");
  const [hex, setHex] = useState("#0071E3");
  const [slugText, setSlugText] = useState("");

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
    if (!jsonText.trim()) return { ok: true, value: "" };
    try {
      return {
        ok: true,
        value: JSON.stringify(JSON.parse(jsonText), null, 2),
      };
    } catch (error) {
      return {
        ok: false,
        value: error instanceof Error ? error.message : "Invalid JSON",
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
            ? encodeBase64(base64Text)
            : decodeBase64(base64Text),
      };
    } catch {
      return {
        ok: false,
        value: "That does not look like valid Base64 text.",
      };
    }
  }, [base64Text, base64Mode]);

  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  const slugOutput = makeSlug(slugText);

  const copy = async (value: string) => {
    if (!value) return;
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
      <section className="relative w-full pt-10 pb-6 px-5 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-gradient-to-b from-[#d7e2ff]/35 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-label-caps uppercase tracking-wider text-neutral-500 mb-4">
            <Link href="/" className="hover:text-[#1D1D1F]">
              Index
            </Link>
            <span className="text-neutral-300">/</span>
            <Link href="/phases" className="hover:text-[#1D1D1F]">
              Platform
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-[#0059b5] font-semibold">Utilities</span>
          </nav>
          <div className="max-w-2xl">
            <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-3">
              Quick utilities, zero uploads.
            </h1>
            <p className="text-body-lg text-[#414753] leading-relaxed">
              Six single-purpose tools that run entirely inside this tab. No
              account, no server round trip, no analytics.
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/[0.06] text-[11px] text-[#414753] shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified client-side · nothing leaves your browser
          </div>
        </div>
      </section>

      {/* Tool shell */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Tabs */}
          <aside className="lg:col-span-3">
            <div className="bg-white rounded-[22px] border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] p-2 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                const isActive = active === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActive(tool.id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left whitespace-nowrap lg:whitespace-normal transition-colors flex-shrink-0 lg:w-full ${
                      isActive
                        ? "bg-[#1D1D1F] text-white"
                        : "text-[#414753] hover:bg-[#F5F5F7]"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        isActive ? "text-white" : "text-[#0071E3]"
                      }`}
                    />
                    <span className="min-w-0">
                      <span className="block text-body-sm font-semibold">
                        {tool.label}
                      </span>
                      <span
                        className={`hidden lg:block text-[10px] ${
                          isActive ? "text-white/60" : "text-neutral-400"
                        }`}
                      >
                        {tool.hint}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block mt-3 p-4 rounded-[22px] bg-[#F9F9FB] border border-black/[0.04]">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1D1D1F]">
                  Privacy note
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 leading-relaxed">
                Every transformation uses browser APIs only. Open DevTools and
                watch the network tab stay silent.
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
              {active === "counter" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={9}
                    placeholder="Paste or type anything. Counting happens as you type."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white resize-y"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { label: "Words", value: stats.words },
                      { label: "Characters", value: stats.characters },
                      {
                        label: "No spaces",
                        value: stats.charactersNoSpaces,
                      },
                      { label: "Sentences", value: stats.sentences },
                      { label: "Paragraphs", value: stats.paragraphs },
                      {
                        label: "Reading time",
                        value: `${stats.readingTime} min`,
                      },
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
                    placeholder="Type a headline or variable name..."
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white resize-y"
                  />
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "UPPER", value: caseText.toUpperCase() },
                      { label: "lower", value: caseText.toLowerCase() },
                      { label: "Title", value: toTitleCase(caseText) },
                      {
                        label: "Sentence",
                        value: toSentenceCase(caseText),
                      },
                      { label: "camelCase", value: toCamelCase(caseText) },
                      {
                        label: "snake_case",
                        value: caseText.trim().toLowerCase().replace(/[\s-]+/g, "_"),
                      },
                      {
                        label: "kebab-case",
                        value: makeSlug(caseText),
                      },
                    ].map((variant) => (
                      <button
                        key={variant.label}
                        type="button"
                        onClick={() => copy(variant.value)}
                        className="apple-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-label-md font-medium text-[#1D1D1F]"
                      >
                        {variant.label}
                        <ClipboardCopy className="w-3 h-3 text-neutral-400" />
                      </button>
                    ))}
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03]">
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1.5">
                      camelCase preview
                    </p>
                    <p className="font-mono text-[13px] text-[#1D1D1F] break-all">
                      {toCamelCase(caseText) || "—"}
                    </p>
                  </div>
                  {copied && (
                    <p className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard
                    </p>
                  )}
                </div>
              )}

              {active === "json" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    rows={7}
                    spellCheck={false}
                    placeholder='{"hello":"world"}'
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white resize-y"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          setJsonText(
                            JSON.stringify(JSON.parse(jsonText), null, 2)
                          );
                        } catch {
                          /* error already surfaced below */
                        }
                      }}
                      className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black"
                    >
                      Format
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          setJsonText(JSON.stringify(JSON.parse(jsonText)));
                        } catch {
                          /* error already surfaced below */
                        }
                      }}
                      className="apple-press px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA]"
                    >
                      Minify
                    </button>
                    <button
                      type="button"
                      onClick={() => copy(jsonOutput.value)}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA]"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" /> Copy
                    </button>
                    {copied && (
                      <span className="text-[11px] text-emerald-600 inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copied
                      </span>
                    )}
                  </div>
                  {!jsonOutput.ok ? (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-[12px] text-red-700">
                      {jsonOutput.value}
                    </div>
                  ) : (
                    <pre className="p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.03] font-mono text-[12px] text-[#1D1D1F] overflow-x-auto max-h-72">
                      {jsonOutput.value || "—"}
                    </pre>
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
                        onClick={() => setBase64Mode(mode)}
                        className={`px-4 py-1.5 rounded-full text-label-md font-medium capitalize transition-colors ${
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
                        : "Paste Base64 to decode..."
                    }
                    className="w-full p-4 rounded-2xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[12px] text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white resize-y"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copy(base64Output.value)}
                      disabled={!base64Output.ok}
                      className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black disabled:opacity-40"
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

              {active === "color" && (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="color"
                      value={rgb ? hex : "#0071E3"}
                      onChange={(e) => setHex(e.target.value)}
                      aria-label="Pick a color"
                      className="w-12 h-12 rounded-xl border border-black/[0.08] bg-white p-1 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={hex}
                      onChange={(e) => setHex(e.target.value)}
                      placeholder="#0071E3"
                      className="w-40 px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] font-mono text-[13px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white"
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
                        {
                          label: "RGB",
                          value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
                        },
                        {
                          label: "HSL",
                          value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
                        },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => copy(item.value)}
                          className="p-3 rounded-xl bg-[#F9F9FB] border border-black/[0.03] text-left hover:bg-[#F5F5F7] transition-colors"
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
                    className="w-full px-4 py-3 rounded-xl bg-[#F9F9F9] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/25 focus:bg-white"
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
                    onClick={() => copy(slugOutput)}
                    className="apple-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black self-start"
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
            Need a tool that is not here? Nominate it for the registry.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/submit"
              className="text-label-md text-[#0071E3] font-medium hover:underline"
            >
              Submit a utility
            </Link>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0071E3]" />
          </div>
        </div>
      </section>
    </div>
  );
}
