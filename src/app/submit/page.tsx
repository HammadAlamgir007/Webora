"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lock,
} from "lucide-react";
import { CATEGORIES } from "@/data/webora-data";
import { playErrorSound, playSuccessSound } from "@/lib/sound";

const PRICING_OPTIONS = [
  "Free",
  "Freemium",
  "Open Source",
  "One-time Buy",
  "Commercial",
  "Verify",
] as const;

const PLATFORMS = [
  "Web",
  "macOS",
  "Windows",
  "Linux",
  "iOS",
  "Android",
  "Self-Hosted",
] as const;

function normalizeUrlInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export default function SubmitPage() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]?.slug ?? "developer-tools");
  const [pricingModel, setPricingModel] = useState<string>("Freemium");
  const [email, setEmail] = useState("");

  // Optional fields collapsed by default to keep submission fast
  const [showOptional, setShowOptional] = useState(false);
  const [subcategory, setSubcategory] = useState("");
  const [makerName, setMakerName] = useState("");
  const [handle, setHandle] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Web"]);

  // Anti-spam honeypot field
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    id: string;
    name: string;
    url: string;
    categoryName: string;
  } | null>(null);

  function togglePlatform(platform: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : prev.length < 10
          ? [...prev, platform]
          : prev
    );
  }

  function resetForm() {
    setName("");
    setUrl("");
    setTagline("");
    setCategory(CATEGORIES[0]?.slug ?? "developer-tools");
    setPricingModel("Freemium");
    setEmail("");
    setSubcategory("");
    setMakerName("");
    setHandle("");
    setSelectedPlatforms(["Web"]);
    setShowOptional(false);
    setSubmitError(null);
    setSubmitted(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const cleanName = name.trim();
    const normalizedUrl = normalizeUrlInput(url);
    const cleanTagline = tagline.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      playErrorSound();
      setSubmitError("Website name must be between 2 and 100 characters.");
      return;
    }

    if (!/^https:\/\/[^/\s]+\.[^/\s]+/i.test(normalizedUrl)) {
      playErrorSound();
      setSubmitError("Please enter a valid public https:// website URL.");
      return;
    }

    if (cleanTagline.length < 5 || cleanTagline.length > 120) {
      playErrorSound();
      setSubmitError("Description must be between 5 and 120 characters.");
      return;
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      playErrorSound();
      setSubmitError("Please enter a valid contact email address.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: websiteHoneypot,
          name: cleanName,
          url: normalizedUrl,
          tagline: cleanTagline,
          category,
          email: cleanEmail,
          pricing: pricingModel,
          track: "standard",
          subcategory: subcategory.trim() || undefined,
          maker: makerName.trim() || undefined,
          handle: handle.trim() || undefined,
          platforms: selectedPlatforms,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "Submission failed. Please check your details and try again."
        );
      }

      const categoryName =
        CATEGORIES.find((c) => c.slug === category)?.name ?? category;
      const receiptId =
        typeof data?.submission?.id === "string"
          ? data.submission.id
          : typeof data?.id === "string"
            ? data.id
            : "received";

      playSuccessSound();
      setSubmitted({
        id: receiptId,
        name: cleanName,
        url: normalizedUrl,
        categoryName,
      });
    } catch (err) {
      playErrorSound();
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[13.5px] text-neutral-500 mb-6"
      >
        <Link href="/" className="hover:text-[#1D1D1F] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#1D1D1F] font-medium">Submit Website</span>
      </nav>

      {/* Simple Header */}
      <header className="mb-7">
        <h1 className="text-display-lg text-[#1D1D1F] mb-2">
          Submit a website
        </h1>
        <p className="text-body-md text-[#414753]">
          Suggest a useful website or online tool for review. Free, direct, and
          takes under 30 seconds.
        </p>
      </header>

      {submitted ? (
        <div className="ds-panel p-6 sm:p-8">
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-headline-md text-[#171717] mb-2">
            Submission received
          </h2>
          <p className="text-body-sm text-[#404040] mb-5">
            Thanks for suggesting{" "}
            <strong className="text-[#171717]">{submitted.name}</strong> (
            <span className="font-mono text-[13px]">{submitted.url}</span>) under{" "}
            <strong className="text-[#171717]">{submitted.categoryName}</strong>.
            We will review it before listing.
          </p>
          <p className="text-[12.5px] font-mono text-neutral-500 mb-6">
            Reference: {submitted.id}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-sound="key"
              onClick={resetForm}
              className="ds-btn-primary px-5 py-2.5 text-[14px] cursor-pointer"
            >
              Submit another
            </button>
            <Link
              href="/categories"
              className="ds-btn-secondary px-5 py-2.5 text-[14px]"
            >
              Browse categories
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="ds-panel p-6 sm:p-8 space-y-5"
        >
          {/* Hidden anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="submit-website-hp">Leave blank</label>
            <input
              id="submit-website-hp"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={websiteHoneypot}
              onChange={(e) => setWebsiteHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="submit-name"
                className="block text-label-md font-medium text-[#1D1D1F] mb-1.5"
              >
                Website name <span className="text-[#0D9488]">*</span>
              </label>
              <input
                id="submit-name"
                required
                type="text"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ghostty, Linear, Hoppscotch"
                className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="submit-url"
                className="block text-label-md font-medium text-[#171717] mb-1.5"
              >
                Official URL <span className="text-[#0D9488]">*</span>
              </label>
              <input
                id="submit-url"
                required
                type="text"
                inputMode="url"
                maxLength={300}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="submit-category"
                className="block text-label-md font-medium text-[#171717] mb-1.5"
              >
                Category <span className="text-[#0D9488]">*</span>
              </label>
              <select
                id="submit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm focus:bg-white cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="submit-pricing"
                className="block text-label-md font-medium text-[#171717] mb-1.5"
              >
                Pricing
              </label>
              <select
                id="submit-pricing"
                value={pricingModel}
                onChange={(e) => setPricingModel(e.target.value)}
                className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm focus:bg-white cursor-pointer"
              >
                {PRICING_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="submit-tagline"
                className="text-label-md font-medium text-[#1D1D1F]"
              >
                Short description <span className="text-[#0D9488]">*</span>
              </label>
              <span className="font-mono text-[12.5px] text-neutral-500">
                {tagline.length}/120
              </span>
            </div>
            <input
              id="submit-tagline"
              required
              maxLength={120}
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="One plain sentence describing what the site or tool does"
              className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="submit-email"
              className="block text-label-md font-medium text-[#171717] mb-1.5"
            >
              Your email <span className="text-[#0D9488]">*</span>
            </label>
            <input
              id="submit-email"
              required
              type="email"
              maxLength={200}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="ds-input w-full px-4 py-2.5 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
            />
            <p className="text-[13px] text-neutral-500 mt-1.5">
              Kept private and never displayed publicly.
            </p>
          </div>

          {/* Collapsible Optional Details */}
          <div className="pt-2 border-t border-black/[0.06]">
            <button
              type="button"
              data-sound={showOptional ? "remove" : "key"}
              onClick={() => setShowOptional((prev) => !prev)}
              aria-expanded={showOptional}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#414753] hover:text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showOptional ? "rotate-180" : ""}`}
              />
              <span>
                {showOptional
                  ? "Hide optional details"
                  : "Add optional details (subcategory, platforms, maker)"}
              </span>
            </button>

            {showOptional && (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="submit-subcategory"
                      className="block text-[13.5px] font-medium text-[#171717] mb-1"
                    >
                      Subcategory
                    </label>
                    <input
                      id="submit-subcategory"
                      type="text"
                      maxLength={80}
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      placeholder="e.g. API Client"
                      className="ds-input w-full px-3.5 py-2 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="submit-maker"
                      className="block text-[13.5px] font-medium text-[#171717] mb-1"
                    >
                      Maker / Organization
                    </label>
                    <input
                      id="submit-maker"
                      type="text"
                      maxLength={100}
                      value={makerName}
                      onChange={(e) => setMakerName(e.target.value)}
                      placeholder="Team or creator name"
                      className="ds-input w-full px-3.5 py-2 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="submit-handle"
                      className="block text-[13.5px] font-medium text-[#171717] mb-1"
                    >
                      GitHub or X handle
                    </label>
                    <input
                      id="submit-handle"
                      type="text"
                      maxLength={60}
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@handle"
                      className="ds-input w-full px-3.5 py-2 bg-[#FAFAF9] text-body-sm placeholder:text-neutral-400 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[13.5px] font-medium text-[#171717] mb-1.5">
                    Platforms
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PLATFORMS.map((platform) => {
                      const active = selectedPlatforms.includes(platform);
                      return (
                        <button
                          key={platform}
                          type="button"
                          data-sound={active ? "remove" : "pop"}
                          onClick={() => togglePlatform(platform)}
                          className={`px-3.5 py-1.5 rounded-full text-[13px] border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#171717] text-white border-[#171717]"
                              : "bg-[#FAFAF9] text-[#404040] border-black/[0.08] hover:border-black/20"
                          }`}
                        >
                          {platform}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {submitError && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-body-sm text-[#93000a]"
            >
              {submitError}
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-[13px] text-neutral-500">
              <Lock className="w-3.5 h-3.5 text-[#0D9488]" />
              Direct HTTPS destinations only — reviewed before listing
            </span>

            <button
              type="submit"
              disabled={submitting}
              data-sound="none"
              className="ds-btn-primary px-6 py-2.5 text-[14px] cursor-pointer disabled:opacity-50"
            >
              <span>{submitting ? "Submitting..." : "Submit website"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* Minimal Guideline Strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-2 text-[13.5px] text-neutral-500">
        <span>Official domains only · No affiliate wrappers or spam</span>
        <Link
          href="/directory"
          className="text-[#0D9488] font-medium hover:underline"
        >
          Browse A–Z directory ↗
        </Link>
      </div>
    </div>
  );
}
