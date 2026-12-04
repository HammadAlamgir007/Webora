"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Clock,
  Star,
  Upload,
  Lock,
  ArrowUpRight,
  X,
} from "lucide-react";
import {
  ADMIN_SUBMISSIONS,
  WEBSITES,
  CATEGORIES,
  CURATED_STACKS,
  type AdminSubmission,
} from "@/data/webora-data";

interface LocalSubmissionRecord {
  name: string;
  url: string;
  tagline: string;
  category: string;
  email: string;
  status: string;
  created_at: string;
}

interface IngestionCandidate {
  domain: string;
  name: string;
  description: string;
  categories: string[];
  activities: string[];
  rank: number | null;
  discoveryScore: number | null;
  sources: Array<{ name: string; license: string; commercialUseAllowed: boolean | null }>;
}

interface IngestionReport {
  generatedAt: string;
  totals: {
    rawCollected: number;
    uniqueCandidates: number;
    duplicatesMerged: number;
    commerciallyCleared: number;
    pendingLicenseReview: number;
  };
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<
    "queue" | "local" | "candidates" | "directory" | "categories" | "collections"
  >("queue");
  const [submissions, setSubmissions] =
    useState<AdminSubmission[]>(ADMIN_SUBMISSIONS);
  const [localSubmissions, setLocalSubmissions] = useState<LocalSubmissionRecord[]>([]);
  const [hiddenDomains, setHiddenDomains] = useState<string[]>([]);
  const [candidates, setCandidates] = useState<IngestionCandidate[]>([]);
  const [report, setReport] = useState<IngestionReport | null>(null);
  const [writable, setWritable] = useState(false);
  const [hideInput, setHideInput] = useState("");
  const [selectedId, setSelectedId] = useState<string>(ADMIN_SUBMISSIONS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterChip, setFilterChip] = useState<string>("All");
  const [approvedToday, setApprovedToday] = useState(34);
  const [totalLive, setTotalLive] = useState(WEBSITES.length);
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [customRating, setCustomRating] = useState<number>(5);

  useEffect(() => {
    let active = true;
    fetch("/api/admin")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setWritable(Boolean(data.writable));
        setLocalSubmissions(data.submissions ?? []);
        setHiddenDomains(data.hiddenDomains ?? []);
        setCandidates(data.candidates ?? []);
        setReport(data.report ?? null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const showBanner = (msg: string) => {
    setActionBanner(msg);
    setTimeout(() => setActionBanner(null), 3500);
  };

  const handleLocalSubmissionDecision = async (
    url: string,
    decision: "approved" | "rejected"
  ) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "submission_decision", url, decision }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showBanner(data.error ?? "Failed to update data/submissions.json");
      return;
    }
    setLocalSubmissions(data.submissions ?? []);
    showBanner(`Updated ${url} -> ${decision} in data/submissions.json.`);
  };

  const handleModeration = async (
    domain: string,
    action: "hide_domain" | "unhide_domain"
  ) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, domain }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showBanner(data.error ?? "Failed to update data/moderation.json");
      return;
    }
    setHiddenDomains(data.hiddenDomains ?? []);
    if (action === "hide_domain") setHideInput("");
    showBanner(
      action === "hide_domain"
        ? `Hidden ${domain} in data/moderation.json.`
        : `Restored ${domain} in data/moderation.json.`
    );
  };

  const selectedItem = useMemo(
    () => submissions.find((s) => s.id === selectedId) ?? submissions[0],
    [submissions, selectedId]
  );

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.domain.toLowerCase().includes(q) ||
        s.submitter.toLowerCase().includes(q);
      if (!matchesQ) return false;
      if (filterChip === "Needs Verification") {
        return s.status === "Under Review" || s.status === "Auto-Flagged";
      }
      if (filterChip === "Developer Tools") {
        return s.category.includes("Developer");
      }
      return true;
    });
  }, [submissions, searchQuery, filterChip]);

  const handleDecision = (
    id: string,
    action: "approve" | "changes" | "reject" | "purge"
  ) => {
    const target = submissions.find((s) => s.id === id);
    if (!target) return;

    if (action === "approve") {
      setApprovedToday((c) => c + 1);
      setTotalLive((c) => c + 1);
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
      setActionBanner(`Published "${target.name}" to the Live Siftly Index.`);
    } else if (action === "purge" || action === "reject") {
      setSubmissions((prev) => prev.filter((s) => s.id !== id));
      setActionBanner(
        action === "purge"
          ? `Purged "${target.name}" and banned domain ${target.domain}.`
          : `Rejected "${target.name}" with editorial reason.`
      );
    } else {
      setActionBanner(`Requested telemetry updates from ${target.submitter}.`);
    }
    setTimeout(() => setActionBanner(null), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-8">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-label-caps uppercase text-[#0D9488] mb-1">
            • Curator Console / Editorial Review Queue / Queue Active
          </p>
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-headline-lg text-[#1D1D1F]">
              Editorial Review Stream
            </h1>
            <span className="font-mono text-xs text-neutral-400">
              V1.4.9-PROD
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white border border-black/[0.06]">
            <div className="w-7 h-7 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center text-[11px] font-bold">
              ER
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1D1D1F] leading-none">
                Elena Rostova
              </p>
              <p className="text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">
                Lead Curator
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-label-caps uppercase text-neutral-400">
              Pending Review
            </span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-headline-md text-[#1D1D1F]">
            {submissions.length + 14}{" "}
            <span className="text-xs font-normal text-amber-600">
              +4 incoming
            </span>
          </p>
        </div>

        <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-label-caps uppercase text-neutral-400">
              Approved Today
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-headline-md text-[#1D1D1F]">
            {approvedToday}{" "}
            <span className="text-xs font-normal text-emerald-600">
              +12% pace
            </span>
          </p>
        </div>

        <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-label-caps uppercase text-neutral-400">
              Reported Anomalies
            </span>
            <AlertTriangle className="w-4 h-4 text-[#ba1a1a]" />
          </div>
          <p className="text-headline-md text-[#1D1D1F]">
            {submissions.filter((s) => s.status === "Auto-Flagged").length + 1}{" "}
            <span className="text-xs font-normal text-[#ba1a1a]">Critical</span>
          </p>
        </div>

        <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-label-caps uppercase text-neutral-400">
              Total Live Index
            </span>
            <Globe className="w-4 h-4 text-[#0D9488]" />
          </div>
          <p className="text-headline-md text-[#1D1D1F]">
            {totalLive.toLocaleString()}{" "}
            <span className="text-xs font-normal text-[#0D9488]">99.8% up</span>
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {[
          { id: "queue", label: `Editorial Queue (${submissions.length})` },
          { id: "local", label: `Local Submissions (${localSubmissions.length})` },
          { id: "candidates", label: `Discovery & Moderation (${candidates.length})` },
          { id: "directory", label: `Live Directory (${WEBSITES.length})` },
          { id: "categories", label: `Categories (${CATEGORIES.length})` },
          { id: "collections", label: `Collections (${CURATED_STACKS.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              setActiveTab(
                tab.id as
                  | "queue"
                  | "local"
                  | "candidates"
                  | "directory"
                  | "categories"
                  | "collections"
              )
            }
            className={`apple-press px-4 py-2 rounded-full text-label-md font-medium transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#1D1D1F] text-white"
                : "bg-white text-[#414753] border border-black/[0.08] hover:text-[#1D1D1F]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {actionBanner && (
        <div className="mb-5 px-5 py-3 rounded-2xl bg-[#1D1D1F] text-white text-body-sm flex items-center justify-between">
          <span>{actionBanner}</span>
          <button
            type="button"
            onClick={() => setActionBanner(null)}
            className="text-neutral-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeTab === "queue" && (
        <>
          {/* Filter Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter submissions by title, domain, or contributor..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {["All", "Developer Tools", "Needs Verification"].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setFilterChip(chip)}
                  className={`px-3.5 py-1.5 rounded-full text-label-md cursor-pointer ${
                    filterChip === chip
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-white border border-black/[0.08] text-[#414753]"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Queue List */}
            <div className="lg:col-span-7 space-y-4">
              {filteredSubmissions.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                const isFlagged = item.status === "Auto-Flagged";
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-[24px] p-5 border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white border-[#0D9488] shadow-[0_4px_20px_rgba(13,148,136,0.08)]"
                        : "bg-white border-[#E5E5EA] hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl ${item.iconBg} ${
                            item.status === "Ready to Publish"
                              ? "text-white"
                              : "text-[#1D1D1F]"
                          } flex items-center justify-center font-bold text-xs`}
                        >
                          {item.iconText}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3
                              className={`text-body-md font-semibold ${
                                isFlagged
                                  ? "line-through text-neutral-500"
                                  : "text-[#1D1D1F]"
                              }`}
                            >
                              {item.name}
                            </h3>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                item.statusTone === "emerald"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : item.statusTone === "amber"
                                    ? "bg-amber-50 text-amber-700"
                                    : item.statusTone === "red"
                                      ? "bg-red-50 text-[#ba1a1a]"
                                      : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-[#0D9488]">
                            {item.domain}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          isFlagged
                            ? "bg-red-50 text-[#ba1a1a]"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        • {item.checkBadge}
                      </span>
                    </div>

                    {isFlagged && item.flaggedReason ? (
                      <div className="p-3.5 rounded-2xl bg-red-50/70 border border-red-200 text-body-sm text-[#93000a] mb-4">
                        {item.flaggedReason}
                      </div>
                    ) : (
                      <p className="text-body-sm text-[#414753] mb-3">
                        &ldquo;{item.tagline}&rdquo;
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/[0.05]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[11px] text-[#414753]"
                          >
                            {t}
                          </span>
                        ))}
                        <span className="text-[11px] text-neutral-400 ml-1">
                          via {item.submitter}
                        </span>
                      </div>

                      <div
                        className="flex items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {isFlagged ? (
                          <button
                            type="button"
                            onClick={() => handleDecision(item.id, "purge")}
                            className="apple-press px-3.5 py-1.5 rounded-full bg-[#ba1a1a] text-white text-xs font-medium cursor-pointer"
                          >
                            Confirm Purge &amp; Ban Domain
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDecision(item.id, "approve")}
                            className="apple-press px-3.5 py-1.5 rounded-full bg-[#0D9488] text-white text-xs font-medium hover:bg-[#0F766E] cursor-pointer"
                          >
                            ✓ Quick Approve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredSubmissions.length === 0 && (
                <div className="bg-white rounded-[24px] p-10 border border-[#E5E5EA] text-center text-body-md text-neutral-500">
                  All matching submissions have been processed.
                </div>
              )}
            </div>

            {/* Right Inspection Pane */}
            {selectedItem && (
              <aside className="lg:col-span-5 bg-white rounded-[26px] p-6 border border-[#E5E5EA] sticky top-24 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0D9488]">
                    Inspection Mode • ID: {selectedItem.id}
                  </span>
                  <a
                    href={selectedItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-neutral-400 hover:text-[#1D1D1F]"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <h2 className="text-headline-md text-[#1D1D1F]">
                  {selectedItem.name}
                </h2>
                <p className="text-body-sm text-neutral-400 mb-4">
                  {selectedItem.submittedAgo}
                </p>

                <div className="relative rounded-2xl overflow-hidden border border-black/[0.06] h-40 mb-5">
                  <Image
                    src={selectedItem.previewImage}
                    alt={selectedItem.name}
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 flex items-center justify-between text-[11px] text-white">
                    <span>Automated DOM Capture (4K)</span>
                    <span className="px-2 py-0.5 rounded-full bg-black/50">
                      Responsive OK
                    </span>
                  </div>
                </div>

                <p className="text-label-caps uppercase text-neutral-400 mb-2">
                  Edge Telemetry &amp; Link Health
                </p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="p-3 rounded-xl bg-[#F9F9FB]">
                    <p className="text-[10px] text-neutral-400 uppercase">
                      HTTP Status
                    </p>
                    <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                      {selectedItem.httpStatus}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F9F9FB]">
                    <p className="text-[10px] text-neutral-400 uppercase">
                      SSL Cert
                    </p>
                    <p className="text-xs font-semibold text-[#1D1D1F] mt-0.5 flex items-center gap-1">
                      <Lock className="w-3 h-3 text-emerald-600" />
                      {selectedItem.sslStatus}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F9F9FB]">
                    <p className="text-[10px] text-neutral-400 uppercase">
                      TTFB
                    </p>
                    <p className="text-xs font-semibold text-[#1D1D1F] mt-0.5">
                      {selectedItem.ttfb}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 mb-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 mb-1.5">
                    <span>ZERO-TRACKING COMPLIANCE</span>
                    <span>{selectedItem.zeroTrackingScore} / 100</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-emerald-200 overflow-hidden mb-2">
                    <div
                      className="h-full bg-emerald-600 rounded-full"
                      style={{ width: `${selectedItem.zeroTrackingScore}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-emerald-800">
                    <span>Third-party tracking scripts</span>
                    <span className="font-mono">
                      {selectedItem.trackersDetected} detected
                    </span>
                  </div>
                </div>

                <div className="mb-5">
                  <p className="text-label-caps uppercase text-neutral-400 mb-2">
                    Curator Editorial Rating
                  </p>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setCustomRating(star)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= customRating
                              ? "text-amber-500 fill-amber-500"
                              : "text-neutral-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-medium text-neutral-600 ml-2">
                      {customRating}.0 / 5.0 (Editorial Benchmark)
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleDecision(selectedItem.id, "approve")}
                    className="apple-press w-full py-2.5 rounded-full bg-[#0D9488] text-white text-label-md font-medium hover:bg-[#0F766E] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Publish to Live Index</span>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleDecision(selectedItem.id, "changes")}
                      className="py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8EA] text-xs font-medium text-[#1D1D1F] cursor-pointer"
                    >
                      Request Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(selectedItem.id, "reject")}
                      className="py-2 rounded-full bg-[#F5F5F7] hover:bg-red-50 hover:text-[#ba1a1a] text-xs font-medium text-[#414753] cursor-pointer"
                    >
                      Reject with Reason
                    </button>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </>
      )}

      {activeTab === "local" && (
        <div className="space-y-4">
          <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-headline-md text-[#1D1D1F]">
                Visitor Submissions (data/submissions.json)
              </h2>
              <p className="text-body-sm text-[#414753]">
                {writable
                  ? "Local write mode active — decisions persist to data/submissions.json."
                  : "Read-only preview (local file writes are restricted to development mode)."}
              </p>
            </div>
            <Link
              href="/submit"
              className="px-4 py-2 rounded-full bg-[#F0FDFA] text-[#0F766E] text-label-md font-semibold"
            >
              Open /submit form →
            </Link>
          </div>

          {localSubmissions.length === 0 ? (
            <div className="bg-white rounded-[24px] p-10 border border-[#E5E5EA] text-center text-body-md text-neutral-500">
              No local submissions recorded yet in data/submissions.json.
            </div>
          ) : (
            <div className="space-y-3">
              {localSubmissions.map((sub) => (
                <div
                  key={`${sub.url}:${sub.created_at}`}
                  className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-body-md font-semibold text-[#1D1D1F]">
                        {sub.name}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] text-[11px] font-medium">
                        {sub.status}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        {sub.category}
                      </span>
                    </div>
                    <p className="text-body-sm text-[#414753] mb-1">
                      {sub.tagline}
                    </p>
                    <p className="text-xs font-mono text-[#0D9488]">
                      {sub.url} · {sub.email}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      type="button"
                      disabled={!writable}
                      onClick={() => handleLocalSubmissionDecision(sub.url, "approved")}
                      className="apple-press px-3.5 py-1.5 rounded-full bg-[#0D9488] text-white text-xs font-medium hover:bg-[#0F766E] cursor-pointer disabled:opacity-40"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={!writable}
                      onClick={() => handleLocalSubmissionDecision(sub.url, "rejected")}
                      className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-red-50 hover:text-[#ba1a1a] text-xs font-medium text-[#414753] cursor-pointer disabled:opacity-40"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "candidates" && (
        <div className="space-y-6">
          {report && (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { label: "Raw Collected", value: report.totals.rawCollected },
                { label: "Unique Domains", value: report.totals.uniqueCandidates },
                { label: "Duplicates Merged", value: report.totals.duplicatesMerged },
                { label: "Cleared (CC0)", value: report.totals.commerciallyCleared },
                { label: "Pending License", value: report.totals.pendingLicenseReview },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-[20px] p-4 border border-[#E5E5EA]"
                >
                  <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-headline-md text-[#1D1D1F]">
                    {stat.value.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-[22px] p-5 border border-[#E5E5EA]">
            <h2 className="text-headline-md text-[#1D1D1F] mb-2">
              Domain Moderation (data/moderation.json)
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (hideInput.trim()) handleModeration(hideInput.trim(), "hide_domain");
              }}
              className="flex flex-wrap gap-2 mb-4"
            >
              <input
                type="text"
                value={hideInput}
                onChange={(e) => setHideInput(e.target.value)}
                placeholder="domain.com to hide from public listings..."
                className="flex-1 min-w-[220px] px-4 py-2 rounded-full bg-[#F9F9FB] border border-black/[0.08] text-body-sm focus:outline-none focus:border-[#0D9488]"
              />
              <button
                type="submit"
                disabled={!writable}
                className="apple-press px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold cursor-pointer disabled:opacity-40"
              >
                Hide Domain
              </button>
            </form>
            {hiddenDomains.length === 0 ? (
              <p className="text-body-sm text-neutral-400">
                No hidden domains in data/moderation.json.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {hiddenDomains.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#ba1a1a] text-xs font-mono"
                  >
                    {d}
                    <button
                      type="button"
                      disabled={!writable}
                      onClick={() => handleModeration(d, "unhide_domain")}
                      className="hover:underline font-sans font-semibold cursor-pointer disabled:opacity-40"
                    >
                      Restore
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-[24px] border border-[#E5E5EA] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/[0.06] text-label-caps uppercase text-neutral-400">
                  <th className="py-3.5 px-5">Top Discovery Candidates</th>
                  <th className="py-3.5 px-4">Sources</th>
                  <th className="py-3.5 px-4">Rank</th>
                  <th className="py-3.5 px-4">Discovery Score</th>
                  <th className="py-3.5 px-5 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05] text-body-sm">
                {candidates.map((cand) => (
                  <tr key={cand.domain} className="hover:bg-[#F9F9FB]">
                    <td className="py-3 px-5">
                      <p className="font-semibold text-[#1D1D1F]">{cand.name}</p>
                      <p className="font-mono text-xs text-neutral-400">{cand.domain}</p>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#414753]">
                      {cand.sources.map((s) => s.name).join(", ")}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">
                      {cand.rank ? `#${cand.rank.toLocaleString()}` : "-"}
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#0D9488]">
                      {cand.discoveryScore ?? "-"}
                    </td>
                    <td className="py-3 px-5 text-right">
                      <button
                        type="button"
                        disabled={!writable}
                        onClick={() => handleModeration(cand.domain, "hide_domain")}
                        className="text-xs font-medium text-[#ba1a1a] hover:underline cursor-pointer disabled:opacity-40"
                      >
                        Hide
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "directory" && (
        <div className="bg-white rounded-[24px] border border-[#E5E5EA] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.06] text-label-caps uppercase text-neutral-400">
                <th className="py-3.5 px-5">Website</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Pricing</th>
                <th className="py-3.5 px-4">Score</th>
                <th className="py-3.5 px-5 text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] text-body-sm">
              {WEBSITES.map((w) => (
                <tr key={w.slug} className="hover:bg-[#F9F9FB]">
                  <td className="py-3 px-5 font-semibold text-[#1D1D1F]">
                    {w.name}{" "}
                    <span className="font-mono text-xs font-normal text-neutral-400 ml-1">
                      {w.domain}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#414753]">{w.categoryName}</td>
                  <td className="py-3 px-4">{w.pricingModel}</td>
                  <td className="py-3 px-4 font-semibold text-[#0D9488]">
                    {w.curatorScore}
                  </td>
                  <td className="py-3 px-5 text-right">
                    <Link
                      href={`/website/${w.slug}`}
                      className="text-[#0D9488] hover:underline"
                    >
                      Inspect →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "categories" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] hover:border-[#0D9488]"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-body-md font-semibold text-[#1D1D1F]">
                  {c.name}
                </h3>
                <span className="text-xs font-mono text-[#0D9488]">
                  {c.benchmarkPassRate}
                </span>
              </div>
              <p className="text-body-sm text-neutral-500">
                {c.toolCount} tools • Curated by {c.curator}
              </p>
            </Link>
          ))}
        </div>
      )}

      {activeTab === "collections" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURATED_STACKS.map((s) => (
            <Link
              key={s.slug}
              href="/collections"
              className="bg-white rounded-[22px] p-5 border border-[#E5E5EA] hover:border-[#0D9488]"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-body-md font-semibold text-[#1D1D1F]">
                  {s.title}
                </h3>
                <span className="text-xs text-neutral-400">{s.badge}</span>
              </div>
              <p className="text-body-sm text-neutral-500">{s.subtitle}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
