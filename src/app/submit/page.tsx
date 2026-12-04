"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Sparkles,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowRight,
  Lock,
} from "lucide-react";
import { CATEGORIES } from "@/data/webora-data";

const PLATFORMS = [
  "Web Browser",
  "macOS",
  "Linux",
  "Windows",
  "Self-Hosted Docker",
  "Wasm / Client-Only",
];

const PRICING_OPTIONS = [
  { id: "Free", title: "100% Free", sub: "No monetization" },
  { id: "Freemium", title: "Freemium", sub: "Generous base tier" },
  { id: "Open Source", title: "Open Source", sub: "MIT, GPL, Apache" },
  { id: "One-time Buy", title: "One-time Buy", sub: "Pay once, own it" },
  { id: "Commercial", title: "Commercial", sub: "Free trial available" },
] as const;

export default function SubmitPage() {
  const [tier, setTier] = useState<"standard" | "fast-track" | "sponsored">("standard");
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  const [subcategory, setSubcategory] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    "Web Browser",
  ]);
  const [telemetry, setTelemetry] = useState({
    clientSide: false,
    zeroTrackers: true,
    explicitPricing: true,
    openSource: false,
  });
  const [pricingModel, setPricingModel] = useState<string>("Freemium");
  const [makerName, setMakerName] = useState("");
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [draftSaved, setDraftSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const togglePlatform = (p: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(
        "webora_submission_draft",
        JSON.stringify({
          tier,
          name,
          url,
          tagline,
          category,
          subcategory,
          selectedPlatforms,
          telemetry,
          pricingModel,
          makerName,
          email,
          handle,
        })
      );
    } catch {
      // ignore storage errors
    }
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const disclosures = Object.entries(telemetry)
      .filter(([, enabled]) => enabled)
      .map(([key]) => key);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          url,
          tagline,
          category,
          subcategory,
          maker: makerName,
          email,
          handle,
          platforms: selectedPlatforms,
          pricing: pricingModel,
          track: tier,
          disclosures,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitError(data.error ?? "Could not save submission. Check your entries.");
        return;
      }
      const randomId = `SUB-${Math.floor(9432 + Math.random() * 500)}`;
      setSubmittedId(randomId);
    } catch {
      setSubmitError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 text-label-md text-neutral-500">
          <Link href="/" className="hover:text-[#1D1D1F]">
            Siftly Platform
          </Link>
          <span>›</span>
          <span>Submit &amp; Verify</span>
          <span>›</span>
          <span className="text-[#1D1D1F] font-medium">Portal</span>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#CCFBF1]/60 text-[#0F766E] text-[11px] font-medium">
          • Phase 1 Discovery • Verified Ecosystem
        </span>
      </div>

      <div className="max-w-3xl mb-8">
        <h1 className="text-display-hero text-[#1D1D1F] mb-3">
          Submit an exceptional website to the Siftly Index
        </h1>
        <p className="text-body-lg text-[#414753]">
          Join over 4,800 human-audited web utilities and sovereign software
          projects. Every entry undergoes strict privacy telemetry, UX
          inspection, and editorial verification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Tier Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setTier("standard")}
              className={`text-left p-5 rounded-[24px] border transition-all cursor-pointer ${
                tier === "standard"
                  ? "bg-white border-[#0D9488] shadow-[0_4px_16px_rgba(13,148,136,0.08)]"
                  : "bg-white/70 border-[#E5E5EA]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-body-md font-semibold text-[#1D1D1F]">
                  <Globe className="w-4 h-4 text-neutral-600" /> Standard
                </span>
                <span
                  className={`w-4 h-4 rounded-full border-2 ${
                    tier === "standard"
                      ? "border-[#0D9488] bg-[#0D9488]"
                      : "border-neutral-300"
                  }`}
                />
              </div>
              <p className="text-headline-md text-[#1D1D1F] mb-2">
                Free{" "}
                <span className="text-body-sm font-normal text-neutral-400">
                  / permanent
                </span>
              </p>
              <p className="text-body-sm text-[#414753] leading-relaxed">
                Human curation queue within 72 hours. Standard category
                taxonomy, independent algorithmic ranking, and zero affiliate
                injections.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTier("fast-track")}
              className={`text-left p-5 rounded-[24px] border transition-all cursor-pointer ${
                tier === "fast-track"
                  ? "bg-[#F2F7FF] border-[#0D9488] shadow-[0_4px_16px_rgba(13,148,136,0.1)]"
                  : "bg-white border-[#E5E5EA]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-body-md font-semibold text-[#0F766E]">
                  <Sparkles className="w-4 h-4 text-[#0D9488]" /> Fast-Track
                </span>
                <span
                  className={`w-4 h-4 rounded-full border-2 ${
                    tier === "fast-track"
                      ? "border-[#0D9488] bg-[#0D9488]"
                      : "border-neutral-300"
                  }`}
                />
              </div>
              <p className="text-headline-md text-[#0D9488] mb-2">
                $49{" "}
                <span className="text-body-sm font-normal text-neutral-500">
                  one-time review
                </span>
              </p>
              <p className="text-body-sm text-[#414753] leading-relaxed">
                Guaranteed 24-hr deep UX/code review, official Verified
                Sovereign badge, category spotlight, and direct reviewer notes.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setTier("sponsored")}
              className={`text-left p-5 rounded-[24px] border transition-all cursor-pointer ${
                tier === "sponsored"
                  ? "bg-[#FFF7ED] border-[#F97316] shadow-[0_4px_16px_rgba(249,115,22,0.12)]"
                  : "bg-white border-[#E5E5EA]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-body-md font-semibold text-[#EA580C]">
                  <Sparkles className="w-4 h-4 text-[#F97316]" /> Sponsored
                </span>
                <span
                  className={`w-4 h-4 rounded-full border-2 ${
                    tier === "sponsored"
                      ? "border-[#F97316] bg-[#F97316]"
                      : "border-neutral-300"
                  }`}
                />
              </div>
              <p className="text-headline-md text-[#EA580C] mb-2">
                Promote a Tool
              </p>
              <p className="text-body-sm text-[#414753] leading-relaxed">
                Always labeled Sponsored placement in category &amp; discovery
                feeds. Never alters organic Curator Scores.
              </p>
            </button>
          </div>

          {submittedId ? (
            <div className="bg-white rounded-[28px] p-8 border border-emerald-200 shadow-sm text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-headline-md text-[#1D1D1F] mb-2">
                Submission Received — {submittedId}
              </h2>
              <p className="text-body-md text-[#414753] max-w-md mx-auto mb-6">
                <strong>{name || "Your website"}</strong> has been queued for
                human editorial review under the{" "}
                <span className="capitalize font-medium">{tier}</span> track.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/admin"
                  className="apple-press px-5 py-2.5 rounded-full bg-[#0D9488] text-white text-label-md font-medium hover:bg-[#005bb5]"
                >
                  Inspect in Curator Queue →
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedId(null)}
                  className="px-5 py-2.5 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] cursor-pointer"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-[28px] p-6 md:p-8 border border-[#E5E5EA] space-y-8 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
            >
              {/* 01 Website Basics */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    <span className="font-mono text-neutral-400 mr-2">01</span>
                    Website Basics
                  </h2>
                  <span className="text-label-caps uppercase text-neutral-400">
                    Identity &amp; URL
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Product or Tool Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ghostty, Raycast, Linear"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Canonical URL
                    </label>
                    <input
                      required
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://domain.tld"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-label-md font-medium text-[#1D1D1F]">
                      Tagline / One-liner
                    </label>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {tagline.length} / 120
                    </span>
                  </div>
                  <input
                    required
                    maxLength={120}
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="A blazingly fast, sovereign terminal emulator with native GPU rendering..."
                    className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                  />
                  <p className="text-[11px] text-neutral-400 mt-1.5">
                    Write a clear, non-hyperbolic proposition. Avoid marketing
                    buzzwords.
                  </p>
                </div>
              </div>

              {/* 02 Taxonomy & Ecosystem */}
              <div className="pt-6 border-t border-black/[0.06]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    <span className="font-mono text-neutral-400 mr-2">02</span>
                    Taxonomy &amp; Ecosystem
                  </h2>
                  <span className="text-label-caps uppercase text-neutral-400">
                    Classification
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Primary Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Subcategory / Domain Focus
                    </label>
                    <input
                      type="text"
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      placeholder="e.g. Local LLM Runner, Vector Graphics"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                <p className="text-label-md font-medium text-[#1D1D1F] mb-2">
                  Supported Platforms (Select all applicable)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => {
                    const active = selectedPlatforms.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => togglePlatform(p)}
                        className={`px-3.5 py-1.5 rounded-full text-label-md border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                            : "bg-[#F9F9FB] text-[#414753] border-black/[0.08]"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 03 Sovereign Telemetry & Privacy */}
              <div className="pt-6 border-t border-black/[0.06]">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    <span className="font-mono text-neutral-400 mr-2">03</span>
                    Sovereign Telemetry &amp; Privacy
                  </h2>
                  <span className="text-label-caps uppercase text-neutral-400">
                    Inspection Criteria
                  </span>
                </div>
                <p className="text-body-sm text-neutral-500 mb-4">
                  Transparency checklist verified during editorial sandbox run.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      key: "clientSide" as const,
                      title: "Client-Side Execution",
                      desc: "Runs offline, WASM or keeps computations local in-browser.",
                    },
                    {
                      key: "zeroTrackers" as const,
                      title: "Zero 3rd-Party Trackers",
                      desc: "No ad-tech surveillance, fingerprinters, or hidden pixels.",
                    },
                    {
                      key: "explicitPricing" as const,
                      title: "Explicit Pricing Clarity",
                      desc: "Clear pricing page; no stealth paywalls or bait-and-switch.",
                    },
                    {
                      key: "openSource" as const,
                      title: "Open Source / Source-Available",
                      desc: "Public repository inspectable by community developers.",
                    },
                  ].map((item) => {
                    const checked = telemetry[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() =>
                          setTelemetry((prev) => ({
                            ...prev,
                            [item.key]: !prev[item.key],
                          }))
                        }
                        className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                          checked
                            ? "bg-[#F2F7FF] border-[#0D9488]/40"
                            : "bg-[#F9F9FB] border-black/[0.05]"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                              checked
                                ? "bg-[#0D9488] text-white"
                                : "border border-neutral-300 bg-white"
                            }`}
                          >
                            {checked ? "✓" : ""}
                          </span>
                          <span className="text-body-sm font-semibold text-[#1D1D1F]">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500 pl-6">
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 04 Pricing Model & Licensing */}
              <div className="pt-6 border-t border-black/[0.06]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    <span className="font-mono text-neutral-400 mr-2">04</span>
                    Pricing Model &amp; Licensing
                  </h2>
                  <span className="text-label-caps uppercase text-neutral-400">
                    Commercial Transparency
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {PRICING_OPTIONS.map((opt) => {
                    const active = pricingModel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPricingModel(opt.id)}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                          active
                            ? "bg-[#F2F7FF] border-[#0D9488] text-[#0F766E]"
                            : "bg-[#F9F9FB] border-black/[0.06] text-[#1D1D1F]"
                        }`}
                      >
                        <p className="text-body-sm font-semibold">{opt.title}</p>
                        <p className="text-[10px] text-neutral-400 mt-0.5">
                          {opt.sub}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 05 Maker & Submitter Credentials */}
              <div className="pt-6 border-t border-black/[0.06]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-headline-sm text-[#1D1D1F]">
                    <span className="font-mono text-neutral-400 mr-2">05</span>
                    Maker &amp; Submitter Credentials
                  </h2>
                  <span className="text-label-caps uppercase text-neutral-400">
                    Accountability
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Maker / Team Name
                    </label>
                    <input
                      type="text"
                      value={makerName}
                      onChange={(e) => setMakerName(e.target.value)}
                      placeholder="Mitchell Hashimoto"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      Notification Email
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maker@domain.tld"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md font-medium text-[#1D1D1F] mb-1.5">
                      GitHub or X Handle
                    </label>
                    <input
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@mitchellh"
                      className="w-full px-4 py-2.5 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-body-sm text-[#93000a]"
                  >
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-black/[0.05]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-700">
                    <Lock className="w-3.5 h-3.5" />
                    Encrypted submission — No public display of email
                  </span>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      className="apple-press px-4 py-2.5 rounded-full border border-black/[0.1] text-label-md font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] cursor-pointer"
                    >
                      {draftSaved ? "Draft Saved ✓" : "Save Draft"}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="apple-press inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-label-md font-medium hover:bg-[#0F766E] shadow-sm cursor-pointer disabled:opacity-50"
                    >
                      <span>{submitting ? "Submitting..." : "Submit to Editorial Board"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Live Queue Telemetry */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-label-caps uppercase text-neutral-400">
                Live Queue Telemetry
              </span>
              <span className="text-[11px] font-medium text-emerald-600">
                • Live Node
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3.5 rounded-2xl bg-[#F9F9FB]">
                <p className="text-[11px] text-neutral-400">Avg Turnaround</p>
                <p className="text-headline-md text-[#1D1D1F]">18.4h</p>
                <p className="text-[11px] text-emerald-600">-4.2h vs standard</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F9F9FB]">
                <p className="text-[11px] text-neutral-400">Acceptance Rate</p>
                <p className="text-headline-md text-[#1D1D1F]">31.2%</p>
                <p className="text-[11px] text-neutral-400">
                  Strict quality gate
                </p>
              </div>
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-2">
              Recently Admitted
            </p>
            <Link
              href="/website/ghostty"
              className="flex items-center justify-between p-3 rounded-2xl bg-[#F9F9FB] hover:bg-[#F1F1F4]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#1D1D1F] text-white flex items-center justify-center text-xs font-bold">
                  G_
                </div>
                <div className="min-w-0">
                  <p className="text-body-sm font-semibold text-[#1D1D1F]">
                    Ghostty
                  </p>
                  <p className="text-[11px] text-neutral-400 truncate">
                    Fast native GPU terminal for mac...
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-neutral-400 flex-shrink-0">
                14m ago
              </span>
            </Link>
          </div>

          {/* Editorial Standards Charter */}
          <div className="bg-white rounded-[24px] p-6 border border-[#E5E5EA]">
            <h3 className="text-label-caps uppercase text-[#1D1D1F] mb-2">
              Editorial Standards Charter
            </h3>
            <p className="text-body-sm text-[#414753] mb-4">
              Submissions are rejected without refund under these failure
              conditions:
            </p>
            <ul className="space-y-3 text-body-sm text-[#414753] mb-4">
              {[
                {
                  title: "SEO Keyword Farms",
                  desc: "Content written exclusively for search rankings without unique craft.",
                },
                {
                  title: "Affiliate Link Cloaking",
                  desc: "Aggregator shells wrapping Amazon or SaaS redirects.",
                },
                {
                  title: "Hostile Cookie Banners",
                  desc: "Obstructive GDPR dark patterns or impossible opt-out flows.",
                },
                {
                  title: "Unusable Bloatware",
                  desc: "Pages heavier than 15MB or requiring login just to view basic tools.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-[#ba1a1a] mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-[#1D1D1F]">{item.title}:</strong>{" "}
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="text-label-md font-medium text-[#0D9488] hover:underline"
            >
              Read Full Evaluation Guidelines ↗
            </Link>
          </div>

          {/* Creator Monetization Model */}
          <div className="bg-[#F0FDFA] rounded-[24px] p-6 border border-[#0D9488]/15">
            <h3 className="text-label-caps uppercase text-[#0F766E] flex items-center gap-1.5 mb-2">
              <ShieldCheck className="w-4 h-4" /> Editorial &amp; Sponsorship Model
            </h3>
            <p className="text-body-sm text-[#414753] mb-3">
              Siftly keeps editorial evaluations independent. Labeled sponsored
              placements and future display ads never buy higher Curator Scores
              or override organic search results.
            </p>
            <div className="p-3.5 rounded-2xl bg-white/80 text-[11px] text-[#414753] space-y-1.5">
              <p className="font-semibold text-[#0F766E]">
                Our 3 Sponsorship Pledges
              </p>
              <p>
                <strong>1. Always Labeled:</strong> Fast-Track and Sponsored
                slots are visibly tagged.
              </p>
              <p>
                <strong>2. Editorial Immunity:</strong> Payment never forces a
                passing grade or higher organic score.
              </p>
              <p>
                <strong>3. Direct Value:</strong> Revenue supports human curation,
                verification, and infrastructure.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
