import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Layout,
  Package,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Webhook,
  Wrench,
} from "lucide-react";
import {
  DEV_CATEGORIES,
  DEV_DIAGNOSTIC_TASKS,
  DEV_LOCAL_UTILITY_LINKS,
  type DevCategory,
} from "@/data/dev-toolkits";
import { WEBSITES, getWebsiteBySlug } from "@/data/webora-data";
import { ToolLogo } from "@/components/ToolLogo";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Development & Engineering Toolkit — SDLC Tools, Diagnostics & Utilities",
  description:
    "Explore 240+ vetted websites, IDEs, frameworks, API testers, databases, website diagnostics, SDK registries, and privacy-first browser utilities.",
  alternates: { canonical: "/dev" },
  openGraph: {
    title: "Development & Engineering Toolkit · Siftly",
    description:
      "Full software lifecycle discovery: Explore 15 engineering categories, find tools by problem, or run local zero-upload developer utilities.",
    url: "/dev",
  },
};

function DevCatIcon({ iconKey, className }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "layout":
      return <Layout className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "webhook":
      return <Webhook className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "git":
      return <GitBranch className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    default:
      return <Terminal className={className} aria-hidden="true" />;
  }
}

const SDLC_STAGES: DevCategory["sdlcStage"][] = [
  "Plan & Code",
  "Build & Data",
  "Test & Diagnose",
  "Ship & Operate",
];

export default function DevToolkitPage() {
  const devTools = WEBSITES.filter((w) => (w.devCategories?.length ?? 0) > 0);
  const openSourceCount = devTools.filter(
    (t) => t.isOpenSource || t.pricingModel === "Open Source"
  ).length;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Development & Engineering", path: "/dev" },
  ]);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Development & Engineering Toolkit · Siftly",
    description:
      "Full software development lifecycle directory organized across 15 engineering categories, diagnostic tasks, and client-side utilities.",
    url: absoluteUrl("/dev"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: DEV_CATEGORIES.length,
      itemListElement: DEV_CATEGORIES.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cat.name,
        url: absoluteUrl(`/dev/${cat.slug}`),
      })),
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-9">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Hero + Three Core Experiences Banner */}
      <header className="rounded-[26px] sm:rounded-[30px] border border-black/[0.08] bg-gradient-to-br from-[#F0FDFA]/80 via-white to-[#faf9f7] p-6 sm:p-8 shadow-[var(--shadow-subtle)]">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-mono uppercase tracking-wider text-[#0F766E] mb-2.5">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Development &amp; Engineering · 15 SDLC Categories</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-display-hero text-[#171717]">
              Everything developers need to build, test, deploy, and diagnose software.
            </h1>
            <p className="text-[16px] text-[#52525b] leading-relaxed">
              Organized across the software lifecycle — from Java, Python, TypeScript, and mobile IDEs to REST/GraphQL testing, database engineering, DNS/SSL diagnostics, and privacy-first local utilities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[13px] font-mono text-[#52525b] shrink-0">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.07]">
              {devTools.length} curated tools
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.07]">
              {openSourceCount} open-source
            </span>
          </div>
        </div>

        {/* 3 Experiences Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <a
            href="#explore-tools"
            className="rounded-[20px] border border-black/[0.08] bg-white p-4 hover-lift group"
          >
            <p className="text-[12px] font-mono uppercase tracking-wider text-[#0F766E]">
              01 · Explore Tools
            </p>
            <p className="text-[15.5px] font-semibold text-[#171717] group-hover:text-[#0D9488] mt-1">
              Browse 15 Engineering Categories
            </p>
            <p className="text-[13.5px] text-[#52525b] leading-relaxed mt-1">
              Filter by language, pricing, self-hosted mode, and official documentation.
            </p>
          </a>

          <a
            href="#find-by-task"
            className="rounded-[20px] border border-black/[0.08] bg-white p-4 hover-lift group"
          >
            <p className="text-[12px] font-mono uppercase tracking-wider text-[#0F766E]">
              02 · Find by Task &amp; Diagnostics
            </p>
            <p className="text-[15.5px] font-semibold text-[#171717] group-hover:text-[#0D9488] mt-1">
              Solve Specific Engineering Problems
            </p>
            <p className="text-[13.5px] text-[#52525b] leading-relaxed mt-1">
              Diagnose SSL, DNS, downtime, headers, errors, REST APIs, and schemas.
            </p>
          </a>

          <Link
            href="/utilities"
            className="rounded-[20px] border border-[#0D9488]/30 bg-[#F0FDFA]/55 p-4 hover-lift group"
          >
            <p className="text-[12px] font-mono uppercase tracking-wider text-[#0F766E]">
              03 · Online Developer Utilities
            </p>
            <p className="text-[15.5px] font-semibold text-[#171717] group-hover:text-[#0D9488] mt-1">
              Zero-Upload Browser Workbench →
            </p>
            <p className="text-[13.5px] text-[#52525b] leading-relaxed mt-1">
              Format JSON, inspect JWTs, test regex, convert cURL &amp; timestamps locally.
            </p>
          </Link>
        </div>
      </header>

      {/* Experience 1: 15 Structured Engineering Categories */}
      <section id="explore-tools" className="space-y-5 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-display-section text-[#141416]">
              Explore Tools by Engineering Discipline
            </h2>
            <p className="text-[13px] text-[#55555e]">
              Multi-category indexing keeps every tool as one verified record surfaced wherever workflows overlap.
            </p>
          </div>
          <Link
            href="/professions/developers"
            className="text-[12.5px] font-semibold text-[#0D9488] hover:underline shrink-0"
          >
            Developer quick stack →
          </Link>
        </div>

        <div className="space-y-5">
          {SDLC_STAGES.map((stage) => {
            const cats = DEV_CATEGORIES.filter((c) => c.sdlcStage === stage);
            return (
              <div key={stage} className="space-y-2.5">
                <h3 className="text-[12px] font-mono uppercase tracking-wider text-[#71717a]">
                  SDLC Stage · {stage}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {cats.map((cat) => {
                    const count = devTools.filter((w) =>
                      w.devCategories?.includes(cat.slug)
                    ).length;
                    return (
                      <li key={cat.slug}>
                        <Link
                          href={`/dev/${cat.slug}`}
                          className="group flex h-full flex-col justify-between gap-2 rounded-2xl border border-black/[0.07] bg-white p-3.5 hover-lift shadow-[0_2px_8px_rgba(20,20,22,0.02)]"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`w-8 h-8 rounded-xl ${cat.accentBg} ${cat.accentText} inline-flex items-center justify-center`}
                              >
                                <DevCatIcon iconKey={cat.iconKey} className="w-4 h-4" />
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[10.5px] font-mono text-[#55555e]">
                                {count} tools
                              </span>
                            </div>

                            <h4 className="text-[15px] font-semibold text-[#141416] group-hover:text-[#0D9488] transition-colors">
                              {cat.name}
                            </h4>
                            <p className="text-[12px] text-[#42424a] line-clamp-2 leading-snug">
                              {cat.tagline}
                            </p>

                            <div className="flex flex-wrap gap-1 pt-0.5">
                              {cat.subcategories.slice(0, 3).map((sub) => (
                                <span
                                  key={sub.name}
                                  className="px-2 py-0.5 rounded-full bg-[#faf9f7] border border-black/[0.05] text-[10px] text-[#55555e] truncate max-w-full"
                                >
                                  {sub.name}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-black/[0.05] flex items-center justify-between text-[11.5px] font-semibold text-[#0D9488]">
                            <span>{cat.subcategories.length} subcategories</span>
                            <ArrowRight className="w-3.5 h-3.5 arrow-slide" aria-hidden="true" />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience 2: Task-Based Discovery & Diagnostics */}
      <section
        id="find-by-task"
        className="pt-6 border-t border-black/[0.06] space-y-4 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0F766E] mb-1">
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Task &amp; Diagnostic Discovery</span>
            </div>
            <h2 className="text-display-section text-[#141416]">
              What do you need to diagnose or accomplish?
            </h2>
            <p className="text-[12.5px] text-[#55555e] mt-0.5">
              Website health-check entries link out to verified external tools; Webora helps you pick the right checker rather than executing network scans itself.
            </p>
          </div>
          <Link
            href="/dev/website-health-diagnostics"
            className="text-[12.5px] font-semibold text-[#0D9488] hover:underline shrink-0"
          >
            All diagnostics tools →
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {DEV_DIAGNOSTIC_TASKS.map((task) => {
            const picks = task.recommendedSlugs
              .map((slug) => getWebsiteBySlug(slug))
              .filter((item): item is NonNullable<typeof item> => Boolean(item))
              .slice(0, 3);
            const targetHref = task.utilityToolId
              ? `/utilities?tool=${task.utilityToolId}`
              : `/dev/${task.devCategorySlug}`;

            return (
              <li
                key={task.label}
                className="flex flex-col justify-between gap-2.5 rounded-2xl border border-black/[0.07] bg-white p-3.5 shadow-[0_2px_8px_rgba(20,20,22,0.02)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={targetHref}
                      className="text-[14.5px] font-semibold text-[#141416] hover:text-[#0D9488] transition-colors"
                    >
                      {task.label}
                    </Link>
                    {task.utilityToolId && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-semibold text-emerald-700 shrink-0">
                        Local tool
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[#42424a] leading-snug">
                    {task.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-black/[0.05]">
                  <div className="flex flex-wrap gap-1.5">
                    {picks.map((tool) => (
                      <Link
                        key={tool.slug}
                        href={`/website/${tool.slug}`}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#F5F5F7] hover:bg-[#CCFBF1]/60 text-[11px] font-medium text-[#141416] transition-colors"
                      >
                        <ToolLogo site={tool} size="xs" verified={tool.isVerified} />
                        <span>{tool.name}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11.5px]">
                    <Link
                      href={`/search?q=${encodeURIComponent(task.query)}`}
                      className="text-[#55555e] hover:text-[#141416]"
                    >
                      Search matching tools
                    </Link>
                    <Link
                      href={targetHref}
                      className="font-semibold text-[#0D9488] hover:underline"
                    >
                      {task.utilityToolId ? "Open utility →" : "Explore category →"}
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Experience 3: Built-in Zero-Upload Developer Utilities */}
      <section className="pt-6 border-t border-black/[0.06] space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700 mb-1">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Privacy-First Local Utilities · Nothing Leaves Your Browser</span>
            </div>
            <h2 className="text-display-section text-[#141416]">
              Online Developer Utilities on Webora
            </h2>
          </div>
          <Link
            href="/utilities"
            className="text-[12.5px] font-semibold text-[#0D9488] hover:underline shrink-0"
          >
            Open full utilities workbench →
          </Link>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {DEV_LOCAL_UTILITY_LINKS.map((util) => (
            <li key={util.id}>
              <Link
                href={`/utilities?tool=${util.id}`}
                className="group flex h-full flex-col justify-between gap-1.5 rounded-2xl border border-black/[0.07] bg-white p-3 hover-lift"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-medium text-emerald-700 mb-1">
                    Client-side
                  </span>
                  <h3 className="text-[14px] font-semibold text-[#141416] group-hover:text-[#0D9488]">
                    {util.label}
                  </h3>
                  <p className="text-[11.5px] text-[#55555e] mt-0.5">{util.hint}</p>
                </div>
                <span className="text-[11px] font-semibold text-[#0D9488] pt-1">
                  Launch →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
