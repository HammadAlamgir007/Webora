import { AI_CATALOG_WEBSITES } from "./ai-tools-catalog";
import { EXPANSION_WEBSITES } from "./webora-expansion";
import { QUICK_CATALOG_WEBSITES } from "./quick-catalog";
import { PRO_CATALOG_WEBSITES } from "./pro-catalog";
import { DEV_CATALOG_WEBSITES } from "./dev-catalog";
import { DEEP_CATEGORY_WEBSITES } from "./categories-deep-catalog";
import { EXISTING_DEV_TOOL_OVERRIDES } from "./dev-toolkits";

export type PricingModel =
  | "Free"
  | "Freemium"
  | "Open Source"
  | "One-time Buy"
  | "Commercial"
  | "Verify";

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  popular?: boolean;
}

export interface WebsiteFeature {
  title: string;
  description: string;
  icon: "command" | "git" | "cycle" | "triage" | "shield" | "zap" | "layers" | "cpu";
}

export interface BenchmarkBar {
  label: string;
  valueLabel: string;
  percent: number;
  highlight?: boolean;
}

export interface WebsiteItem {
  slug: string;
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  whyItMatters: string[];
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  pricingModel: PricingModel;
  pricingBadge: string;
  platforms: string[];
  curatorScore: number;
  rankLabel?: string;
  isVerified: boolean;
  isTrending: boolean;
  recentlyAdded?: string;
  isClientSide?: boolean;
  zeroTrackers?: boolean;
  tags: string[];
  footerNote: string;
  iconBg: string;
  iconText: string;
  iconTextColor?: string;
  previewImage: string;
  previewCaption?: string;
  lastChecked: string;
  evaluatedBy: string;
  indexedId: string;
  version?: string;
  location?: string;
  uptime?: string;
  specs: { label: string; value: string }[];
  benchmarks?: {
    title: string;
    subtitle: string;
    bars: BenchmarkBar[];
  };
  features: WebsiteFeature[];
  strengths: { title: string; detail: string }[];
  limitations: { title: string; detail: string }[];
  pricingTiers: PricingTier[];
  alternatives: string[];
  collections: string[];
  extraCategorySlugs?: string[];
  devCategories?: string[];
  devSubcategories?: Record<string, string[]>;
  languages?: string[];
  frameworks?: string[];
  hostingMode?: "Cloud" | "Self-hosted" | "Local" | "Cloud & Self-hosted" | "Hybrid";
  experienceLevel?: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  docsUrl?: string;
  repoUrl?: string;
  packageRegistry?: string;
  isOpenSource?: boolean;
  isRecentlyUpdated?: boolean;
  professions?: string[];
  useCases?: string[];
  pricingVerifiedAt?: string;
  featuresVerifiedAt?: string;
  websiteStatus?: "active" | "candidate" | "verified" | "unverified";
  sourceType?: string;
  sourceUrl?: string;
  verificationMethod?: string;
  confidenceScore?: number;
  editorialNotes?: string;
  indexMetadata: {
    firstIndexed: string;
    primaryTech: string;
    hostingInfra: string;
    categoryPath: string;
  };
}

export interface CategoryItem {
  slug: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  toolCount: number;
  icon:
    | "sparkles"
    | "terminal"
    | "pen"
    | "clock"
    | "film"
    | "file"
    | "landmark"
    | "shield"
    | "wrench"
    | "shopping"
    | "newspaper"
    | "download";
  accentBg: string;
  accentText: string;
  volumeLabel: string;
  benchmarkPassRate: string;
  benchmarkDelta: string;
  updatedAgo: string;
  curator: string;
  isFeatured?: boolean;
  priorityLabel?: string;
  subcategories: string[];
  evaluationCriteria: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface StackItem {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: "emerald" | "blue" | "slate" | "amber";
  toolCount: number;
  savesLabel: string;
  updatedLabel: string;
  image: string;
  category: "Developer Stacks" | "AI Workbenches" | "Privacy & Offline" | "Student & Academic";
  toolSlugs: string[];
  tags: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "ai-machine-intelligence",
    name: "AI Tools",
    shortDesc:
      "AI chat, writing assistants, coding agents, image & video generators, automation, and local models.",
    longDesc:
      "High-priority directory covering AI chatbots, coding assistants, image and video generators, audio synthesis, research helpers, automation, and offline LLMs.",
    toolCount: 412,
    icon: "sparkles",
    accentBg: "bg-[#CCFBF1]/80",
    accentText: "text-[#0F766E]",
    volumeLabel: "FEATURED PRIORITY INDEX • VOL. 08",
    benchmarkPassRate: "94.8%",
    benchmarkDelta: "+3.2% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    isFeatured: true,
    priorityLabel: "High Priority · Featured",
    subcategories: [
      "All AI Tools",
      "AI Writing & Chat",
      "AI Coding & Agents",
      "AI Image & Design",
      "AI Video Generation",
      "AI Audio & Music",
      "AI Productivity & Docs",
      "Automation & Workflows",
      "AI Education & Research",
      "AI Marketing & SEO",
      "OSINT & Intelligence",
      "Local & Offline LLMs",
    ],
    evaluationCriteria: [
      {
        title: "1. Practical Accuracy",
        description:
          "Tools focused on search and research are checked for reliable citations and transparent sourcing.",
      },
      {
        title: "2. Data & Privacy Terms",
        description:
          "We note whether uploaded files or prompts are excluded from training or can run locally.",
      },
      {
        title: "3. Honest Pricing",
        description:
          "Free tiers and paid limits are stated clearly without hidden paywalls.",
      },
    ],
    faqs: [
      {
        question: "Can tool creators pay to rank higher in this category?",
        answer:
          "No. Siftly never accepts payment to boost rankings or Curator Scores.",
      },
    ],
  },
  {
    slug: "developer-tooling",
    name: "Developer Tools",
    shortDesc:
      "Code editors, IDEs, UI kits, API clients, databases, issue tracking, and CLI tools.",
    longDesc:
      "Practical software engineering websites and tools including code editors, UI component libraries, API clients, hosted databases, and issue trackers.",
    toolCount: 580,
    icon: "terminal",
    accentBg: "bg-slate-100",
    accentText: "text-[#1D1D1F]",
    volumeLabel: "INDEX REPOSITORY • VOL. 02",
    benchmarkPassRate: "96.4%",
    benchmarkDelta: "+4.1% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Dev Tools",
      "Code Editors & IDEs",
      "UI & Frontend Kits",
      "Backend Frameworks",
      "API Clients",
      "Databases & Auth",
      "Developer Utilities",
      "Site Diagnostics & Health",
      "Testing & QA",
      "DevOps & Cloud",
      "SDKs & Registries",
      "Project & Issue Tracking",
      "Terminals & CLI",
      "Technical SEO",
      "Search Performance",
      "SEO Audits",
      "Schema & Structured Data",
    ],
    evaluationCriteria: [
      {
        title: "1. Speed & Reliability",
        description:
          "Selected for fast everyday coding workflows, clean docs, and dependable uptime.",
      },
      {
        title: "2. Open Standards",
        description:
          "Preference for tools that support Git, SQL, and standard portable formats.",
      },
    ],
    faqs: [],
  },
  {
    slug: "software-downloads",
    name: "Software & Downloads",
    shortDesc:
      "Official Android APK repositories, desktop app hubs, Linux stores, and package directories.",
    longDesc:
      "Clean official portals to download signed Android APKs, open-source desktop software, batch Windows installers, and package repositories.",
    toolCount: 240,
    icon: "download",
    accentBg: "bg-teal-50",
    accentText: "text-[#0F766E]",
    volumeLabel: "INDEX REPOSITORY • VOL. 14",
    benchmarkPassRate: "95.0%",
    benchmarkDelta: "+3.1% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Downloads",
      "Android & APK Stores",
      "Desktop Installers",
      "Linux & Open Source",
      "Software Discovery",
    ],
    evaluationCriteria: [
      {
        title: "1. Official & Signed Builds",
        description:
          "Lists clean official repositories and cryptographically verified APK archives without malware bundles.",
      },
    ],
    faqs: [],
  },
  {
    slug: "design-typography",
    name: "Design & Creative",
    shortDesc:
      "UI design suites, whiteboards, typography, color tools, photography, and visual arts.",
    longDesc:
      "Websites for product design, vector drawing, font discovery, photography, illustration, and creative inspiration.",
    toolCount: 340,
    icon: "pen",
    accentBg: "bg-orange-50",
    accentText: "text-[#9b3f00]",
    volumeLabel: "INDEX REPOSITORY • VOL. 04",
    benchmarkPassRate: "92.1%",
    benchmarkDelta: "+2.4% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Design Tools",
      "UI & Prototyping",
      "Vector & Whiteboards",
      "Color & Fonts",
      "Photography & Visual Arts",
    ],
    evaluationCriteria: [
      {
        title: "1. Clean Exports",
        description:
          "Supports standard formats such as SVG, PNG, CSS tokens, or Figma files.",
      },
      {
        title: "2. Clear Licensing",
        description:
          "Font and asset libraries clearly state personal and commercial usage terms.",
      },
    ],
    faqs: [],
  },
  {
    slug: "productivity-focus",
    name: "Productivity & Work",
    shortDesc:
      "Notes, knowledge bases, calm calendars, launchers, writing apps, and reading tools.",
    longDesc:
      "Websites and desktop apps that help you organize notes, manage tasks, publish writing, and focus without clutter.",
    toolCount: 490,
    icon: "clock",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    volumeLabel: "INDEX REPOSITORY • VOL. 05",
    benchmarkPassRate: "93.5%",
    benchmarkDelta: "+1.9% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Productivity",
      "Notes & Knowledge",
      "Launchers & Command Bars",
      "Writing & Publishing",
      "Reading & Focus",
    ],
    evaluationCriteria: [
      {
        title: "1. Fast Daily Workflows",
        description:
          "Low-friction capture, clean keyboard navigation, and portable markdown/text exports.",
      },
    ],
    faqs: [],
  },
  {
    slug: "documents-knowledge",
    name: "Documents & PDF",
    shortDesc:
      "PDF editors, file compressors, format converters, typesetting, and spreadsheets.",
    longDesc:
      "Everyday websites to merge, split, compress, edit, convert, and typeset PDFs, office documents, and academic papers.",
    toolCount: 185,
    icon: "file",
    accentBg: "bg-sky-50",
    accentText: "text-[#0071E3]",
    volumeLabel: "INDEX REPOSITORY • VOL. 03",
    benchmarkPassRate: "95.2%",
    benchmarkDelta: "+5.1% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Document Tools",
      "PDF Compression & Editing",
      "Typesetting & LaTeX",
      "Spreadsheets & Docs",
    ],
    evaluationCriteria: [
      {
        title: "1. Privacy & Clean Downloads",
        description:
          "No deceptive ad buttons, wait timers, or unnecessary account walls for basic file tasks.",
      },
    ],
    faqs: [],
  },
  {
    slug: "everyday-micro-utilities",
    name: "Online Utilities",
    shortDesc:
      "Image optimizers, converters, calculators, web checkers, and quick everyday utilities.",
    longDesc:
      "Fast single-purpose websites for compressing images, converting formats, checking links, calculations, and everyday online tasks.",
    toolCount: 325,
    icon: "wrench",
    accentBg: "bg-blue-50",
    accentText: "text-[#0059b5]",
    volumeLabel: "INDEX REPOSITORY • VOL. 06",
    benchmarkPassRate: "96.0%",
    benchmarkDelta: "+3.7% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Utilities",
      "Image & File Optimizers",
      "Converters & Calculators",
      "Web & Quick Tools",
    ],
    evaluationCriteria: [
      {
        title: "1. Instant Usability",
        description:
          "Works directly in the browser without forced signups or heavy bloat.",
      },
    ],
    faqs: [],
  },
  {
    slug: "media-video-production",
    name: "Media & Streaming",
    shortDesc:
      "Video & music streaming platforms, movies, podcasts, screen capture, and video editors.",
    longDesc:
      "Trusted destinations for watching movies and TV, listening to music and radio, capturing screens, and editing audio or video.",
    toolCount: 215,
    icon: "film",
    accentBg: "bg-purple-50",
    accentText: "text-purple-700",
    volumeLabel: "INDEX REPOSITORY • VOL. 07",
    benchmarkPassRate: "91.0%",
    benchmarkDelta: "+2.8% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Media",
      "Movies & Streaming",
      "Music & Audio",
      "Screen Capture",
      "Video & Audio Editors",
    ],
    evaluationCriteria: [
      {
        title: "1. Official Platforms & Clean Exports",
        description:
          "Includes official streaming destinations and reliable editors without intrusive watermarks.",
      },
    ],
    faqs: [],
  },
  {
    slug: "education-learning",
    name: "Education & Books",
    shortDesc:
      "Online courses, digital libraries, ebooks, coding practice, science, and open research.",
    longDesc:
      "High-value websites for learning new skills, reading free books, exploring science and museums, and accessing open academic research.",
    toolCount: 214,
    icon: "pen",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-800",
    volumeLabel: "INDEX REPOSITORY • VOL. 11",
    benchmarkPassRate: "92.6%",
    benchmarkDelta: "+2.8% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Education",
      "Courses & STEM",
      "Coding Practice",
      "Books & Libraries",
      "Science & Research",
    ],
    evaluationCriteria: [
      {
        title: "1. Accessible Knowledge",
        description:
          "Clear free tiers, verified open libraries, and structured learning resources.",
      },
    ],
    faqs: [],
  },
  {
    slug: "business-ledger",
    name: "Business & Finance",
    shortDesc:
      "Accounting, invoicing, personal finance, analytics, payments, and company tools.",
    longDesc:
      "Websites for managing invoices, tracking personal finances, viewing privacy-friendly analytics, and running small businesses.",
    toolCount: 160,
    icon: "landmark",
    accentBg: "bg-amber-50",
    accentText: "text-amber-800",
    volumeLabel: "INDEX REPOSITORY • VOL. 09",
    benchmarkPassRate: "90.4%",
    benchmarkDelta: "+1.5% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Business",
      "Accounting & Invoicing",
      "Personal Finance",
      "Analytics & Operations",
    ],
    evaluationCriteria: [
      {
        title: "1. Clear Pricing",
        description:
          "Transparent plans and straightforward exports without hidden fees.",
      },
    ],
    faqs: [],
  },
  {
    slug: "privacy-encryption",
    name: "Privacy & Security",
    shortDesc:
      "Password managers, encrypted email & cloud storage, private search, VPNs, and cybersecurity.",
    longDesc:
      "Security-focused websites and tools for protecting accounts, encrypting files, searching privately, and reducing online tracking.",
    toolCount: 120,
    icon: "shield",
    accentBg: "bg-zinc-100",
    accentText: "text-zinc-800",
    volumeLabel: "INDEX REPOSITORY • VOL. 10",
    benchmarkPassRate: "97.1%",
    benchmarkDelta: "+2.0% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Privacy Tools",
      "Password Managers",
      "Encrypted Email & Storage",
      "Private Search & VPN",
      "Cybersecurity",
    ],
    evaluationCriteria: [
      {
        title: "1. Verifiable Security",
        description:
          "Preference for open-source clients and published independent audits.",
      },
    ],
    faqs: [],
  },
  {
    slug: "shopping-commerce",
    name: "Shopping & Stores",
    shortDesc:
      "Trusted online marketplaces, retail stores, bookshops, tech retailers, and regional shops.",
    longDesc:
      "Official online shopping websites and regional storefronts across books, electronics, everyday goods, and marketplaces.",
    toolCount: 280,
    icon: "shopping",
    accentBg: "bg-rose-50",
    accentText: "text-rose-700",
    volumeLabel: "INDEX REPOSITORY • VOL. 12",
    benchmarkPassRate: "93.0%",
    benchmarkDelta: "+2.1% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Shopping",
      "Online Marketplaces",
      "Books & Media Stores",
      "Tech & Retail",
    ],
    evaluationCriteria: [
      {
        title: "1. Official Storefronts",
        description:
          "Only direct official retailer and marketplace domains are listed.",
      },
    ],
    faqs: [],
  },
  {
    slug: "news-games-sports",
    name: "News, Games & Sports",
    shortDesc:
      "Live sports broadcasters & scores, browser games, independent journalism, reference, and travel.",
    longDesc:
      "General-interest web destinations covering news, reference encyclopedias, live sports schedules, browser games, health, and travel.",
    toolCount: 300,
    icon: "newspaper",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-700",
    volumeLabel: "INDEX REPOSITORY • VOL. 13",
    benchmarkPassRate: "94.0%",
    benchmarkDelta: "+1.8% this quarter",
    updatedAgo: "Updated recently",
    curator: "Siftly Editors",
    subcategories: [
      "All Topics",
      "News & Journalism",
      "Sports & Live Scores",
      "Browser & Indie Games",
      "Reference & Travel",
    ],
    evaluationCriteria: [
      {
        title: "1. Official & Trusted Sources",
        description:
          "Direct publishers, official leagues, and legitimate browser platforms.",
      },
    ],
    faqs: [],
  },
];

const CORE_WEBSITES: WebsiteItem[] = [
  {
    slug: "linear",
    name: "Linear",
    domain: "linear.app",
    url: "https://linear.app",
    tagline:
      "The issue tracking system designed with absolute speed, streamlined keyboard commands, cycle planning, and git workflow synchronization.",
    description:
      "Linear reinvented the stagnant issue tracker paradigm by treating software development not as a passive ticketing bureaucracy, but as a high-velocity creative discipline.",
    whyItMatters: [
      "Linear reinvented the stagnant issue tracker paradigm by treating software development not as a passive ticketing bureaucracy, but as a high-velocity creative discipline. Inspired by high-performance IDEs and macOS utility apps, Linear executes every mutation instantaneously using client-side state caching with optimistic rollbacks.",
      "For engineering teams suffering under heavyweight platforms like legacy Jira, Linear eliminates modal delays, page refreshes, and context switching. By establishing a rigid, opinionated cadence around Cycles (automated recurring timeboxes) rather than open-ended kanban sprawl, it aligns developers directly with shipping cadence.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "Project & Issue Tracking",
    pricingModel: "Freemium",
    pricingBadge: "Free Tier Available",
    platforms: ["Web", "macOS", "iOS"],
    curatorScore: 9.8,
    rankLabel: "Curator Verified",
    isVerified: true,
    isTrending: true,
    zeroTrackers: true,
    tags: ["Productivity", "Free Tier", "Syncs GitHub"],
    footerNote: "Curator Verified",
    iconBg: "bg-[#1D1D1F]",
    iconText: "L",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    previewCaption:
      "Linear's minimalist desktop view: Zero-latency filtering, dark mode contrast, and contextual status tags.",
    lastChecked: "Yesterday 16:42 UTC",
    evaluatedBy: "Elena Rostova (Lead Curator)",
    indexedId: "WBR-LN-0842",
    version: "v2025.2",
    location: "San Francisco, CA",
    uptime: "99.99% Core Uptime",
    specs: [
      { label: "Input Latency", value: "< 32ms" },
      { label: "Offline Engine", value: "SQLite IndexedDB" },
      { label: "Sync Protocol", value: "WebSockets Delta" },
    ],
    benchmarks: {
      title: "DISCOVERY BENCHMARK: STATE MUTATION LATENCY",
      subtitle: "12x Faster than Industry Avg",
      bars: [
        { label: "Linear (Optimistic Client Sync)", valueLabel: "28 ms", percent: 12, highlight: true },
        { label: "Modern Cloud Tracker (GitHub Projects)", valueLabel: "185 ms", percent: 45 },
        { label: "Legacy Enterprise Suite", valueLabel: "680 ms", percent: 92 },
      ],
    },
    features: [
      {
        title: "Command K & Shortcuts",
        description:
          "Total navigation without lifting hands from home row. Every single action—reassigning, priority switching, status updating—features dedicated keystrokes.",
        icon: "command",
      },
      {
        title: "Bidirectional Git Integration",
        description:
          'Create git branches directly from an issue ticket. Issues automatically shift to "In Review" when pull requests open, and close on squash-merge.',
        icon: "git",
      },
      {
        title: "Cycles & Burnup Velocity",
        description:
          "Automated sprint rhythms that carry incomplete work cleanly without arduous ritual planning. Real-time projected scope and historical team momentum.",
        icon: "cycle",
      },
      {
        title: "Triage & Customer Support",
        description:
          "Intake requests from Slack, Discord, or Zendesk into an isolated staging triage chamber before polluting developer engineering backlogs.",
        icon: "triage",
      },
    ],
    strengths: [
      {
        title: "Unrivaled Speed",
        detail: "Interactions execute under 50ms without spinners or load screens.",
      },
      {
        title: "Typographic Discipline",
        detail: "Clean, quiet design reduces cognitive fatigue during 8-hour workdays.",
      },
      {
        title: "Offline First",
        detail: "You can triage, write issues, and assign team members on aircraft Wi-Fi without drops.",
      },
      {
        title: "Generous Free Tier",
        detail: "Fully supports early-stage bootstrapped startups with zero user count artificial caps.",
      },
    ],
    limitations: [
      {
        title: "Opinionated Paradigm",
        detail: "Teams requiring traditional waterfall, nested 5-tier epics, or complex field validation may struggle.",
      },
      {
        title: "Developer-centric UX",
        detail: "Non-technical marketing and HR departments frequently find keyboard shortcuts intimidating.",
      },
      {
        title: "No Legacy Gantt Charts",
        detail: "Linear intentionally avoids complex Gantt timelines in favor of simplified Roadmaps.",
      },
    ],
    pricingTiers: [
      {
        name: "Free Plan",
        price: "$0",
        description:
          "Unlimited members, 250 active issues, core GitHub & Slack integrations. Ideal for indie builders.",
      },
      {
        name: "Standard",
        price: "$8",
        period: "/usr/mo",
        popular: true,
        description:
          "Unlimited active issues, private team workspaces, infinite file attachments, custom roadmaps.",
      },
      {
        name: "Plus",
        price: "$14",
        period: "/usr/mo",
        description:
          "SOC2 Type II compliance reports, SAML SSO, advanced analytics, custom export pipelines.",
      },
    ],
    alternatives: ["raycast", "cursor", "v0", "github-issues"],
    collections: ["sovereign-developer-toolkit", "essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "October 2020",
      primaryTech: "TypeScript, React, Electron",
      hostingInfra: "Google Cloud Platform",
      categoryPath: "/tools/dev/pm",
    },
  },
  {
    slug: "perplexity",
    name: "Perplexity AI",
    domain: "perplexity.ai",
    url: "https://www.perplexity.ai",
    tagline:
      "An AI-powered conversational search engine providing direct citations, multimodal query resolution, and live web synthesis without advertising interference.",
    description:
      "Replaces conventional blue search links with verifiable live source synthesis, instant academic citation graphs, and multi-turn analytical reasoning.",
    whyItMatters: [
      "Traditional search engines have become cluttered with SEO link farms and sponsored placements. Perplexity synthesizes real-time web indexes with frontier language models, grounding every claim in clickable primary sources.",
      "Its Pro Search mode breaks complex technical or academic queries into multi-step research plans, reading primary documentation and papers before returning a structured answer.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Writing & Chat",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "macOS", "iOS", "Android"],
    curatorScore: 9.6,
    rankLabel: "Rank 01",
    isVerified: true,
    isTrending: true,
    tags: ["AI Search", "Freemium", "4.9 ★ (1.2k)"],
    footerNote: "Ranked #1 Search Tool",
    iconBg: "bg-cyan-950",
    iconText: "P",
    iconTextColor: "text-cyan-300",
    previewImage: "/images/studio-desk.webp",
    previewCaption: "Pro Search: Deep Research v3 • Lat: 180ms • Multi-engine synthesis",
    lastChecked: "Today 09:15 UTC",
    evaluatedBy: "Elena Rostova (Lead Curator)",
    indexedId: "WBR-AI-0101",
    version: "Deep Research v3",
    location: "San Francisco, CA",
    uptime: "99.95% Uptime",
    specs: [
      { label: "Citation Accuracy", value: "98.4%" },
      { label: "Active Models", value: "6 LLMs" },
      { label: "Offline Support", value: "No" },
    ],
    features: [
      {
        title: "Inline Source Citations",
        description: "Every sentence links directly to verified web domains, PDFs, or academic papers.",
        icon: "shield",
      },
      {
        title: "Multi-Model Switching",
        description: "Switch seamlessly between Claude 3.5 Sonnet, GPT-4o, and Sonar models per query.",
        icon: "cpu",
      },
      {
        title: "Focus Modes",
        description: "Scope searches strictly to Academic papers, Wolfram Alpha, or developer docs.",
        icon: "layers",
      },
      {
        title: "Thread Collections",
        description: "Organize ongoing research into shareable knowledge spaces.",
        icon: "zap",
      },
    ],
    strengths: [
      { title: "Zero Ad Clutter", detail: "Clean reading experience focused purely on cited synthesis." },
      { title: "Fast Fact-Checking", detail: "Verify claims across multiple sources in seconds." },
    ],
    limitations: [
      { title: "Cloud Dependent", detail: "Requires active internet connection and server processing." },
      { title: "Pro Quota Limits", detail: "Deep Research runs are metered on the free tier." },
    ],
    pricingTiers: [
      { name: "Standard", price: "$0", description: "Unlimited quick searches and 5 Pro Searches every 4 hours." },
      { name: "Pro", price: "$20", period: "/mo", popular: true, description: "300+ Pro searches daily, model selection, and file analysis." },
    ],
    alternatives: ["phind", "kagi-search", "claude"],
    collections: ["free-ai-everyday-research"],
    indexMetadata: {
      firstIndexed: "January 2023",
      primaryTech: "Next.js, Python, Custom RAG",
      hostingInfra: "AWS / Cloudflare",
      categoryPath: "/tools/ai/search",
    },
  },
  {
    slug: "v0",
    name: "v0 by Vercel",
    domain: "v0.dev",
    url: "https://v0.dev",
    tagline:
      "Generative user interface system powered by AI, React, Tailwind CSS, and shadcn/ui. Turn natural language prompts into production copyable code.",
    description:
      "Generates production-grade React components using Tailwind CSS and Radix UI primitives from natural language prompts, instantly exportable via CLI.",
    whyItMatters: [
      "v0 bridges the gap between design ideation and production frontend code by outputting clean, accessible Tailwind + shadcn/ui components instead of unmaintainable HTML.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Coding & Agents",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.4,
    isVerified: true,
    isTrending: true,
    tags: ["Development", "Freemium", "Next.js Native"],
    footerNote: "Weekly Top 3",
    iconBg: "bg-[#1D1D1F]",
    iconText: "▲0",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0209",
    specs: [
      { label: "Stack Output", value: "React / Tailwind" },
      { label: "Primitives", value: "Shadcn / Radix" },
      { label: "CLI Sync", value: "npx v0 add" },
    ],
    features: [
      { title: "Instant Live Preview", description: "Interactive sandbox renders components as they stream.", icon: "zap" },
      { title: "Clean Tailwind Code", description: "Zero proprietary runtime dependencies in exported files.", icon: "command" },
      { title: "Iterative Refinement", description: "Select specific DOM elements to tweak spacing or copy.", icon: "layers" },
      { title: "One-Click Deploy", description: "Push prototypes directly to Vercel edge previews.", icon: "git" },
    ],
    strengths: [
      { title: "Production-Ready UI", detail: "Uses standard Radix accessibility primitives." },
    ],
    limitations: [
      { title: "React Ecosystem Focus", detail: "Optimized primarily for Next.js and Tailwind CSS." },
    ],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Monthly starter credits for UI generation." },
      { name: "Premium", price: "$20", period: "/mo", popular: true, description: "Higher message limits and priority generation." },
    ],
    alternatives: ["bolt", "cursor", "shadcn-blocks"],
    collections: ["essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "October 2023",
      primaryTech: "Next.js, Vercel AI SDK",
      hostingInfra: "Vercel Edge",
      categoryPath: "/tools/ai/generative-ui",
    },
  },
  {
    slug: "mobbin",
    name: "Mobbin",
    domain: "mobbin.com",
    url: "https://mobbin.com",
    tagline:
      "The world's largest mobile and web design pattern archive. Browse 300,000+ searchable screens across real iOS and web apps.",
    description:
      "Curated UI/UX reference library indexing real-world production flows, onboarding sequences, and micro-interactions from top software products.",
    whyItMatters: [
      "Instead of fictional Dribbble concepts, Mobbin documents actual shipped interfaces, letting product designers study proven UX patterns in seconds.",
    ],
    categorySlug: "design-typography",
    categoryName: "Design & Creative",
    subcategory: "UI & Prototyping",
    pricingModel: "Freemium",
    pricingBadge: "Free / Pro",
    platforms: ["Web", "Figma Plugin"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: true,
    tags: ["Design Archive", "Free / Pro", "Figma Plugin"],
    footerNote: "Essential Reference",
    iconBg: "bg-amber-950",
    iconText: "M",
    iconTextColor: "text-amber-200",
    previewImage: "/images/ipad-design.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Aria Vance",
    indexedId: "WBR-DS-0041",
    specs: [
      { label: "Indexed Screens", value: "300,000+" },
      { label: "Platforms", value: "iOS • Web • Android" },
      { label: "Export", value: "Figma Copy" },
    ],
    features: [
      { title: "Flow-Level Navigation", description: "Step through full onboarding and checkout flows.", icon: "layers" },
      { title: "UI Element Search", description: "Filter by modals, paywalls, empty states, or date pickers.", icon: "command" },
      { title: "Figma Sync", description: "Copy high-res frames directly into Figma canvases.", icon: "zap" },
      { title: "Version History", description: "Compare how flagship apps evolved over time.", icon: "cycle" },
    ],
    strengths: [{ title: "Real Shipped UI", detail: "100% production apps, zero synthetic templates." }],
    limitations: [{ title: "Pro Paywall", detail: "Full flow browsing requires a Pro subscription." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Browse latest apps with limited search filters." },
      { name: "Pro", price: "$10", period: "/mo", popular: true, description: "Unlimited flows, Figma copy, and collections." },
    ],
    alternatives: ["excalidraw", "v0"],
    collections: [],
    indexMetadata: {
      firstIndexed: "May 2021",
      primaryTech: "React, Next.js",
      hostingInfra: "AWS",
      categoryPath: "/tools/design/archives",
    },
  },
  {
    slug: "raycast",
    name: "Raycast",
    domain: "raycast.com",
    url: "https://raycast.com",
    tagline:
      "An extensible launcher that lets you control your tools, automate routine scripts, and execute commands in milliseconds.",
    description:
      "Blazingly fast native command bar for macOS (and Windows beta) replacing Spotlight with instant extensions for Linear, GitHub, clipboard history, and window management.",
    whyItMatters: [
      "Raycast turns the keyboard into a universal control plane for your entire computer and cloud stack, saving hundreds of context switches every day.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Launchers & Command Bars",
    pricingModel: "Freemium",
    pricingBadge: "100% Free Core",
    platforms: ["macOS", "Windows"],
    curatorScore: 9.9,
    isVerified: true,
    isTrending: true,
    zeroTrackers: true,
    tags: ["Utility", "100% Free Core", "Mac / Windows"],
    footerNote: "5,000+ Extensions",
    iconBg: "bg-[#E63946]",
    iconText: "R",
    iconTextColor: "text-white",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "Today 06:10 UTC",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-PR-0012",
    specs: [
      { label: "Cold Launch", value: "< 12ms" },
      { label: "Extensions", value: "5,000+" },
      { label: "Runtime", value: "Native Swift" },
    ],
    features: [
      { title: "Clipboard History", description: "Searchable encrypted local clipboard vault.", icon: "command" },
      { title: "Window Management", description: "Snap and tile windows with custom hotkeys.", icon: "layers" },
      { title: "React Extension API", description: "Build custom team scripts in TypeScript.", icon: "git" },
      { title: "Quicklinks & Snippets", description: "Expand markdown templates anywhere.", icon: "zap" },
    ],
    strengths: [{ title: "Native Speed", detail: "Zero Electron lag; feels built into the OS." }],
    limitations: [{ title: "Pro AI Add-on", detail: "Cloud sync and built-in AI require Pro tier." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "All core launcher, clipboard, and extension features." },
      { name: "Pro", price: "$8", period: "/mo", popular: true, description: "Cloud sync, custom themes, and Raycast AI." },
    ],
    alternatives: ["linear", "ghostty"],
    collections: ["sovereign-developer-toolkit", "essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "November 2020",
      primaryTech: "Swift, TypeScript",
      hostingInfra: "Native + AWS",
      categoryPath: "/tools/productivity/launchers",
    },
  },
  {
    slug: "cleanshot-x",
    name: "CleanShot X",
    domain: "cleanshot.com",
    url: "https://cleanshot.com",
    tagline:
      "The definitive screen capture, scrolling recorder, and quick annotation utility crafted for pristine visuals and quick cloud sharing.",
    description:
      "All-in-one macOS screenshot, scrolling capture, OCR, and screen recording studio with built-in background padding and instant annotation.",
    whyItMatters: [
      "CleanShot X eliminates desktop clutter from screenshots, automatically hides desktop icons during capture, and produces studio-grade product visuals in two clicks.",
    ],
    categorySlug: "media-video-production",
    categoryName: "Media & Streaming",
    subcategory: "Screen Capture",
    pricingModel: "One-time Buy",
    pricingBadge: "One-time / Cloud",
    platforms: ["macOS"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: true,
    tags: ["Media Capture", "One-time / Cloud", "macOS Standard"],
    footerNote: "Gold Standard",
    iconBg: "bg-[#0071E3]",
    iconText: "CS",
    iconTextColor: "text-white",
    previewImage: "/images/ipad-design.webp",
    lastChecked: "4 days ago",
    evaluatedBy: "Aria Vance",
    indexedId: "WBR-MD-0088",
    specs: [
      { label: "Capture Modes", value: "7 Modes" },
      { label: "OCR Engine", value: "On-Device" },
      { label: "License", value: "Perpetual" },
    ],
    features: [
      { title: "Scrolling Capture", description: "Capture full-page docs and long threads seamlessly.", icon: "layers" },
      { title: "Pin to Screen", description: "Float reference screenshots above all windows.", icon: "zap" },
      { title: "Quick Annotate", description: "Pixelate sensitive data, add arrows, and crop.", icon: "command" },
      { title: "Built-in OCR", description: "Copy text directly from any image or video frame.", icon: "shield" },
    ],
    strengths: [{ title: "Perpetual License", detail: "Pay once and keep the app forever without forced SaaS." }],
    limitations: [{ title: "macOS Exclusive", detail: "No Windows or Linux build available." }],
    pricingTiers: [
      { name: "App + 1yr Updates", price: "$29", popular: true, description: "One-time purchase for 1 Mac with all local tools." },
      { name: "Cloud Pro", price: "$8", period: "/mo", description: "Unlimited cloud hosting and team sharing." },
    ],
    alternatives: ["raycast"],
    collections: [],
    indexMetadata: {
      firstIndexed: "March 2021",
      primaryTech: "Swift, Metal",
      hostingInfra: "Native macOS",
      categoryPath: "/tools/media/capture",
    },
  },
  {
    slug: "cursor",
    name: "Cursor Editor",
    domain: "cursor.com",
    url: "https://cursor.com",
    tagline:
      "The AI-first code editor fork of VS Code with repository-wide awareness and multi-file Composer edits.",
    description:
      "The definitive AI-augmented code editor. Its multi-file Composer engine edits vast application architectures with context awareness unmatched by simple chat plugins.",
    whyItMatters: [
      "Cursor embeds codebase indexing, predictive tab completion, and multi-file diff application directly into a familiar VS Code shell.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Coding & Agents",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["macOS", "Windows", "Linux"],
    curatorScore: 9.7,
    rankLabel: "Rank 02",
    isVerified: true,
    isTrending: false,
    recentlyAdded: "Added 2 hours ago",
    tags: ["Developer", "Forked VS Code", "SOC-2"],
    footerNote: "Developer Choice 2025",
    iconBg: "bg-zinc-900",
    iconText: "C",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    previewCaption: "Composer Context: Full Monorepo • Sync: Sub-50ms",
    lastChecked: "Today 11:00 UTC",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0102",
    specs: [
      { label: "Context Window", value: "200k+" },
      { label: "Agentic Edits", value: "Multi-file" },
      { label: "Privacy Mode", value: "SOC-2" },
    ],
    features: [
      { title: "Multi-file Composer", description: "Coordinate refactors across dozens of files simultaneously.", icon: "layers" },
      { title: "Tab Autocomplete", description: "Predicts your next cursor jump and multi-line edits.", icon: "zap" },
      { title: "Privacy Mode", description: "Zero code retention guarantee for sensitive repositories.", icon: "shield" },
      { title: "VS Code Compatible", description: "Import all existing extensions and keybindings in one click.", icon: "command" },
    ],
    strengths: [{ title: "Repo-Wide Indexing", detail: "Understands types and call sites across large codebases." }],
    limitations: [{ title: "Resource Usage", detail: "Inherits Electron memory footprint on large workspaces." }],
    pricingTiers: [
      { name: "Hobby", price: "$0", description: "2000 completions and 50 slow premium requests." },
      { name: "Pro", price: "$20", period: "/mo", popular: true, description: "Unlimited completions and 500 fast premium requests." },
    ],
    alternatives: ["zed", "bolt", "v0"],
    collections: ["essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "August 2023",
      primaryTech: "TypeScript, Electron, Rust",
      hostingInfra: "AWS",
      categoryPath: "/tools/ai/coding",
    },
  },
  {
    slug: "claude",
    name: "Claude 3.5 Sonnet",
    domain: "claude.ai",
    url: "https://claude.ai",
    tagline:
      "Industry benchmark leader in nuanced prose, multi-layered code synthesis, and architectural system diagrams with interactive Artifacts.",
    description:
      "Anthropic's flagship reasoning assistant featuring live interactive Artifacts, deep 200k context comprehension, and natural editorial writing.",
    whyItMatters: [
      "Claude excels at following complex architectural constraints without sycophantic filler, making it a staple for engineers and writers.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Writing & Chat",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "macOS", "iOS"],
    curatorScore: 9.8,
    isVerified: true,
    isTrending: false,
    tags: ["200k Context", "v3.5", "Artifacts"],
    footerNote: "200k Context",
    iconBg: "bg-orange-100",
    iconText: "C",
    iconTextColor: "text-orange-900",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "Today 08:30 UTC",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-AI-0103",
    specs: [
      { label: "Context", value: "200k Tokens" },
      { label: "Artifacts", value: "Live Preview" },
      { label: "Version", value: "v3.5" },
    ],
    features: [
      { title: "Interactive Artifacts", description: "Render React, SVG, and Mermaid diagrams side-by-side.", icon: "layers" },
      { title: "Projects Knowledge", description: "Pin repository docs and style guides to dedicated workspaces.", icon: "command" },
      { title: "200k Context", description: "Analyze entire codebases or lengthy technical PDFs.", icon: "cpu" },
      { title: "Constitutional Safety", description: "Designed for helpfulness without preachy refusals.", icon: "shield" },
    ],
    strengths: [{ title: "Superior Code & Prose", detail: "Produces idiomatic code and clear technical writing." }],
    limitations: [{ title: "Message Caps", detail: "Long context threads consume Pro quota faster." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Daily metered access to Claude 3.5 Sonnet." },
      { name: "Pro", price: "$20", period: "/mo", popular: true, description: "5x usage limits and Projects workspaces." },
    ],
    alternatives: ["perplexity", "ollama", "lm-studio"],
    collections: ["free-ai-everyday-research"],
    indexMetadata: {
      firstIndexed: "July 2023",
      primaryTech: "React, Anthropic API",
      hostingInfra: "AWS / GCP",
      categoryPath: "/tools/ai/llm",
    },
  },
  {
    slug: "ollama",
    name: "Ollama",
    domain: "ollama.com",
    url: "https://ollama.com",
    tagline:
      "Run Llama 3, Mistral, and DeepSeek directly on local silicon with a single terminal command. Zero cloud transmission.",
    description:
      "The standard local LLM runtime for macOS, Linux, and Windows. Pull, quantize, and serve open-weight models offline with an OpenAI-compatible local API.",
    whyItMatters: [
      "Ollama makes running private, air-gapped AI models as simple as `docker run`, eliminating API costs and third-party data exposure.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "Local & Offline LLMs",
    pricingModel: "Open Source",
    pricingBadge: "Free • Open Source",
    platforms: ["macOS", "Linux", "Windows"],
    curatorScore: 9.8,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["100% Offline", "MIT License", "Local LLM"],
    footerNote: "100% Offline",
    iconBg: "bg-zinc-900",
    iconText: "OL",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "Yesterday",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0104",
    specs: [
      { label: "Execution", value: "100% Offline" },
      { label: "License", value: "MIT License" },
      { label: "Acceleration", value: "Metal / CUDA" },
    ],
    features: [
      { title: "One-Line Model Pull", description: "Run `ollama run llama3` to download and chat instantly.", icon: "command" },
      { title: "Local REST API", description: "Drop-in OpenAI-compatible endpoint on localhost:11434.", icon: "zap" },
      { title: "Hardware Acceleration", description: "Native Apple Silicon Metal and NVIDIA CUDA support.", icon: "cpu" },
      { title: "Zero Telemetry", description: "Operates completely air-gapped with zero outbound packets.", icon: "shield" },
    ],
    strengths: [{ title: "Total Data Sovereignty", detail: "Your prompts never leave your physical machine." }],
    limitations: [{ title: "RAM Bound", detail: "Larger 70B+ models require 48GB+ unified memory or VRAM." }],
    pricingTiers: [{ name: "MIT Open Source", price: "$0", description: "Forever free for personal and commercial local use." }],
    alternatives: ["lm-studio", "whisper-cpp", "claude"],
    collections: ["local-ai-tools", "free-ai-everyday-research"],
    indexMetadata: {
      firstIndexed: "September 2023",
      primaryTech: "Go, llama.cpp, C++",
      hostingInfra: "Local Machine",
      categoryPath: "/tools/ai/local",
    },
  },
  {
    slug: "bolt",
    name: "Bolt.new by StackBlitz",
    domain: "bolt.new",
    url: "https://bolt.new",
    tagline:
      "Prompt, build, run, and deploy fullstack web applications right inside the browser leveraging WebContainers.",
    description:
      "Browser-native full-stack AI development sandbox running Node.js, npm, and Vite directly in WebContainers with zero cloud VM spinup.",
    whyItMatters: [
      "Unlike text-only code generators, Bolt boots a real Node.js environment inside your browser tab, installing packages and fixing runtime errors autonomously.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Coding & Agents",
    pricingModel: "Freemium",
    pricingBadge: "Free Tier",
    platforms: ["Web"],
    curatorScore: 9.3,
    isVerified: true,
    isTrending: false,
    recentlyAdded: "Yesterday",
    tags: ["WebContainers", "Fullstack", "Instant Preview"],
    footerNote: "Instant Live Preview",
    iconBg: "bg-sky-50",
    iconText: "⚡",
    iconTextColor: "text-[#0071E3]",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "Yesterday",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0105",
    specs: [
      { label: "Runtime", value: "WebContainers" },
      { label: "Scope", value: "Fullstack" },
      { label: "Preview", value: "Instant" },
    ],
    features: [
      { title: "In-Browser Node.js", description: "Runs npm install and dev servers locally in WASM.", icon: "cpu" },
      { title: "Live Error Recovery", description: "Reads console errors and patches bugs automatically.", icon: "zap" },
      { title: "One-Click Deploy", description: "Ship prototypes straight to Netlify or download ZIP.", icon: "git" },
      { title: "Package Ecosystem", description: "Install any npm library on the fly.", icon: "layers" },
    ],
    strengths: [{ title: "Zero Local Setup", detail: "Go from idea to running fullstack app in 30 seconds." }],
    limitations: [{ title: "Token Burn", detail: "Large multi-file iterations consume daily token quotas quickly." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Daily token allowance for prototyping." },
      { name: "Pro", price: "$20", period: "/mo", popular: true, description: "10M monthly tokens and higher limits." },
    ],
    alternatives: ["v0", "cursor"],
    collections: [],
    indexMetadata: {
      firstIndexed: "October 2024",
      primaryTech: "WebContainers, Remix, TypeScript",
      hostingInfra: "Cloudflare / StackBlitz",
      categoryPath: "/tools/ai/sandboxes",
    },
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    domain: "midjourney.com",
    url: "https://www.midjourney.com",
    tagline:
      "Unmatched artistic cohesion, coherent text rendering, and cinematic lighting simulation for concept design and 3D assets.",
    description:
      "Independent research lab producing the highest aesthetic coherence in generative imagery, now featuring a dedicated web studio.",
    whyItMatters: [
      "Midjourney's v6.1 model sets the benchmark for editorial lighting, texture fidelity, and style consistency across creative workflows.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Image & Design",
    pricingModel: "Commercial",
    pricingBadge: "Commercial",
    platforms: ["Web", "Discord"],
    curatorScore: 9.5,
    isVerified: true,
    isTrending: false,
    tags: ["Web & Discord UI", "v6.1", "Generative Art"],
    footerNote: "Web & Discord UI",
    iconBg: "bg-indigo-950",
    iconText: "MJ",
    iconTextColor: "text-white",
    previewImage: "/images/ipad-design.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Aria Vance",
    indexedId: "WBR-AI-0106",
    specs: [
      { label: "Model", value: "v6.1" },
      { label: "Interface", value: "Web & Discord" },
      { label: "Style Ref", value: "--sref" },
    ],
    features: [
      { title: "Web Creation Studio", description: "Full browser canvas with inpainting and pan/zoom.", icon: "layers" },
      { title: "Style Reference (--sref)", description: "Lock visual aesthetic across series of generations.", icon: "zap" },
      { title: "Personalization", description: "Tunes outputs to your visual taste profile.", icon: "cpu" },
      { title: "High-Res Upscaling", description: "2x subtle and creative upscalers.", icon: "command" },
    ],
    strengths: [{ title: "Aesthetic Cohesion", detail: "Consistently cinematic composition and lighting." }],
    limitations: [{ title: "No Free Tier", detail: "Requires a paid subscription to generate images." }],
    pricingTiers: [
      { name: "Basic", price: "$10", period: "/mo", description: "3.3 hours of Fast GPU time per month." },
      { name: "Standard", price: "$30", period: "/mo", popular: true, description: "15 hours Fast GPU + Unlimited Relax mode." },
    ],
    alternatives: ["v0"],
    collections: [],
    indexMetadata: {
      firstIndexed: "July 2022",
      primaryTech: "Custom Diffusion, Web UI",
      hostingInfra: "GCP",
      categoryPath: "/tools/ai/image",
    },
  },
  {
    slug: "whisper-cpp",
    name: "Whisper.cpp",
    domain: "github.com/ggerganov/whisper.cpp",
    url: "https://github.com/ggerganov/whisper.cpp",
    tagline:
      "High-performance inference of OpenAI's Whisper speech recognition model with zero dependencies in C/C++.",
    description:
      "Ultra-fast local speech-to-text engine running natively on Apple Silicon Metal shaders, CPU, and CUDA with zero cloud uploads.",
    whyItMatters: [
      "Enables instant, private transcription of meetings, podcasts, and voice memos completely offline.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Audio & Music",
    pricingModel: "Open Source",
    pricingBadge: "Free MIT",
    platforms: ["macOS", "Linux", "Windows", "WASM"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["3x Realtime", "Metal / CUDA", "MIT"],
    footerNote: "3x Realtime",
    iconBg: "bg-sky-50",
    iconText: "W",
    iconTextColor: "text-[#0071E3]",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "Yesterday",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0107",
    specs: [
      { label: "Speed", value: "3x Realtime" },
      { label: "Backend", value: "Metal / CUDA" },
      { label: "Dependencies", value: "Zero" },
    ],
    features: [
      { title: "Zero Dependencies", description: "Single C/C++ codebase compiling cleanly anywhere.", icon: "cpu" },
      { title: "Apple Silicon Metal", description: "Hardware-accelerated CoreML and Metal execution.", icon: "zap" },
      { title: "99+ Languages", description: "Accurate multilingual transcription and translation.", icon: "layers" },
      { title: "WASM Ready", description: "Can run directly inside browser tabs.", icon: "shield" },
    ],
    strengths: [{ title: "Blazing Efficiency", detail: "Minimal RAM usage with quantized GGML models." }],
    limitations: [{ title: "CLI First", detail: "Requires terminal comfort or a GUI wrapper like MacWhisper." }],
    pricingTiers: [{ name: "MIT License", price: "$0", description: "Open source and free forever." }],
    alternatives: ["ollama", "elevenlabs", "lm-studio"],
    collections: ["local-ai-tools"],
    indexMetadata: {
      firstIndexed: "November 2022",
      primaryTech: "C/C++, GGML",
      hostingInfra: "GitHub / Local",
      categoryPath: "/tools/ai/audio",
    },
  },
  {
    slug: "phind",
    name: "Phind",
    domain: "phind.com",
    url: "https://www.phind.com",
    tagline:
      "Intelligent answer engine optimized specifically for software engineers. Summarizes complex documentation with step-by-step code.",
    description:
      "Developer-focused AI search engine combining live technical documentation retrieval with fast, code-first synthesis.",
    whyItMatters: [
      "Phind avoids generic prose and immediately surfaces working API signatures, stack trace fixes, and official doc links.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Writing & Chat",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "VS Code"],
    curatorScore: 9.2,
    isVerified: true,
    isTrending: false,
    tags: ["Code Interpreter", "Phind-70B", "Dev Search"],
    footerNote: "Code Interpreter",
    iconBg: "bg-slate-100",
    iconText: "Ph",
    iconTextColor: "text-slate-900",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "5 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0108",
    specs: [
      { label: "Model", value: "Phind-70B" },
      { label: "Focus", value: "Engineering" },
      { label: "VS Code", value: "Supported" },
    ],
    features: [
      { title: "Doc-Grounded Answers", description: "Prioritizes official GitHub repos and API references.", icon: "command" },
      { title: "Diagram Generation", description: "Renders architecture flowcharts inline.", icon: "layers" },
      { title: "Multi-Step Reasoning", description: "Verifies edge cases before outputting snippets.", icon: "cpu" },
      { title: "No Sign-Up Search", description: "Run instant queries without creating an account.", icon: "zap" },
    ],
    strengths: [{ title: "Code-First Formatting", detail: "Concise answers tailored for engineers." }],
    limitations: [{ title: "Narrower Scope", detail: "Less suited for non-technical general research than Perplexity." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Unlimited instant searches with Phind-Instant." },
      { name: "Pro", price: "$20", period: "/mo", popular: true, description: "Phind-70B and Claude/GPT-4o access." },
    ],
    alternatives: ["perplexity", "kagi-search"],
    collections: [],
    indexMetadata: {
      firstIndexed: "March 2023",
      primaryTech: "Next.js, Custom LLM",
      hostingInfra: "AWS",
      categoryPath: "/tools/ai/search",
    },
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    domain: "elevenlabs.io",
    url: "https://elevenlabs.io",
    tagline:
      "Hyper-realistic voice synthesis across 29 languages with human-level cadence, dynamic emotional pacing, and zero-shot voice cloning.",
    description:
      "Leading neural audio synthesis platform for lifelike text-to-speech, dubbing, and sound effects generation.",
    whyItMatters: [
      "Delivers natural breathing, intonation, and multi-lingual voice preservation that sounds indistinguishable from studio voiceover.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "AI Audio & Music",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "API"],
    curatorScore: 9.4,
    isVerified: true,
    isTrending: false,
    tags: ["29 Languages", "Turbo v2.5", "Voice"],
    footerNote: "29 Languages",
    iconBg: "bg-zinc-100",
    iconText: "II",
    iconTextColor: "text-zinc-900",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-AI-0109",
    specs: [
      { label: "Languages", value: "29" },
      { label: "Latency", value: "Turbo v2.5" },
      { label: "API", value: "WebSocket" },
    ],
    features: [
      { title: "Turbo v2.5 Latency", description: "Sub-300ms streaming speech for real-time voice agents.", icon: "zap" },
      { title: "Voice Cloning", description: "Create custom voices from 60 seconds of clean audio.", icon: "cpu" },
      { title: "AI Dubbing", description: "Translate videos while preserving speaker timbre.", icon: "layers" },
      { title: "Sound Effects", description: "Generate custom foley from text descriptions.", icon: "command" },
    ],
    strengths: [{ title: "Unmatched Realism", detail: "Natural pacing and emotional inflection." }],
    limitations: [{ title: "Character Metering", detail: "Long-form narration scales up in cost." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "10,000 characters/month for evaluation." },
      { name: "Starter", price: "$5", period: "/mo", popular: true, description: "30,000 characters + instant voice cloning." },
    ],
    alternatives: ["whisper-cpp"],
    collections: [],
    indexMetadata: {
      firstIndexed: "February 2023",
      primaryTech: "PyTorch, React, WebSockets",
      hostingInfra: "GCP",
      categoryPath: "/tools/ai/audio",
    },
  },
  {
    slug: "lm-studio",
    name: "LM Studio",
    domain: "lmstudio.ai",
    url: "https://lmstudio.ai",
    tagline:
      "Discover, download, and experiment with local LLMs via an elegant native desktop app with an embedded OpenAI-compatible server.",
    description:
      "Polished desktop GUI for running GGUF and MLX local language models offline with built-in document RAG and hardware telemetry.",
    whyItMatters: [
      "Brings local AI to non-terminal users with an Apple-grade desktop interface and instant model compatibility checks.",
    ],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: "Local & Offline LLMs",
    pricingModel: "Free",
    pricingBadge: "Free",
    platforms: ["macOS", "Windows", "Linux"],
    curatorScore: 9.5,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Local API Server", "GUI Client", "MLX"],
    footerNote: "Local API Server",
    iconBg: "bg-indigo-50",
    iconText: "LM",
    iconTextColor: "text-indigo-700",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-AI-0110",
    specs: [
      { label: "Execution", value: "100% Local" },
      { label: "Engines", value: "MLX & llama.cpp" },
      { label: "API", value: "OpenAI-Compat" },
    ],
    features: [
      { title: "Hardware Fit Check", description: "Shows whether a model fits in your RAM/VRAM before downloading.", icon: "cpu" },
      { title: "Local Document Chat", description: "Attach PDFs offline for private RAG.", icon: "shield" },
      { title: "Headless Server Mode", description: "Expose local models to Cursor or Continue.", icon: "command" },
      { title: "MLX Native", description: "Optimized Apple Silicon execution.", icon: "zap" },
    ],
    strengths: [{ title: "Zero-Terminal UX", detail: "Approachable local AI for everyone." }],
    limitations: [{ title: "Closed-Source GUI", detail: "Core inference is open, desktop shell is proprietary." }],
    pricingTiers: [{ name: "Personal & Work", price: "$0", description: "Free for individual and organizational local use." }],
    alternatives: ["ollama", "whisper-cpp"],
    collections: ["local-ai-tools"],
    indexMetadata: {
      firstIndexed: "October 2023",
      primaryTech: "Electron, MLX, llama.cpp",
      hostingInfra: "Local Machine",
      categoryPath: "/tools/ai/local",
    },
  },
  {
    slug: "stirling-pdf",
    name: "Stirling-PDF",
    domain: "stirlingpdf.com",
    url: "https://stirlingpdf.com",
    tagline:
      "Best for lossless document slimming without telemetry. Executes ghostscript-grade vector optimization directly in client-side WASM or local Docker.",
    description:
      "Audited open-source PDF swiss army knife offering 50+ operations—compression, merging, redaction, OCR, and signing—with zero byte leakage.",
    whyItMatters: [
      "Most online PDF tools upload your sensitive contracts and tax forms to remote servers. Stirling-PDF runs locally via Docker or client-side WebAssembly so documents never leave your control.",
    ],
    categorySlug: "documents-knowledge",
    categoryName: "Documents & PDF",
    subcategory: "PDF Compression & Editing",
    pricingModel: "Open Source",
    pricingBadge: "Free & Open-Source",
    platforms: ["Web", "Self-Hosted Docker", "WASM"],
    curatorScore: 9.9,
    rankLabel: "TOP MATCH • VERIFIED 100%",
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["No File Size Cap", "Zero Server Log", "Retains PDF/A Standard", "WebAssembly / Docker"],
    footerNote: "Stars: 44.8k GitHub",
    iconBg: "bg-blue-50",
    iconText: "PDF",
    iconTextColor: "text-[#0071E3]",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "Feb 2025",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-DC-0011",
    specs: [
      { label: "Avg Compression", value: "-78.4%" },
      { label: "Original Sample", value: "42.8 MB" },
      { label: "Optimized", value: "9.2 MB (DPI 300)" },
    ],
    benchmarks: {
      title: "LAB BENCHMARK: QUALITY VS WEIGHT",
      subtitle: "-78.4% Average File Size",
      bars: [
        { label: "Source PDF with High-DPI Scans (Original)", valueLabel: "42.8 MB", percent: 100 },
        { label: "Optimized via Clean Vector Resampling (Webora Tested)", valueLabel: "9.2 MB (DPI 300 retained)", percent: 22, highlight: true },
      ],
    },
    features: [
      { title: "50+ PDF Operations", description: "Compress, split, merge, redact, OCR, and sign in one workbench.", icon: "layers" },
      { title: "Zero Telemetry", description: "Audited local execution with zero outbound document requests.", icon: "shield" },
      { title: "Vector Integrity", description: "Retains selectable text, outlines, and bookmarks.", icon: "command" },
      { title: "Docker & WASM", description: "Deploy on your own server or run directly in browser.", icon: "cpu" },
    ],
    strengths: [
      { title: "Audited Local Execution", detail: "Sensitive legal and financial PDFs never touch third-party servers." },
      { title: "No File Size Limits", detail: "Process gigabyte-scale scans without paywall caps." },
    ],
    limitations: [
      { title: "Self-Hosting Setup", detail: "Full batch pipeline requires Docker for heavy server-grade OCR." },
    ],
    pricingTiers: [
      { name: "Open Source (MIT/GPL)", price: "$0", popular: true, description: "100% free self-hosted Docker and WASM client." },
    ],
    alternatives: ["pdfgear", "tinywow", "ilovepdf"],
    collections: ["client-side-pdf-workbenches"],
    indexMetadata: {
      firstIndexed: "June 2023",
      primaryTech: "Java, Spring Boot, PDFBox, Ghostscript",
      hostingInfra: "Self-Hosted / WASM",
      categoryPath: "/tools/documents/pdf",
    },
  },
  {
    slug: "tinywow",
    name: "TinyWow PDF Suite",
    domain: "tinywow.com/tools/pdf",
    url: "https://tinywow.com/tools/pdf",
    tagline:
      "Zero-registration web workbench featuring dual compression modes and automatic 15-minute edge server deletion.",
    description:
      "100% free browser utility suite for quick PDF compression, conversion, and image/video edits without account creation.",
    whyItMatters: [
      "Ideal when you need a fast one-off conversion on a borrowed machine with no installation.",
    ],
    categorySlug: "documents-knowledge",
    categoryName: "Documents & PDF",
    subcategory: "PDF Compression & Editing",
    pricingModel: "Free",
    pricingBadge: "100% Free Utility",
    platforms: ["Web"],
    curatorScore: 8.9,
    isVerified: true,
    isTrending: false,
    tags: ["Cloud ephemeral", "Batch files up to 500MB", "No email required"],
    footerNote: "AVG COMPRESSION: -64%",
    iconBg: "bg-rose-50",
    iconText: "⚡",
    iconTextColor: "text-rose-600",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "1 week ago",
    evaluatedBy: "Kevin Lin",
    indexedId: "WBR-DC-0012",
    specs: [
      { label: "Avg Compression", value: "-64%" },
      { label: "Auto-Delete", value: "15 mins" },
      { label: "Signup", value: "None" },
    ],
    features: [
      { title: "No Email Required", description: "Download processed files immediately without signup walls.", icon: "zap" },
      { title: "15-Min Auto Purge", description: "Files are automatically deleted from edge servers.", icon: "shield" },
    ],
    strengths: [{ title: "Instant Accessibility", detail: "Works in any browser with zero setup." }],
    limitations: [{ title: "Cloud Upload", detail: "Files are uploaded temporarily to edge servers." }],
    pricingTiers: [{ name: "Free", price: "$0", description: "Ad-supported free access to all tools." }],
    alternatives: ["stirling-pdf", "pdfgear", "ilovepdf"],
    collections: ["client-side-pdf-workbenches"],
    indexMetadata: {
      firstIndexed: "April 2022",
      primaryTech: "React, Cloud Workers",
      hostingInfra: "AWS",
      categoryPath: "/tools/documents/pdf",
    },
  },
  {
    slug: "pdfgear",
    name: "PDFgear",
    domain: "pdfgear.com",
    url: "https://www.pdfgear.com",
    tagline:
      "A completely free native desktop application (macOS & Windows) with an optional web counterpart. Compresses 2GB+ scans offline.",
    description:
      "Full-featured native PDF editor, compressor, and converter that runs locally on macOS, Windows, and iOS with zero watermarks.",
    whyItMatters: [
      "Replaces expensive Adobe Acrobat licenses for everyday PDF editing and heavy local file compression.",
    ],
    categorySlug: "documents-knowledge",
    categoryName: "Documents & PDF",
    subcategory: "PDF Compression & Editing",
    pricingModel: "Free",
    pricingBadge: "Free Desktop App + Web",
    platforms: ["macOS", "Windows", "iOS", "Web"],
    curatorScore: 9.4,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    tags: ["Offline Native Engine", "No watermark guarantee", "Apple Silicon Native"],
    footerNote: "AVG COMPRESSION: -72%",
    iconBg: "bg-sky-50",
    iconText: "PG",
    iconTextColor: "text-[#0071E3]",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-DC-0013",
    specs: [
      { label: "Avg Compression", value: "-72%" },
      { label: "File Limit", value: "2GB+ Offline" },
      { label: "Watermark", value: "None" },
    ],
    features: [
      { title: "Offline Native Engine", description: "Compresses multi-gigabyte scans directly on your CPU.", icon: "cpu" },
      { title: "Zero Watermarks", description: "Clean output on every export.", icon: "shield" },
    ],
    strengths: [{ title: "Completely Free", detail: "No subscription wall for native desktop editing." }],
    limitations: [{ title: "Closed Source", detail: "Desktop binaries are proprietary freeware." }],
    pricingTiers: [{ name: "Free", price: "$0", description: "Full desktop and mobile suite." }],
    alternatives: ["stirling-pdf", "ilovepdf"],
    collections: ["client-side-pdf-workbenches"],
    indexMetadata: {
      firstIndexed: "January 2023",
      primaryTech: "Swift, C++, .NET",
      hostingInfra: "Local / Web",
      categoryPath: "/tools/documents/pdf",
    },
  },
  {
    slug: "ilovepdf",
    name: "iLovePDF",
    domain: "ilovepdf.com/compress_pdf",
    url: "https://www.ilovepdf.com",
    tagline:
      "Industry standard for fast cloud compression. Offers 3 compression tiers: Extreme, Recommended, and Low.",
    description:
      "Reliable, fast web platform to merge, split, compress, convert, and sign PDF files with ISO 27001 certified cloud processing.",
    whyItMatters: [
      "Consistent, battle-tested PDF processing for everyday office tasks with predictable compression presets.",
    ],
    categorySlug: "documents-knowledge",
    categoryName: "Documents & PDF",
    subcategory: "PDF Compression & Editing",
    pricingModel: "Freemium",
    pricingBadge: "Freemium Cloud",
    platforms: ["Web", "macOS", "Windows", "iOS"],
    curatorScore: 9.0,
    isVerified: true,
    isTrending: false,
    tags: ["Cloud Processing", "OCR on Premium", "ISO 27001 Certified"],
    footerNote: "AVG COMPRESSION: -68%",
    iconBg: "bg-red-50",
    iconText: "♥",
    iconTextColor: "text-red-600",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "Today",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-DC-0014",
    specs: [
      { label: "Avg Compression", value: "-68%" },
      { label: "Purge Window", value: "2 Hours" },
      { label: "Compliance", value: "ISO 27001" },
    ],
    features: [
      { title: "3 Compression Tiers", description: "Choose between Extreme, Recommended, and Low.", icon: "layers" },
      { title: "ISO 27001 Certified", description: "Encrypted transit and 2-hour auto-deletion.", icon: "shield" },
    ],
    strengths: [{ title: "High Reliability", detail: "Handles malformed PDFs gracefully." }],
    limitations: [{ title: "Batch Limits on Free", detail: "Free tier limits simultaneous files per task." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Core PDF tools with per-task file limits." },
      { name: "Premium", price: "$7", period: "/mo", popular: true, description: "Unlimited batch processing, OCR, and desktop app." },
    ],
    alternatives: ["stirling-pdf", "pdfgear", "tinywow"],
    collections: [],
    indexMetadata: {
      firstIndexed: "January 2020",
      primaryTech: "PHP, C++, React",
      hostingInfra: "AWS Europe",
      categoryPath: "/tools/documents/pdf",
    },
  },
  {
    slug: "ghostty",
    name: "Ghostty",
    domain: "ghostty.org",
    url: "https://ghostty.org",
    tagline:
      "Fast, feature-rich, GPU-accelerated terminal emulator built in Zig with native platform UI.",
    description:
      "Next-generation native terminal emulator written in Zig by Mitchell Hashimoto, combining Metal/OpenGL rendering with true native macOS tabs and splits.",
    whyItMatters: [
      "Delivers sub-frame input latency and native OS integration without sacrificing modern terminal protocol support.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "Terminals & CLI",
    pricingModel: "Open Source",
    pricingBadge: "MIT Open Source",
    platforms: ["macOS", "Linux"],
    curatorScore: 9.9,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["GPU Terminal", "Zig", "MIT License"],
    footerNote: "Native GPU Terminal",
    iconBg: "bg-zinc-900",
    iconText: "G_",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "14 mins ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-DV-0301",
    specs: [
      { label: "Language", value: "Zig + Swift" },
      { label: "Renderer", value: "Metal / OpenGL" },
      { label: "Telemetry", value: "Zero" },
    ],
    features: [
      { title: "Native Platform UI", description: "Real macOS SwiftUI tabs, splits, and quick terminal.", icon: "layers" },
      { title: "GPU Accelerated", description: "120fps scrolling even under heavy log floods.", icon: "zap" },
    ],
    strengths: [{ title: "Zero Config Defaults", detail: "Sensible typography and keybindings out of the box." }],
    limitations: [{ title: "No Windows Yet", detail: "Currently targets macOS and Linux." }],
    pricingTiers: [{ name: "MIT License", price: "$0", description: "100% open source." }],
    alternatives: ["raycast", "zed"],
    collections: ["sovereign-developer-toolkit"],
    indexMetadata: {
      firstIndexed: "December 2024",
      primaryTech: "Zig, Swift, GTK4",
      hostingInfra: "Native",
      categoryPath: "/tools/dev/terminals",
    },
  },
  {
    slug: "zed",
    name: "Zed",
    domain: "zed.dev",
    url: "https://zed.dev",
    tagline:
      "High-performance, multiplayer code editor written from scratch in Rust with GPU-accelerated rendering.",
    description:
      "Ultra-responsive native code editor built by the creators of Atom and Tree-sitter, rendering at 120fps.",
    whyItMatters: [
      "Proves code editors don't need to be sluggish Electron apps—opening massive files and navigating projects feels instantaneous.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "Code Editors & IDEs",
    pricingModel: "Open Source",
    pricingBadge: "GPL / Apache",
    platforms: ["macOS", "Linux"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: false,
    zeroTrackers: true,
    tags: ["Code Editor", "Rust", "120 FPS"],
    footerNote: "GPU Rendered",
    iconBg: "bg-blue-950",
    iconText: "Z",
    iconTextColor: "text-blue-300",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-DV-0302",
    specs: [
      { label: "Frame Rate", value: "120 FPS" },
      { label: "Language", value: "Rust" },
      { label: "Parser", value: "Tree-sitter" },
    ],
    features: [
      { title: "GPU UI (GPUI)", description: "Custom Rust GPU framework for zero-jank scrolling.", icon: "zap" },
      { title: "Built-in Multiplayer", description: "Low-latency screen and buffer sharing.", icon: "git" },
    ],
    strengths: [{ title: "Instant Startup", detail: "Opens repositories in milliseconds." }],
    limitations: [{ title: "Smaller Extension Catalog", detail: "Growing ecosystem compared to VS Code." }],
    pricingTiers: [{ name: "Open Source", price: "$0", description: "Free local editor; optional hosted AI credits." }],
    alternatives: ["cursor", "ghostty"],
    collections: ["sovereign-developer-toolkit"],
    indexMetadata: {
      firstIndexed: "March 2023",
      primaryTech: "Rust, GPUI",
      hostingInfra: "Native",
      categoryPath: "/tools/dev/editors",
    },
  },
  {
    slug: "supabase",
    name: "Supabase",
    domain: "supabase.com",
    url: "https://supabase.com",
    tagline:
      "Open-source Firebase alternative with full Postgres backing, real-time webhooks, auth, and edge functions.",
    description:
      "The open-source Postgres developer platform providing database, authentication, instant APIs, storage, and vector embeddings.",
    whyItMatters: [
      "Gives developers managed Postgres without proprietary NoSQL lock-in.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "Databases & Auth",
    pricingModel: "Freemium",
    pricingBadge: "Open Source / Cloud",
    platforms: ["Web", "Self-Hosted Docker"],
    curatorScore: 9.6,
    isVerified: true,
    isTrending: false,
    tags: ["Postgres Platform", "Auth", "Open Source"],
    footerNote: "Postgres Backing",
    iconBg: "bg-emerald-950",
    iconText: "S",
    iconTextColor: "text-emerald-400",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-DV-0303",
    specs: [
      { label: "Database", value: "PostgreSQL" },
      { label: "License", value: "Apache 2.0" },
      { label: "Auth", value: "Built-in RLS" },
    ],
    features: [
      { title: "Row-Level Security", description: "Fine-grained Postgres auth policies.", icon: "shield" },
      { title: "pgvector Ready", description: "Store and query AI embeddings natively.", icon: "cpu" },
    ],
    strengths: [{ title: "Standard Postgres", detail: "Zero proprietary query language lock-in." }],
    limitations: [{ title: "Free Tier Pauses", detail: "Inactive free projects pause after 7 days." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "2 active projects with 500MB Postgres." },
      { name: "Pro", price: "$25", period: "/mo", popular: true, description: "8GB database, daily backups, no pausing." },
    ],
    alternatives: ["bruno"],
    collections: ["sovereign-developer-toolkit", "essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "January 2021",
      primaryTech: "PostgreSQL, Elixir, TypeScript",
      hostingInfra: "AWS",
      categoryPath: "/tools/dev/databases",
    },
  },
  {
    slug: "typst",
    name: "Typst",
    domain: "typst.app",
    url: "https://typst.app",
    tagline:
      "Modern, memory-safe markup-based typesetting system built in Rust. As powerful as LaTeX, engineered for instant compilation.",
    description:
      "Declarative typesetting engine replacing 40 years of LaTeX friction with clean syntax, sub-50ms live previews, and reproducible PDF output.",
    whyItMatters: [
      "Compiles academic papers, resumes, and technical books in milliseconds instead of seconds.",
    ],
    categorySlug: "documents-knowledge",
    categoryName: "Documents & PDF",
    subcategory: "Typesetting & LaTeX",
    pricingModel: "Open Source",
    pricingBadge: "Apache 2.0",
    platforms: ["Web", "macOS", "Linux", "Windows"],
    curatorScore: 9.8,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    tags: ["Modern LaTeX", "Rust", "Instant Compile"],
    footerNote: "Sub-50ms Compile",
    iconBg: "bg-teal-900",
    iconText: "Tp",
    iconTextColor: "text-teal-100",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "Today",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-DC-0015",
    specs: [
      { label: "Compile Speed", value: "< 20ms" },
      { label: "Engine", value: "Rust" },
      { label: "License", value: "Apache 2.0" },
    ],
    features: [
      { title: "Clean Markup", description: "Readable scripting without LaTeX backslash noise.", icon: "command" },
      { title: "Instant Preview", description: "Live-updates PDF output on every keystroke.", icon: "zap" },
    ],
    strengths: [{ title: "Ergonomic Syntax", detail: "Learnable in 15 minutes." }],
    limitations: [{ title: "Journal Templates", detail: "Some legacy academic journals still mandate .tex files." }],
    pricingTiers: [{ name: "CLI & Web Free", price: "$0", description: "Open-source compiler and free web collaboration." }],
    alternatives: ["obsidian"],
    collections: ["sovereign-developer-toolkit", "client-side-pdf-workbenches"],
    indexMetadata: {
      firstIndexed: "April 2023",
      primaryTech: "Rust, WebAssembly",
      hostingInfra: "Local / EU Cloud",
      categoryPath: "/tools/documents/typesetting",
    },
  },
  {
    slug: "excalidraw",
    name: "Excalidraw",
    domain: "excalidraw.com",
    url: "https://excalidraw.com",
    tagline:
      "Virtual whiteboard for sketching hand-drawn like diagrams with client-side end-to-end encryption.",
    description:
      "Zero-friction open-source diagramming canvas that stores drawings locally in your browser and supports E2E encrypted live collaboration.",
    whyItMatters: [
      "Perfect for system architecture sketches without fighting rigid flowchart connectors.",
    ],
    categorySlug: "design-typography",
    categoryName: "Design & Creative",
    subcategory: "Vector & Whiteboards",
    pricingModel: "Open Source",
    pricingBadge: "MIT / Free Core",
    platforms: ["Web", "PWA"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Sketch Canvas", "E2E Encrypted", "MIT"],
    footerNote: "Zero Signup",
    iconBg: "bg-violet-50",
    iconText: "Ex",
    iconTextColor: "text-violet-700",
    previewImage: "/images/ipad-design.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Aria Vance",
    indexedId: "WBR-DS-0042",
    specs: [
      { label: "Encryption", value: "E2E Client" },
      { label: "Storage", value: "Local IndexedDB" },
      { label: "License", value: "MIT" },
    ],
    features: [
      { title: "Instant Canvas", description: "Open the URL and start drawing immediately.", icon: "zap" },
      { title: "E2E Collaboration", description: "Share live rooms where servers cannot read canvas data.", icon: "shield" },
    ],
    strengths: [{ title: "Warm Hand-Drawn Feel", detail: "Encourages rapid architectural iteration." }],
    limitations: [{ title: "Multi-Page Docs", detail: "Excalidraw+ is needed for cloud workspace folders." }],
    pricingTiers: [{ name: "Free Open Source", price: "$0", description: "Unlimited local canvases and E2E live sessions." }],
    alternatives: ["mobbin"],
    collections: ["sovereign-developer-toolkit"],
    indexMetadata: {
      firstIndexed: "January 2020",
      primaryTech: "React, HTML5 Canvas",
      hostingInfra: "Cloudflare / Vercel",
      categoryPath: "/tools/design/whiteboards",
    },
  },
  {
    slug: "bruno",
    name: "Bruno",
    domain: "usebruno.com",
    url: "https://www.usebruno.com",
    tagline:
      "Fast, git-integrated API exploration tool storing collections as plain text files directly in your repository.",
    description:
      "Offline-only, Git-native alternative to Postman that stores API requests as readable `.bru` plain-text files with zero cloud sync mandates.",
    whyItMatters: [
      "Ends Postman's forced cloud accounts by keeping API collections version-controlled right beside your source code.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "API Clients",
    pricingModel: "Open Source",
    pricingBadge: "MIT Open Source",
    platforms: ["macOS", "Windows", "Linux"],
    curatorScore: 9.6,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Local API Client", "Git-Native", "Offline"],
    footerNote: "Zero Cloud Lock-in",
    iconBg: "bg-amber-50",
    iconText: "Br",
    iconTextColor: "text-amber-700",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "4 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-DV-0304",
    specs: [
      { label: "Format", value: "Plain-text .bru" },
      { label: "Cloud Sync", value: "None (Git)" },
      { label: "License", value: "MIT" },
    ],
    features: [
      { title: "Git-Friendly Collections", description: "Review API changes in standard pull requests.", icon: "git" },
      { title: "Offline Execution", description: "Zero mandatory login or telemetry servers.", icon: "shield" },
    ],
    strengths: [{ title: "True Data Ownership", detail: "Collections live in your repo forever." }],
    limitations: [{ title: "Golden Edition", detail: "Visual diffing and OpenAPI designer are paid add-ons." }],
    pricingTiers: [{ name: "Open Source", price: "$0", description: "Core API client and CLI runner." }],
    alternatives: ["supabase"],
    collections: ["sovereign-developer-toolkit"],
    indexMetadata: {
      firstIndexed: "October 2023",
      primaryTech: "Electron, React, Node.js",
      hostingInfra: "Local Machine",
      categoryPath: "/tools/dev/api",
    },
  },
  {
    slug: "obsidian",
    name: "Obsidian",
    domain: "obsidian.md",
    url: "https://obsidian.md",
    tagline:
      "A private and flexible writing app that adapts to the way you think, backed by local plain-text Markdown files.",
    description:
      "Local-first hypertext knowledge base storing every note as standard Markdown files on your own drive with bi-directional linking and graph views.",
    whyItMatters: [
      "Zero vendor lock-in: your cognitive archive remains 100% readable in plain text 50 years from now.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Notes & Knowledge",
    pricingModel: "Freemium",
    pricingBadge: "Free Local Core",
    platforms: ["macOS", "Windows", "Linux", "iOS", "Android"],
    curatorScore: 9.8,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Local Markdown", "Zero Tracking", "Plugins"],
    footerNote: "Local File Vault",
    iconBg: "bg-purple-950",
    iconText: "Ob",
    iconTextColor: "text-purple-200",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "Today",
    evaluatedBy: "Kevin Lin",
    indexedId: "WBR-PR-0015",
    specs: [
      { label: "Storage", value: "Local Vault (.md)" },
      { label: "Sync", value: "Git / E2EE" },
      { label: "Telemetry", value: "Zero Tracking" },
    ],
    features: [
      { title: "Plain-Text Permanence", description: "Standard Markdown files you own forever.", icon: "shield" },
      { title: "1,800+ Community Plugins", description: "Extend into Kanban, spaced repetition, or Dataview.", icon: "layers" },
    ],
    strengths: [{ title: "Total Ownership", detail: "Works 100% offline with zero account required." }],
    limitations: [{ title: "Sync Paid", detail: "Official E2EE Obsidian Sync is a paid add-on (though iCloud/Git are free)." }],
    pricingTiers: [
      { name: "Personal", price: "$0", popular: true, description: "100% free for personal use." },
      { name: "Sync", price: "$4", period: "/mo", description: "End-to-end encrypted cross-device sync." },
    ],
    alternatives: ["ia-writer", "heptabase", "readwise-reader"],
    collections: ["distraction-free-knowledge"],
    indexMetadata: {
      firstIndexed: "June 2020",
      primaryTech: "TypeScript, Electron, CodeMirror",
      hostingInfra: "Local Machine",
      categoryPath: "/tools/productivity/notes",
    },
  },
  {
    slug: "ia-writer",
    name: "iA Writer",
    domain: "ia.net/writer",
    url: "https://ia.net/writer",
    tagline:
      "Pure typography buffer and distraction-free Markdown writing studio with Focus Mode and syntax highlighting.",
    description:
      "Iconic minimalist writing environment crafted around bespoke monospaced typography and zero UI chrome.",
    whyItMatters: [
      "Removes every formatting toolbar and sidebar distraction so you can focus purely on sentence craft.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Writing & Publishing",
    pricingModel: "One-time Buy",
    pricingBadge: "One-time Buy",
    platforms: ["macOS", "iOS", "Windows", "Android"],
    curatorScore: 9.6,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Native File System", "iCloud / Local", "Absolute Zero Telemetry"],
    footerNote: "Pure Typography",
    iconBg: "bg-[#1D1D1F]",
    iconText: "iA",
    iconTextColor: "text-white",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "3 days ago",
    evaluatedBy: "Kevin Lin",
    indexedId: "WBR-PR-0016",
    specs: [
      { label: "Storage", value: "Native Files" },
      { label: "Sync", value: "iCloud / Local" },
      { label: "Telemetry", value: "Absolute Zero" },
    ],
    features: [
      { title: "Focus Mode", description: "Dims everything except your active sentence or paragraph.", icon: "zap" },
      { title: "Style Check", description: "Highlights filler words and passive voice locally.", icon: "command" },
    ],
    strengths: [{ title: "No Subscriptions", detail: "One-time purchase per platform." }],
    limitations: [{ title: "No Graph View", detail: "Intentionally focused on linear prose, not networked notes." }],
    pricingTiers: [{ name: "macOS / Windows", price: "$49.99", description: "One-time perpetual license." }],
    alternatives: ["obsidian", "typefully"],
    collections: ["distraction-free-knowledge"],
    indexMetadata: {
      firstIndexed: "January 2020",
      primaryTech: "Swift, Native",
      hostingInfra: "Local",
      categoryPath: "/tools/productivity/writing",
    },
  },
  {
    slug: "readwise-reader",
    name: "Readwise Reader",
    domain: "readwise.io/read",
    url: "https://readwise.io/read",
    tagline:
      "Unified read-it-later app for PDFs, newsletters, RSS feeds, and EPUBs with offline-first SQLite sync.",
    description:
      "A calm, keyboard-driven reading inbox that replaces scattered browser tabs with highlight syncing to Obsidian and Notion.",
    whyItMatters: [
      "Decouples thoughtful reading from algorithmic social feeds and syncs every highlight automatically.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Reading & Focus",
    pricingModel: "Commercial",
    pricingBadge: "Subscription",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 9.5,
    isVerified: true,
    isTrending: false,
    tags: ["Encrypted SQLite Sync", "RSS & PDF", "Offline First"],
    footerNote: "Feed & Article Synthesis",
    iconBg: "bg-amber-400",
    iconText: "Rr",
    iconTextColor: "text-amber-950",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Kevin Lin",
    indexedId: "WBR-PR-0017",
    specs: [
      { label: "Sync", value: "Offline SQLite" },
      { label: "Formats", value: "Web, PDF, EPUB" },
      { label: "Telemetry", value: "Minimal" },
    ],
    features: [
      { title: "RSS + Newsletter Inbox", description: "Read newsletters without cluttering your email.", icon: "layers" },
      { title: "Obsidian Sync", description: "Export highlights directly to local Markdown.", icon: "git" },
    ],
    strengths: [{ title: "Keyboard Speed", detail: "Triage dozens of articles in minutes." }],
    limitations: [{ title: "Paid After Trial", detail: "30-day free trial, then monthly subscription." }],
    pricingTiers: [{ name: "Full", price: "$9.99", period: "/mo", description: "Includes Readwise Classic + Reader." }],
    alternatives: ["obsidian", "heptabase"],
    collections: ["distraction-free-knowledge"],
    indexMetadata: {
      firstIndexed: "December 2022",
      primaryTech: "React, SQLite WASM",
      hostingInfra: "AWS",
      categoryPath: "/tools/productivity/reading",
    },
  },
  {
    slug: "heptabase",
    name: "Heptabase",
    domain: "heptabase.com",
    url: "https://heptabase.com",
    tagline:
      "Visual spatial note-taking tool for learning complex topics using infinite whiteboards and linked cards.",
    description:
      "Local-first visual knowledge workbench combining spatial card whiteboards with Markdown notes and PDF annotation.",
    whyItMatters: [
      "Helps researchers synthesize dense papers spatially rather than trapping ideas inside nested folders.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Notes & Knowledge",
    pricingModel: "Commercial",
    pricingBadge: "Subscription",
    platforms: ["Web", "macOS", "Windows", "iOS"],
    curatorScore: 9.4,
    isVerified: true,
    isTrending: false,
    isClientSide: true,
    zeroTrackers: true,
    tags: ["Spatial Whiteboard", "Local-First", "Markdown"],
    footerNote: "Spatial Canvas",
    iconBg: "bg-sky-600",
    iconText: "Hb",
    iconTextColor: "text-white",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "4 days ago",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-PR-0018",
    specs: [
      { label: "Storage", value: "Local JSON + MD" },
      { label: "Sync", value: "Peer Replicated" },
      { label: "Telemetry", value: "Zero Ad-Track" },
    ],
    features: [
      { title: "Infinite Whiteboards", description: "Organize cards spatially into visual mind maps.", icon: "layers" },
      { title: "PDF Side-by-Side", description: "Drag highlights directly onto study canvases.", icon: "command" },
    ],
    strengths: [{ title: "Deep Synthesis", detail: "Unmatched for literature reviews and architecture planning." }],
    limitations: [{ title: "No Free Tier", detail: "7-day trial, then paid subscription." }],
    pricingTiers: [{ name: "Pro", price: "$8.99", period: "/mo", description: "Unlimited whiteboards, cards, and PDF storage." }],
    alternatives: ["obsidian", "excalidraw"],
    collections: ["distraction-free-knowledge"],
    indexMetadata: {
      firstIndexed: "March 2022",
      primaryTech: "TypeScript, Electron, Local-First",
      hostingInfra: "AWS",
      categoryPath: "/tools/productivity/notes",
    },
  },
  {
    slug: "kagi-search",
    name: "Kagi Search",
    domain: "kagi.com",
    url: "https://kagi.com",
    tagline:
      "User-centric, privacy-first search engine supported strictly by user subscriptions with customized lenses and zero ads.",
    description:
      "Ad-free, tracking-free web search engine allowing you to downrank SEO spam domains and boost independent blogs.",
    whyItMatters: [
      "Proves that when users pay for search instead of advertisers, search results return to high-signal signal.",
    ],
    categorySlug: "privacy-encryption",
    categoryName: "Privacy & Security",
    subcategory: "Private Search & VPN",
    pricingModel: "Freemium",
    pricingBadge: "Paid / Ad-Free",
    platforms: ["Web", "Safari / Chrome"],
    curatorScore: 9.8,
    isVerified: true,
    isTrending: false,
    zeroTrackers: true,
    tags: ["Search & Discovery", "Ad-Free", "Zero Tracking"],
    footerNote: "Zero Tracking",
    iconBg: "bg-amber-100",
    iconText: "K",
    iconTextColor: "text-amber-900",
    previewImage: "/images/studio-desk.webp",
    lastChecked: "Today",
    evaluatedBy: "Elena Rostova",
    indexedId: "WBR-PV-0001",
    specs: [
      { label: "Ads", value: "0%" },
      { label: "Telemetry", value: "Zero" },
      { label: "Lenses", value: "Custom" },
    ],
    features: [
      { title: "Domain Blocking", description: "Block SEO content farms permanently from results.", icon: "shield" },
      { title: "Small Web Index", description: "Dedicated lens surfacing independent personal blogs.", icon: "zap" },
    ],
    strengths: [{ title: "Pure Signal", detail: "Zero sponsored links above your answers." }],
    limitations: [{ title: "100 Free Searches", detail: "Requires $5–$10/mo after initial trial." }],
    pricingTiers: [
      { name: "Starter", price: "$5", period: "/mo", description: "300 searches/month, zero ads." },
      { name: "Professional", price: "$10", period: "/mo", popular: true, description: "Unlimited searches + AI FastGPT." },
    ],
    alternatives: ["perplexity", "phind"],
    collections: [],
    indexMetadata: {
      firstIndexed: "June 2022",
      primaryTech: "Custom Index, Rust",
      hostingInfra: "Multi-region",
      categoryPath: "/tools/privacy/search",
    },
  },
  {
    slug: "typefully",
    name: "Typefully 2.0",
    domain: "typefully.com",
    url: "https://typefully.com",
    tagline:
      "Distraction-free social writing suite with multi-network thread publishing and clean analytics.",
    description:
      "Calm writing studio for crafting threads and posts across X, LinkedIn, Bluesky, and Mastodon.",
    whyItMatters: [
      "Lets creators write and schedule thoughtfully without getting pulled into infinite social feeds.",
    ],
    categorySlug: "productivity-focus",
    categoryName: "Productivity & Work",
    subcategory: "Writing & Publishing",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.2,
    isVerified: true,
    isTrending: false,
    recentlyAdded: "Added 5 hours ago",
    tags: ["Publishing", "Distraction-Free", "Cross-Post"],
    footerNote: "Publishing Suite",
    iconBg: "bg-indigo-600",
    iconText: "T",
    iconTextColor: "text-white",
    previewImage: "/images/reading-workspace.webp",
    lastChecked: "5 hours ago",
    evaluatedBy: "Aria Vance",
    indexedId: "WBR-PR-0022",
    specs: [
      { label: "Networks", value: "X, Bluesky, LI" },
      { label: "Editor", value: "Minimalist" },
      { label: "Collaboration", value: "Comments" },
    ],
    features: [
      { title: "Thread Splitting", description: "Write naturally and auto-split into clean posts.", icon: "command" },
      { title: "Cross-Posting", description: "Publish once across Bluesky, Mastodon, and X.", icon: "zap" },
    ],
    strengths: [{ title: "Calm Interface", detail: "Zero timeline distraction while drafting." }],
    limitations: [{ title: "Scheduling Caps", detail: "Unlimited queue requires Creator plan." }],
    pricingTiers: [
      { name: "Free", price: "$0", description: "Drafting and 1 scheduled post." },
      { name: "Creator", price: "$12.50", period: "/mo", popular: true, description: "Unlimited scheduling and analytics." },
    ],
    alternatives: ["ia-writer"],
    collections: [],
    indexMetadata: {
      firstIndexed: "February 2021",
      primaryTech: "Next.js, React",
      hostingInfra: "Vercel",
      categoryPath: "/tools/productivity/publishing",
    },
  },
  {
    slug: "shadcn-blocks",
    name: "Shadcn Blocks",
    domain: "ui.shadcn.com/blocks",
    url: "https://ui.shadcn.com/blocks",
    tagline:
      "Pre-assembled accessible marketing headers, bento grids, and app dashboards built on Radix and Tailwind.",
    description:
      "Copy-and-paste production UI blocks with full accessibility and clean Tailwind CSS architecture.",
    whyItMatters: [
      "Saves teams days of boilerplate layout work while keeping 100% ownership of component code.",
    ],
    categorySlug: "developer-tooling",
    categoryName: "Developer Tools",
    subcategory: "UI & Frontend Kits",
    pricingModel: "Open Source",
    pricingBadge: "MIT Open Source",
    platforms: ["Web"],
    curatorScore: 9.7,
    isVerified: true,
    isTrending: false,
    recentlyAdded: "2 days ago",
    tags: ["UI Library", "MIT", "Tailwind"],
    footerNote: "UI Library",
    iconBg: "bg-zinc-900",
    iconText: "S",
    iconTextColor: "text-white",
    previewImage: "/images/pro-display-dev.webp",
    lastChecked: "2 days ago",
    evaluatedBy: "Marcus Thorne",
    indexedId: "WBR-UT-0091",
    specs: [
      { label: "License", value: "MIT" },
      { label: "Primitives", value: "Radix UI" },
      { label: "Install", value: "CLI / Copy" },
    ],
    features: [
      { title: "Own Your Code", description: "Zero opaque npm UI package lock-in.", icon: "command" },
      { title: "Accessible by Default", description: "Keyboard navigation and ARIA built in.", icon: "shield" },
    ],
    strengths: [{ title: "Industry Standard", detail: "Cleanest React + Tailwind patterns on the web." }],
    limitations: [{ title: "Tailwind Required", detail: "Built specifically for Tailwind CSS." }],
    pricingTiers: [{ name: "MIT", price: "$0", description: "Completely free and open source." }],
    alternatives: ["v0"],
    collections: ["essential-modern-developers"],
    indexMetadata: {
      firstIndexed: "April 2024",
      primaryTech: "Next.js, Tailwind CSS, Radix",
      hostingInfra: "Vercel",
      categoryPath: "/tools/utilities/ui",
    },
  },
];

function enrichWebsiteItem(item: WebsiteItem): WebsiteItem {
  const override = EXISTING_DEV_TOOL_OVERRIDES[item.slug];
  const isOpenSource = item.isOpenSource ?? item.pricingModel === "Open Source";
  if (!override) {
    return item.isOpenSource === undefined ? { ...item, isOpenSource } : item;
  }
  return {
    ...item,
    isOpenSource,
    devCategories: item.devCategories ?? override.devCategories,
    devSubcategories: item.devSubcategories ?? override.devSubcategories,
    languages: item.languages ?? override.languages,
    frameworks: item.frameworks ?? override.frameworks,
    hostingMode: item.hostingMode ?? override.hostingMode,
    experienceLevel: item.experienceLevel ?? override.experienceLevel,
    docsUrl: item.docsUrl ?? override.docsUrl,
    repoUrl: item.repoUrl ?? override.repoUrl,
    packageRegistry: item.packageRegistry ?? override.packageRegistry,
    sourceUrl: item.sourceUrl ?? override.sourceUrl,
    pricingVerifiedAt: item.pricingVerifiedAt ?? override.pricingVerifiedAt,
    featuresVerifiedAt: item.featuresVerifiedAt ?? override.featuresVerifiedAt,
    useCases: override.useCases
      ? Array.from(new Set([...(item.useCases ?? []), ...override.useCases]))
      : item.useCases,
    isRecentlyUpdated: item.isRecentlyUpdated ?? override.isRecentlyUpdated,
  };
}

export const WEBSITES: WebsiteItem[] = [
  ...CORE_WEBSITES,
  ...AI_CATALOG_WEBSITES,
  ...EXPANSION_WEBSITES,
  ...QUICK_CATALOG_WEBSITES,
  ...PRO_CATALOG_WEBSITES,
  ...DEV_CATALOG_WEBSITES,
  ...DEEP_CATEGORY_WEBSITES,
].map(enrichWebsiteItem);

export const CURATED_STACKS: StackItem[] = [
  {
    slug: "free-ai-everyday-research",
    title: "Free AI Tools for Everyday Research",
    subtitle:
      "Perplexity, Consensus, Elicit, and local Ollama models with zero subscription required.",
    badge: "12 Tools",
    badgeTone: "blue",
    toolCount: 12,
    savesLabel: "Updated this week",
    updatedLabel: "Updated this week",
    image: "/images/studio-desk.webp",
    category: "AI Workbenches",
    toolSlugs: ["perplexity", "claude", "ollama", "phind"],
    tags: ["Perplexity", "Claude", "Ollama", "Phind"],
  },
  {
    slug: "essential-modern-developers",
    title: "Essential Stack for Modern Developers",
    subtitle:
      "Supabase, Raycast, Linear, and lightweight edge hosting engines.",
    badge: "18 Tools",
    badgeTone: "slate",
    toolCount: 18,
    savesLabel: "19.4k saves",
    updatedLabel: "Updated 4 days ago",
    image: "/images/pro-display-dev.webp",
    category: "Developer Stacks",
    toolSlugs: ["raycast", "linear", "supabase", "cursor"],
    tags: ["Raycast", "Linear", "Supabase", "Cursor"],
  },
  {
    slug: "client-side-pdf-workbenches",
    title: "Client-Side PDF & Document Workbenches",
    subtitle:
      "Stirling-PDF, TinyWow, PDFgear, and browser-memory redaction utilities.",
    badge: "9 Tools",
    badgeTone: "emerald",
    toolCount: 9,
    savesLabel: "Privacy vetted",
    updatedLabel: "Updated 1 week ago",
    image: "/images/reading-workspace.webp",
    category: "Privacy & Offline",
    toolSlugs: ["stirling-pdf", "tinywow", "pdfgear", "typst"],
    tags: ["Stirling-PDF", "TinyWow", "PDFgear", "Typst"],
  },
  {
    slug: "student-bookmarks",
    title: "Websites Every Student Should Bookmark",
    subtitle:
      "Typst, Obsidian, Readwise Reader, and citation synthesis workbenches.",
    badge: "15 Tools",
    badgeTone: "amber",
    toolCount: 15,
    savesLabel: "Campus favorite",
    updatedLabel: "Updated 5 days ago",
    image: "/images/ipad-design.webp",
    category: "Student & Academic",
    toolSlugs: ["typst", "obsidian", "readwise-reader", "perplexity"],
    tags: ["Typst", "Obsidian", "Readwise", "Perplexity"],
  },
  {
    slug: "local-ai-tools",
    title: "15 Best Client-Side & Local AI Tools",
    subtitle:
      "Execute large language models, transcription, and embedding synthesis directly on local silicon without sending tokens to third-party clouds.",
    badge: "100% Offline Capable",
    badgeTone: "emerald",
    toolCount: 15,
    savesLabel: "14.2k",
    updatedLabel: "Updated 2 days ago",
    image: "/images/studio-desk.webp",
    category: "AI Workbenches",
    toolSlugs: ["ollama", "whisper-cpp", "lm-studio"],
    tags: ["Ollama", "Whisper.cpp", "LM Studio"],
  },
  {
    slug: "distraction-free-knowledge",
    title: "The Distraction-Free Writing & Knowledge Stack",
    subtitle:
      "Long-term digital gardens and essay crafting engines. Built entirely around resilient, plain-text standard files and mental clarity.",
    badge: "Local Markdown",
    badgeTone: "emerald",
    toolCount: 4,
    savesLabel: "11.4k",
    updatedLabel: "Updated 3 days ago",
    image: "/images/reading-workspace.webp",
    category: "Privacy & Offline",
    toolSlugs: ["obsidian", "ia-writer", "readwise-reader", "heptabase"],
    tags: ["Obsidian", "iA Writer", "Readwise Reader", "Heptabase"],
  },
  {
    slug: "independent-learning-deep-work",
    title: "Independent Learning & Deep Work",
    subtitle:
      "Anki, Exercism, Khan Academy, and Obsidian assembled into a self-directed study system with no ads and portable progress.",
    badge: "4 Tools",
    badgeTone: "blue",
    toolCount: 4,
    savesLabel: "New this phase",
    updatedLabel: "Updated 2 days ago",
    image: "/images/ipad-design.webp",
    category: "Student & Academic",
    toolSlugs: ["anki", "exercism", "khan-academy", "obsidian"],
    tags: ["Anki", "Exercism", "Khan Academy", "Obsidian"],
  },
];

export const EDITOR_DISPATCHES = [
  {
    category: "CODE WORKBENCH",
    title: "Ray.so Code Frames",
    description: "Turn syntax snippets into publication-ready gradients.",
    badge: "Top Pick",
    slug: "shadcn-blocks",
    iconBg: "bg-[#1D1D1F]",
    iconText: "</>",
    iconColor: "text-white",
  },
  {
    category: "COLOR THEORY",
    title: "Huemint Neural Palette",
    description: "Machine learning system generating unified palettes.",
    badge: "Open Source",
    slug: "mobbin",
    iconBg: "bg-orange-50",
    iconText: "◐",
    iconColor: "text-[#9b3f00]",
  },
  {
    category: "DEEP FOCUS",
    title: "Lofi Cafe Live Relays",
    description: "Pixel-art ambient video rooms with synchronous timers.",
    badge: "Free",
    slug: "raycast",
    iconBg: "bg-slate-100",
    iconText: "⏱",
    iconColor: "text-slate-700",
  },
];

export interface AdminSubmission {
  id: string;
  name: string;
  domain: string;
  url: string;
  tagline: string;
  status: "Ready to Publish" | "Under Review" | "Community Verified" | "Auto-Flagged";
  statusTone: "emerald" | "amber" | "slate" | "red";
  checkBadge: string;
  category: string;
  tags: string[];
  submitter: string;
  submittedAgo: string;
  iconBg: string;
  iconText: string;
  httpStatus: string;
  sslStatus: string;
  ttfb: string;
  zeroTrackingScore: number;
  trackersDetected: number;
  rating: number;
  flaggedReason?: string;
  flaggedBy?: string;
  previewImage: string;
}

export const ADMIN_SUBMISSIONS: AdminSubmission[] = [
  {
    id: "SUB-9428",
    name: "Ghostty",
    domain: "ghostty.org",
    url: "https://ghostty.org",
    tagline:
      "GPU accelerated terminal emulator with native tabs, rich font rendering, and sovereign native packaging for macOS and Linux.",
    status: "Ready to Publish",
    statusTone: "emerald",
    checkBadge: "Passed All Automated Checks",
    category: "Developer Tools > Terminals & CLI",
    tags: ["Developer Tools", "Zig / C++", "MIT License"],
    submitter: "@mitchellh",
    submittedAgo: "Submitted 3 hours ago • Awaiting sign-off",
    iconBg: "bg-[#1D1D1F]",
    iconText: "G_",
    httpStatus: "200 OK",
    sslStatus: "Valid (312d)",
    ttfb: "42ms",
    zeroTrackingScore: 100,
    trackersDetected: 0,
    rating: 4.9,
    previewImage: "/images/pro-display-dev.webp",
  },
  {
    id: "SUB-9429",
    name: "Kagi Search",
    domain: "kagi.com",
    url: "https://kagi.com",
    tagline:
      "User-centric, privacy-first search engine supported strictly by user subscriptions with customized lenses and zero commercial tracking.",
    status: "Under Review",
    statusTone: "amber",
    checkBadge: "Pending Verification",
    category: "Privacy & Security > Private Search & VPN",
    tags: ["Search & Discovery", "Paid / Ad-Free"],
    submitter: "@vladimir_k",
    submittedAgo: "Submitted 6 hours ago • In queue",
    iconBg: "bg-sky-50",
    iconText: "K",
    httpStatus: "200 OK",
    sslStatus: "Valid (280d)",
    ttfb: "58ms",
    zeroTrackingScore: 100,
    trackersDetected: 0,
    rating: 4.8,
    previewImage: "/images/studio-desk.webp",
  },
  {
    id: "SUB-9430",
    name: "Excalidraw",
    domain: "excalidraw.com",
    url: "https://excalidraw.com",
    tagline:
      "Virtual collaborative whiteboard tool that lets you easily sketch diagrams that have a hand-drawn feel, with end-to-end encryption.",
    status: "Community Verified",
    statusTone: "slate",
    checkBadge: "Security Passed",
    category: "Design & Creative > Vector & Whiteboards",
    tags: ["Design & Creative", "MIT License"],
    submitter: "@dwelle",
    submittedAgo: "Submitted 1 day ago • Verified",
    iconBg: "bg-amber-50",
    iconText: "Ex",
    httpStatus: "200 OK",
    sslStatus: "Valid (194d)",
    ttfb: "35ms",
    zeroTrackingScore: 98,
    trackersDetected: 0,
    rating: 4.9,
    previewImage: "/images/ipad-design.webp",
  },
  {
    id: "SUB-9431",
    name: "KeywordNinja Ultra Ranker",
    domain: "rankfast-affiliate-domain.xyz",
    url: "https://rankfast-affiliate-domain.xyz",
    tagline:
      "Automated SEO keyword stuffing and affiliate link cloaking portal.",
    status: "Auto-Flagged",
    statusTone: "red",
    checkBadge: "Policy Violation",
    category: "Rejected / Spam",
    tags: ["Auto-Flagged", "Policy Violation"],
    submitter: "@seo_bot_99",
    submittedAgo: "Submitted 2 hours ago • Blocked",
    iconBg: "bg-red-50",
    iconText: "!",
    httpStatus: "302 Redirect (14 hops)",
    sslStatus: "Self-Signed",
    ttfb: "890ms",
    zeroTrackingScore: 12,
    trackersDetected: 19,
    rating: 1.0,
    flaggedReason:
      "Failed Human Criteria: Detected programmatic affiliate spam, zero sovereign utility, 14 redirect hops, and invasive cookie walls.",
    flaggedBy: "Logged by Automated Guardian Bot #04",
    previewImage: "/images/reading-workspace.webp",
  },
];

export function getWebsiteBySlug(slug: string): WebsiteItem | undefined {
  return WEBSITES.find((w) => w.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getWebsitesByCategory(categorySlug: string): WebsiteItem[] {
  return WEBSITES.filter(
    (w) => w.categorySlug === categorySlug || w.extraCategorySlugs?.includes(categorySlug)
  );
}

const TASK_SYNONYMS: Record<string, string[]> = {
  keywords: ["keyword", "search volume", "ahrefs", "semrush", "answerthepublic"],
  backlinks: ["backlink", "link", "ahrefs", "semrush", "moz", "bing webmaster"],
  audit: ["audit", "crawl", "screaming frog", "sitebulb", "pagespeed", "500 urls"],
  rankings: ["rank", "serp", "se ranking", "accuranker", "search console"],
  subtitles: ["subtitle", "transcription", "captions", "descript", "kapwing", "veed", "capcut"],
  background: ["background removal", "cutout", "photopea", "pixlr"],
  radiology: ["radiopaedia", "imaging", "xray", "mri", "ct"],
  clinical: ["uptodate", "merck", "medscape", "mdcalc", "cochrane", "bmj", "clinicaltrials"],
  samples: ["splice", "landr", "royalty-free"],
  distribute: ["distrokid", "tunecore", "spotify for artists", "soundcloud"],
  security: ["portswigger", "tryhackme", "hack the box", "shodan", "urlscan", "haveibeenpwned", "trivy", "snyk", "owasp"],
  rest: ["postman", "bruno", "insomnia", "hoppscotch", "swagger", "openapi"],
  api: ["postman", "bruno", "insomnia", "hoppscotch", "swagger", "k6", "mockoon"],
  ssl: ["ssl labs", "crt.sh", "security headers", "tls", "https", "certificate"],
  dns: ["dns checker", "mxtoolbox", "what's my dns", "nameserver", "spf", "dmarc"],
  uptime: ["uptimerobot", "better stack", "httpstatus.io", "monitoring", "downtime"],
  headers: ["security headers", "mozilla observatory", "csp", "hsts"],
  exceptions: ["sentry", "bugsnag", "opentelemetry", "datadog", "error"],
  sql: ["postgresql", "mysql", "dbeaver", "datagrip", "pgadmin", "db fiddle", "sqlformat"],
  database: ["postgresql", "mongodb", "supabase", "neon", "dbeaver", "redis", "dbdiagram"],
  jwt: ["jwt", "jwt.io", "auth0", "keycloak", "clerk"],
  regex: ["regex101", "regular expression"],
  curl: ["curlconverter", "postman", "bruno", "hoppscotch"],
};

const QUERY_FILLER = new Set(
  "i want need to find check my is are how do for a an the online website websites tools tool configured valid responding".split(" ")
);

export function searchWebsites(query: string): WebsiteItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return WEBSITES;
  const rawTerms = q.replace(/[^a-z0-9+.\s-]/g, " ").split(/\s+/).filter(Boolean);
  const terms = rawTerms.filter((t) => t.length > 1 && !QUERY_FILLER.has(t));
  const activeTerms = terms.length > 0 ? terms : rawTerms;

  const expandedSynonyms = activeTerms.flatMap((t) => TASK_SYNONYMS[t] ?? []);

  return WEBSITES.filter((w) => {
    const haystack = [
      w.name,
      w.domain,
      w.tagline,
      w.description,
      w.categoryName,
      w.subcategory,
      w.pricingModel,
      ...(w.devCategories ?? []),
      ...(w.languages ?? []),
      ...(w.frameworks ?? []),
      ...(w.professions ?? []),
      ...(w.useCases ?? []),
      ...w.whyItMatters,
      ...w.tags,
      ...w.platforms,
    ]
      .join(" ")
      .toLowerCase();
    if (activeTerms.every((t) => haystack.includes(t))) return true;
    if (
      expandedSynonyms.length > 0 &&
      expandedSynonyms.some((syn) => haystack.includes(syn))
    ) {
      return activeTerms.some((t) => haystack.includes(t) || Boolean(TASK_SYNONYMS[t]));
    }
    return false;
  });
}
