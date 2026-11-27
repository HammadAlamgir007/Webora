"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  Globe2,
  Link2,
  Lock,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { CATEGORIES } from "@/data/webora-data";

const PLATFORMS = [
  "Web Browser",
  "macOS",
  "Windows",
  "Linux",
  "iOS",
  "Android",
  "Self-Hosted Docker",
  "WASM / Client-Only",
];

const PRICING = [
  { value: "free", label: "100% Free", hint: "No monetization" },
  { value: "freemium", label: "Freemium", hint: "Generous base tier" },
  { value: "opensource", label: "Open Source", hint: "MIT, GPL, Apache" },
  { value: "onetime", label: "One-time Buy", hint: "Pay once, own it" },
  { value: "paid", label: "Commercial", hint: "Trial available" },
];

export function SubmitForm() {
  const [track, setTrack] = useState<"standard" | "fasttrack">("standard");
  const [platforms, setPlatforms] = useState<string[]>(["Web Browser"]);
  const [pricing, setPricing] = useState("free");
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [tagline, setTagline] = useState("");

  const togglePlatform = (p: string) => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name =
      (form.querySelector("#web_name") as HTMLInputElement | null)?.value?.trim() ??
      "";

    setSubmittedName(name);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-5 md:px-8 py-16">
        <div className="bg-white rounded-[28px] p-8 md:p-12 border border-[#E5E5EA] shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="text-label-caps uppercase tracking-wider text-[#0071E3] font-semibold mb-2">
            Submission received
          </p>
          <h1 className="text-display-hero text-[#1D1D1F] mb-3">
            {submittedName
              ? `${submittedName} is in the editorial queue`
              : "Your nomination is in the editorial queue"}
          </h1>
          <p className="text-body-md text-[#414753] max-w-lg mx-auto mb-6">
            {track === "fasttrack"
              ? "Fast-track review is guaranteed within 24 hours. Our editorial team will contact you with reviewer notes and verification status."
              : "Standard human review usually completes within 48–72 hours. We will email you once the entry is verified or if we need more detail."}
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md text-[#414753]">
              {track === "fasttrack" ? "Fast-Track • $49" : "Standard • Free"}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md text-[#414753]">
              {platforms.length} platform{platforms.length === 1 ? "" : "s"}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] text-label-md text-[#414753] capitalize">
              {pricing}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-label-md font-medium hover:bg-black"
            >
              Back to Explore
            </Link>
            <Link
              href="/collections"
              className="px-5 py-2.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-label-md font-medium hover:bg-[#E8E8EA]"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-10">
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[680px] h-[300px] bg-gradient-to-b from-[#d7e2ff]/30 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <nav className="flex flex-wrap items-center gap-2 text-body-sm text-neutral-500">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Webora Platform
          </Link>
          <span className="text-neutral-300">›</span>
          <span className="hover:text-[#1D1D1F]">Submit &amp; Verify</span>
          <span className="text-neutral-300">›</span>
          <span className="text-[#1D1D1F] font-medium">Portal</span>
        </nav>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
          <span className="text-label-caps uppercase tracking-wider text-[#414753] font-semibold">
            Phase 3 Discovery · Verified Ecosystem
          </span>
        </div>
      </div>

      <div className="max-w-3xl mb-8">
        <h1 className="text-display-hero text-[#1D1D1F] tracking-tight mb-2">
          Submit an exceptional website to the Webora Index
        </h1>
        <p className="text-body-lg text-[#414753]">
          Join over 4,800 human-audited web utilities and sovereign software
          projects. Every entry undergoes strict privacy telemetry, UX
          inspection, and editorial verification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Track selector */}
          <div className="bg-white rounded-[24px] p-4 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <div className="flex flex-col sm:flex-row gap-3">
              {[
                {
                  id: "standard" as const,
                  icon: Globe2,
                  title: "Standard",
                  price: "Free",
                  period: "/ permanent",
                  body: "Human curation queue within 72 hours. Standard taxonomy, independent ranking, and zero affiliate injections.",
                  foot: "Average queue time: ~48–72h",
                  accent: false,
                },
                {
                  id: "fasttrack" as const,
                  icon: BadgeCheck,
                  title: "Fast-Track",
                  price: "$49",
                  period: "one-time review",
                  body: "Guaranteed 24-hr deep UX/code review, Verified Sovereign badge, category spotlight, and do-follow index link.",
                  foot: "Prioritized queue · Direct reviewer notes",
                  accent: true,
                },
              ].map((option) => {
                const active = track === option.id;
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTrack(option.id)}
                    className={`relative flex-1 p-4 rounded-2xl text-left transition-all border ${
                      active
                        ? "bg-[#d7e2ff]/25 border-[#0071E3]/30 shadow-sm"
                        : "bg-[#F9F9FB] border-transparent hover:bg-[#F5F5F7]"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Icon
                          className={`w-5 h-5 ${option.accent ? "text-[#0071E3]" : "text-neutral-500"}`}
                        />
                        <span className="text-body-md font-semibold text-[#1D1D1F]">
                          {option.title}
                        </span>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          active
                            ? "bg-[#0071E3] border-[#0071E3] text-white"
                            : "bg-white border-black/10 text-transparent"
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span
                        className={`text-headline-sm font-semibold ${option.accent ? "text-[#0071E3]" : "text-[#1D1D1F]"}`}
                      >
                        {option.price}
                      </span>
                      <span className="text-body-sm text-neutral-400">
                        {option.period}
                      </span>
                    </div>
                    <p className="text-body-sm text-[#414753] leading-relaxed">
                      {option.body}
                    </p>
                    <p
                      className={`mt-3 text-[11px] font-medium inline-flex items-center gap-1 ${option.accent ? "text-[#0071E3]" : "text-neutral-400"}`}
                    >
                      <Timer className="w-3 h-3" />
                      {option.foot}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[24px] p-6 md:p-8 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col gap-8"
          >
            {/* Step 1 */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F] flex items-center justify-center">
                    01
                  </span>
                  <h2 className="text-headline-md text-[#1D1D1F]">
                    Website Basics
                  </h2>
                </div>
                <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                  Identity &amp; URL
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="web_name"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Product or Tool Name
                  </label>
                  <input
                    id="web_name"
                    required
                    placeholder="e.g. Ghostty, Raycast, Linear"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="web_url"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Canonical URL
                  </label>
                  <div className="relative">
                    <Link2 className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="web_url"
                      type="url"
                      required
                      placeholder="https://domain.tld"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="tagline"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Tagline / One-liner
                  </label>
                  <span className="text-[11px] text-neutral-400 font-mono">
                    {tagline.length} / 120
                  </span>
                </div>
                <input
                  id="tagline"
                  required
                  maxLength={120}
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="A blazingly fast, sovereign terminal emulator with native GPU rendering..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                />
                <p className="text-[12px] text-neutral-400">
                  Write a clear, non-hyperbolic proposition. Avoid marketing
                  buzzwords.
                </p>
              </div>
            </section>

            {/* Step 2 */}
            <section className="flex flex-col gap-4 pt-2 border-t border-black/[0.05]">
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F] flex items-center justify-center">
                    02
                  </span>
                  <h2 className="text-headline-md text-[#1D1D1F]">
                    Taxonomy &amp; Ecosystem
                  </h2>
                </div>
                <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                  Classification
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="primary_cat"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Primary Category
                  </label>
                  <select
                    id="primary_cat"
                    required
                    defaultValue=""
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                  >
                    <option value="" disabled>
                      Select category...
                    </option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subcategory"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Subcategory / Domain Focus
                  </label>
                  <input
                    id="subcategory"
                    required
                    placeholder="e.g. Local LLM Runner, Vector Graphics"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-body-sm font-semibold text-[#1D1D1F]">
                  Supported Platforms
                </span>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => {
                    const active = platforms.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => togglePlatform(p)}
                        className={`px-3.5 py-1.5 rounded-full text-body-sm transition-all border ${
                          active
                            ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                            : "bg-[#F9F9FB] text-[#414753] border-black/[0.05] hover:bg-[#F5F5F7]"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Step 3 */}
            <section className="flex flex-col gap-4 pt-2 border-t border-black/[0.05]">
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F] flex items-center justify-center">
                    03
                  </span>
                  <h2 className="text-headline-md text-[#1D1D1F]">
                    Sovereign Telemetry &amp; Privacy
                  </h2>
                </div>
                <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                  Inspection Criteria
                </span>
              </div>
              <p className="text-[12px] text-neutral-400 -mt-2">
                Transparency checklist verified during the editorial sandbox
                run. Accurate disclosures fast-track approval.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    id: "client",
                    label: "Client-Side Execution",
                    hint: "Runs offline, WASM, or keeps computation local.",
                    checked: false,
                  },
                  {
                    id: "trackers",
                    label: "Zero 3rd-Party Trackers",
                    hint: "No ad-tech surveillance or hidden pixels.",
                    checked: true,
                  },
                  {
                    id: "pricing_clarity",
                    label: "Explicit Pricing Clarity",
                    hint: "Clear pricing page; no stealth paywalls.",
                    checked: true,
                  },
                  {
                    id: "opensource",
                    label: "Open Source / Source-Available",
                    hint: "Public repository inspectable by developers.",
                    checked: false,
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F9F9FB] hover:bg-[#F5F5F7] transition-colors cursor-pointer border border-black/[0.03]"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={item.checked}
                      className="mt-0.5 accent-[#0071E3]"
                    />
                    <span className="flex flex-col">
                      <span className="text-body-sm font-medium text-[#1D1D1F]">
                        {item.label}
                      </span>
                      <span className="text-[12px] text-neutral-500">
                        {item.hint}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Step 4 */}
            <section className="flex flex-col gap-4 pt-2 border-t border-black/[0.05]">
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F] flex items-center justify-center">
                    04
                  </span>
                  <h2 className="text-headline-md text-[#1D1D1F]">
                    Pricing Model &amp; Licensing
                  </h2>
                </div>
                <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                  Commercial Transparency
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {PRICING.map((option) => {
                  const active = pricing === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setPricing(option.value)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl text-center border transition-all ${
                        active
                          ? "bg-[#d7e2ff]/30 border-[#0071E3]/25"
                          : "bg-[#F9F9FB] border-transparent hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <span
                        className={`text-body-sm font-semibold ${active ? "text-[#0071E3]" : "text-[#1D1D1F]"}`}
                      >
                        {option.label}
                      </span>
                      <span className="text-[10px] text-neutral-400 mt-0.5">
                        {option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 5 */}
            <section className="flex flex-col gap-4 pt-2 border-t border-black/[0.05]">
              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F5F5F7] text-[11px] font-semibold text-[#1D1D1F] flex items-center justify-center">
                    05
                  </span>
                  <h2 className="text-headline-md text-[#1D1D1F]">
                    Maker &amp; Submitter Credentials
                  </h2>
                </div>
                <span className="text-label-caps uppercase tracking-wider text-neutral-400">
                  Accountability
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="maker_name"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Maker / Team Name
                  </label>
                  <input
                    id="maker_name"
                    required
                    placeholder="Mitchell Hashimoto"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="maker_email"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    Notification Email
                  </label>
                  <input
                    id="maker_email"
                    type="email"
                    required
                    placeholder="maker@domain.tld"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="maker_handle"
                    className="text-body-sm font-semibold text-[#1D1D1F]"
                  >
                    GitHub or X Handle
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[13px] text-neutral-400">
                      @
                    </span>
                    <input
                      id="maker_handle"
                      placeholder="mitchellh"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#F9F9FB] border border-black/[0.05] text-body-md text-[#1D1D1F] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="pt-5 border-t border-black/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[12px] text-neutral-500">
                <Lock className="w-4 h-4 text-emerald-600" />
                Encrypted submission · Email never displayed publicly
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-[#1D1D1F] text-body-sm font-medium transition-colors"
                >
                  Save Draft
                </button>
                <button
                  type="submit"
                  className="apple-press flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#005bb5] text-white text-body-sm font-semibold shadow-sm transition-colors"
                >
                  Submit to Editorial Board
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white rounded-[22px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-label-caps uppercase tracking-wider text-[#1D1D1F] font-semibold">
                Live Queue Telemetry
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-[#F9F9FB]">
                <p className="text-[11px] text-neutral-500 mb-1">
                  Avg Turnaround
                </p>
                <p className="text-headline-sm text-[#1D1D1F] font-semibold">
                  18.4h
                </p>
                <p className="text-[10px] text-emerald-600 mt-0.5">
                  ↓ 4.2h vs standard
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#F9F9FB]">
                <p className="text-[11px] text-neutral-500 mb-1">
                  Acceptance Rate
                </p>
                <p className="text-headline-sm text-[#1D1D1F] font-semibold">
                  41%
                </p>
                <p className="text-[10px] text-neutral-400 mt-0.5">
                  Strict editorial bar
                </p>
              </div>
            </div>
            <div className="space-y-2 text-body-sm">
              {[
                { label: "In queue", value: "18" },
                { label: "Reviewed today", value: "34" },
                { label: "Verified live index", value: "4,820" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-1.5 border-b border-black/[0.04] last:border-0"
                >
                  <span className="text-neutral-500">{row.label}</span>
                  <span className="font-mono text-[#1D1D1F] font-medium">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[22px] p-6 border border-[#E5E5EA] shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-[#0071E3]" />
              <h3 className="text-headline-md text-[#1D1D1F]">
                Editorial vetting
              </h3>
            </div>
            <ul className="space-y-3">
              {[
                "Hands-on UX and performance testing on real hardware.",
                "Network inspection for undisclosed telemetry.",
                "Pricing, licensing, and export-path review.",
                "No paid placement, affiliate cloaking, or SEO farms.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-body-sm text-[#414753]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0071E3] mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F9F9FB] rounded-[22px] p-6 border border-black/[0.04]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
              <span className="text-label-caps uppercase tracking-wider text-[#1D1D1F] font-semibold">
                Sponsorship policy
              </span>
            </div>
            <p className="text-body-sm text-[#414753] leading-relaxed">
              Webora does not accept payment for editorial scores or ranking.
              Fast-Track only purchases review speed and verification tooling —
              never placement.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 mt-3 text-label-md text-[#0071E3] font-medium hover:underline"
            >
              Read the standards <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-[12px] text-neutral-500 leading-snug">
              Submissions close for the weekly editorial batch every Friday at
              18:00 UTC.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
