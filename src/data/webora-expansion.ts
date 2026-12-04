import type { WebsiteItem, WebsiteFeature, PricingTier } from "./webora-data";

/**
 * Phase 4 expansion entries.
 *
 * These are authored separately from the original seed set so the core data
 * file stays readable. Every entry carries the same editorial fields as the
 * original registry, so detail pages, comparisons, and admin previews all work
 * without special-casing.
 */

const IMAGES = [
  "/images/pro-display-dev.webp",
  "/images/studio-desk.webp",
  "/images/reading-workspace.webp",
  "/images/ipad-design.webp",
];

interface ExpansionInput {
  slug: string;
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  pricingModel: WebsiteItem["pricingModel"];
  pricingBadge: string;
  platforms: string[];
  curatorScore: number;
  tags: string[];
  iconBg: string;
  iconText: string;
  iconTextColor?: string;
  previewImage?: string;
  previewCaption?: string;
  whyItMatters?: string[];
  features: WebsiteFeature[];
  strengths: WebsiteItem["strengths"];
  limitations: WebsiteItem["limitations"];
  pricingTiers: PricingTier[];
  specs: { label: string; value: string }[];
  alternatives?: string[];
  collections?: string[];
  zeroTrackers?: boolean;
  isClientSide?: boolean;
  isTrending?: boolean;
  recentlyAdded?: string;
  version?: string;
  location?: string;
  uptime?: string;
  benchmarks?: WebsiteItem["benchmarks"];
  firstIndexed?: string;
  primaryTech?: string;
  hostingInfra?: string;
  categoryPath?: string;
  rankLabel?: string;
  footerNote?: string;
}

function makeWebsite(input: ExpansionInput, index: number): WebsiteItem {
  return {
    slug: input.slug,
    name: input.name,
    domain: input.domain,
    url: input.url,
    tagline: input.tagline,
    description: input.description,
    whyItMatters: input.whyItMatters ?? [input.description],
    categorySlug: input.categorySlug,
    categoryName: input.categoryName,
    subcategory: input.subcategory,
    pricingModel: input.pricingModel,
    pricingBadge: input.pricingBadge,
    platforms: input.platforms,
    curatorScore: input.curatorScore,
    rankLabel: input.rankLabel ?? "Curator Verified",
    isVerified: true,
    isTrending: input.isTrending ?? false,
    recentlyAdded: input.recentlyAdded,
    isClientSide: input.isClientSide,
    zeroTrackers: input.zeroTrackers ?? false,
    tags: input.tags,
    footerNote: input.footerNote ?? "Curator Verified",
    iconBg: input.iconBg,
    iconText: input.iconText,
    iconTextColor: input.iconTextColor ?? "text-white",
    previewImage: input.previewImage ?? IMAGES[index % IMAGES.length],
    previewCaption:
      input.previewCaption ?? `${input.name} — curator sandbox capture.`,
    lastChecked: "Today 07:40 UTC",
    evaluatedBy: "Elena Rostova (Lead Curator)",
    indexedId: `WBR-EX-${1000 + index}`,
    version: input.version,
    location: input.location,
    uptime: input.uptime,
    specs: input.specs,
    benchmarks: input.benchmarks,
    features: input.features,
    strengths: input.strengths,
    limitations: input.limitations,
    pricingTiers: input.pricingTiers,
    alternatives: input.alternatives ?? [],
    collections: input.collections ?? [],
    indexMetadata: {
      firstIndexed: input.firstIndexed ?? "November 2026",
      primaryTech: input.primaryTech ?? "Web",
      hostingInfra: input.hostingInfra ?? "Independent",
      categoryPath:
        input.categoryPath ?? `/tools/${input.categorySlug}/${input.slug}`,
    },
  };
}

const RAW: ExpansionInput[] = [
  // ------------------------------------------------------------------
  // Business & Ledger
  // ------------------------------------------------------------------
  {
    slug: "wave",
    name: "Wave",
    domain: "waveapps.com",
    url: "https://www.waveapps.com",
    tagline:
      "Free small-business accounting with unlimited invoicing, receipt scanning, and genuinely readable double-entry books.",
    description:
      "Wave packages the accounting fundamentals — invoices, expenses, reconciliation, and reports — into a calm interface that does not charge a monthly tax for basic bookkeeping.",
    whyItMatters: [
      "Most accounting suites gate invoices and ledger access behind a monthly subscription before a founder has earned a dollar. Wave keeps the core ledger free and monetises only payment processing and payroll add-ons, which makes it the default recommendation for solo operators.",
      "The interface avoids accountant jargon in the daily flow while still producing exportable double-entry reports that a bookkeeper can reconcile at year end.",
    ],
    categorySlug: "business-ledger",
    categoryName: "Business & Finance",
    subcategory: "Accounting & Invoicing",
    pricingModel: "Freemium",
    pricingBadge: "Free Core Ledger",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 8.9,
    tags: ["Accounting", "Invoicing", "Free Core"],
    iconBg: "bg-sky-50",
    iconText: "W",
    iconTextColor: "text-sky-700",
    features: [
      {
        title: "Unlimited Invoices",
        description:
          "Branded invoices, recurring billing, and automatic payment reminders without a document cap.",
        icon: "cycle",
      },
      {
        title: "Receipt OCR",
        description:
          "Photograph a receipt and Wave extracts merchant, total, and tax for review before it hits the ledger.",
        icon: "zap",
      },
      {
        title: "Double-Entry Reports",
        description:
          "Profit and loss, balance sheet, and general ledger exports that satisfy a real bookkeeper.",
        icon: "layers",
      },
      {
        title: "Payment Rails",
        description:
          "Card and bank payments attach directly to invoices, with fees disclosed before activation.",
        icon: "shield",
      },
    ],
    strengths: [
      {
        title: "No Bookkeeping Paywall",
        detail: "Invoices, expenses, and core reports stay free indefinitely.",
      },
      {
        title: "Readable Defaults",
        detail: "A non-accountant can reconcile a month in under fifteen minutes.",
      },
      {
        title: "Clean Exports",
        detail: "CSV and PDF exports are complete enough for an external accountant.",
      },
    ],
    limitations: [
      {
        title: "Payments Are Regional",
        detail: "Card and bank payment support varies significantly by country.",
      },
      {
        title: "No Inventory Depth",
        detail: "Light inventory tracking only; manufacturers will outgrow it quickly.",
      },
    ],
    pricingTiers: [
      {
        name: "Starter",
        price: "$0",
        popular: true,
        description:
          "Unlimited invoices, expenses, receipt scanning, and core accounting reports.",
      },
      {
        name: "Pro",
        price: "$16",
        period: "/mo",
        description:
          "Automated transaction imports, recurring billing, and priority support.",
      },
    ],
    specs: [
      { label: "Setup Time", value: "~4 minutes" },
      { label: "Currencies", value: "USD / CAD" },
      { label: "Exports", value: "CSV / PDF" },
    ],
    alternatives: ["invoice-ninja", "maybe-finance"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "React, GraphQL",
    hostingInfra: "AWS",
    categoryPath: "/tools/business/accounting",
  },
  {
    slug: "invoice-ninja",
    name: "Invoice Ninja",
    domain: "invoiceninja.com",
    url: "https://www.invoiceninja.com",
    tagline:
      "Self-hostable invoicing, quoting, and time tracking with more than forty payment gateways and full data ownership.",
    description:
      "Invoice Ninja is the rare billing product that lets a small studio run the entire client lifecycle on its own server, with an AGPL codebase and no per-client seat tax.",
    whyItMatters: [
      "Agencies that invoice internationally need gateway flexibility and a paper trail they control. Invoice Ninja ships both: recurring invoices, quotes that convert to projects, and a client portal that can live on your own domain.",
      "Because the code is open and the schema is portable, leaving the platform does not mean abandoning years of billing history.",
    ],
    categorySlug: "business-ledger",
    categoryName: "Business & Finance",
    subcategory: "Invoicing & Billing",
    pricingModel: "Open Source",
    pricingBadge: "AGPL · Self-Host",
    platforms: ["Web", "Self-Hosted Docker", "iOS", "Android"],
    curatorScore: 9.0,
    tags: ["Open Source", "Invoicing", "Self-Hosted"],
    iconBg: "bg-red-50",
    iconText: "IN",
    iconTextColor: "text-red-600",
    features: [
      {
        title: "Forty-Plus Gateways",
        description:
          "Stripe, PayPal, Mollie, and regional processors attach per invoice without custom code.",
        icon: "layers",
      },
      {
        title: "Quote-to-Project Flow",
        description:
          "Approved quotes become projects, tasks, and invoices without retyping line items.",
        icon: "cycle",
      },
      {
        title: "Client Portal",
        description:
          "Clients view history, download PDFs, and pay from a portal hosted on your domain.",
        icon: "shield",
      },
      {
        title: "Full Data Portability",
        description:
          "Self-hosting keeps the database, attachments, and audit trail under your control.",
        icon: "git",
      },
    ],
    strengths: [
      {
        title: "Real Ownership",
        detail: "Docker deployment with a documented backup and upgrade path.",
      },
      {
        title: "Deep Feature Set",
        detail: "Quotes, projects, expenses, and recurring billing in one schema.",
      },
      {
        title: "Fair Pricing",
        detail: "The hosted tier is inexpensive and the self-hosted tier is free.",
      },
    ],
    limitations: [
      {
        title: "Setup Friction",
        detail: "Self-hosting assumes comfort with Docker, cron, and SMTP.",
      },
      {
        title: "Dense Interface",
        detail: "The admin surface exposes many settings and can overwhelm new users.",
      },
    ],
    pricingTiers: [
      {
        name: "Self-Hosted",
        price: "$0",
        description: "Full application under AGPL on your own infrastructure.",
      },
      {
        name: "Pro",
        price: "$12",
        period: "/mo",
        popular: true,
        description: "Hosted instance with managed backups and email delivery.",
      },
      {
        name: "Enterprise",
        price: "$20",
        period: "/mo",
        description: "Advanced permissions, custom domains, and priority support.",
      },
    ],
    specs: [
      { label: "License", value: "AGPLv3" },
      { label: "Stack", value: "PHP / Laravel" },
      { label: "Deploy", value: "Docker" },
    ],
    alternatives: ["wave", "maybe-finance"],
    firstIndexed: "November 2026",
    primaryTech: "PHP, Laravel, MySQL",
    hostingInfra: "Self-hosted",
    categoryPath: "/tools/business/billing",
  },
  {
    slug: "maybe-finance",
    name: "Maybe Finance",
    domain: "maybe.co",
    url: "https://maybe.co",
    tagline:
      "An open-source personal finance OS that aggregates accounts, models net worth, and can be self-hosted end to end.",
    description:
      "Maybe treats personal finance as a private dashboard rather than a lead-generation funnel, with account aggregation, investment tracking, and a self-hostable codebase.",
    whyItMatters: [
      "Consumer finance apps usually trade convenience for data access. Maybe keeps the convenience — unified balances, net-worth history, budget views — while offering a self-hosted path for people who will not hand their transaction history to an ad network.",
      "The open schema also makes it a useful reference implementation for anyone building private financial tooling.",
    ],
    categorySlug: "business-ledger",
    categoryName: "Business & Finance",
    subcategory: "Personal Finance",
    pricingModel: "Freemium",
    pricingBadge: "Open Source Core",
    platforms: ["Web", "Self-Hosted Docker"],
    curatorScore: 8.6,
    tags: ["Personal Finance", "Open Source", "Net Worth"],
    iconBg: "bg-emerald-50",
    iconText: "M",
    iconTextColor: "text-emerald-700",
    features: [
      {
        title: "Unified Net Worth",
        description:
          "Bank, brokerage, and crypto balances roll into one historical chart.",
        icon: "layers",
      },
      {
        title: "Self-Hosted Mode",
        description:
          "Run the full stack locally and connect institutions through your own provider keys.",
        icon: "shield",
      },
      {
        title: "Investment Tracking",
        description:
          "Holdings, cost basis, and allocation views without a separate spreadsheet.",
        icon: "cycle",
      },
      {
        title: "Budget Guardrails",
        description:
          "Category budgets with monthly rollover and quiet overspend warnings.",
        icon: "zap",
      },
    ],
    strengths: [
      {
        title: "Privacy Path",
        detail: "Self-hosting is a first-class deployment, not an afterthought.",
      },
      {
        title: "Clean Visualisation",
        detail: "Net-worth and allocation charts are legible at a glance.",
      },
    ],
    limitations: [
      {
        title: "Aggregator Coverage",
        detail: "Institution support depends on the connected data provider.",
      },
      {
        title: "Setup Complexity",
        detail: "Self-hosting requires Docker and provider credentials.",
      },
    ],
    pricingTiers: [
      {
        name: "Open Source",
        price: "$0",
        description: "Full codebase, self-hosted, bring your own aggregator keys.",
      },
      {
        name: "Hosted",
        price: "$12",
        period: "/mo",
        popular: true,
        description: "Managed instance with automatic updates and backups.",
      },
    ],
    specs: [
      { label: "License", value: "AGPLv3" },
      { label: "Stack", value: "Rails / Hotwire" },
      { label: "Deploy", value: "Docker Compose" },
    ],
    alternatives: ["wave", "invoice-ninja"],
    firstIndexed: "November 2026",
    primaryTech: "Ruby on Rails, PostgreSQL",
    hostingInfra: "Self-hosted / managed",
    categoryPath: "/tools/business/personal-finance",
  },

  // ------------------------------------------------------------------
  // Design & Typography
  // ------------------------------------------------------------------
  {
    slug: "penpot",
    name: "Penpot",
    domain: "penpot.app",
    url: "https://penpot.app",
    tagline:
      "Open-source product design and prototyping built on open web standards, with real-time collaboration and a self-hosted option.",
    description:
      "Penpot is the strongest open alternative to closed design suites: SVG-native files, CSS-friendly inspection, and a collaboration model that does not require a proprietary desktop app.",
    whyItMatters: [
      "Design files should not become a hostage format. Penpot stores work as open standards, exposes CSS-ready values to engineers, and can run inside an organisation's own network.",
      "For teams that already ship on the web, the handoff is materially shorter because the design surface speaks the same primitives as the implementation.",
    ],
    categorySlug: "design-typography",
    categoryName: "Design & Creative",
    subcategory: "UI & Prototyping",
    pricingModel: "Open Source",
    pricingBadge: "MPL 2.0",
    platforms: ["Web", "Self-Hosted Docker"],
    curatorScore: 9.1,
    tags: ["Open Source", "Design", "Prototyping"],
    iconBg: "bg-violet-50",
    iconText: "P",
    iconTextColor: "text-violet-700",
    features: [
      {
        title: "Open File Format",
        description:
          "Designs are SVG-native and inspectable, with no proprietary binary lock-in.",
        icon: "layers",
      },
      {
        title: "Real-Time Collaboration",
        description:
          "Multiplayer editing, comments, and shared libraries without a desktop install.",
        icon: "cycle",
      },
      {
        title: "Design Tokens",
        description:
          "Tokens map directly to CSS variables and can be exported for engineering.",
        icon: "command",
      },
      {
        title: "Self-Hosted Control",
        description:
          "Docker deployment keeps sensitive product work inside your own network.",
        icon: "shield",
      },
    ],
    strengths: [
      {
        title: "Standards-Based",
        detail: "SVG and CSS concepts make developer handoff unusually clean.",
      },
      {
        title: "Credible Free Tier",
        detail: "Unlimited projects and collaborators on the hosted free plan.",
      },
      {
        title: "No Desktop Lock-In",
        detail: "The full editor runs in a browser.",
      },
    ],
    limitations: [
      {
        title: "Plugin Ecosystem",
        detail: "Far smaller than the dominant proprietary design platform.",
      },
      {
        title: "Advanced Prototyping",
        detail: "Complex motion and conditional flows remain limited.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        popular: true,
        description:
          "Unlimited projects, collaborators, and design files on the hosted instance.",
      },
      {
        name: "Professional",
        price: "$12",
        period: "/editor/mo",
        description:
          "Shared libraries, version history, and organisation-level permissions.",
      },
    ],
    specs: [
      { label: "License", value: "MPL 2.0" },
      { label: "File Format", value: "SVG-native" },
      { label: "Deploy", value: "Docker / SaaS" },
    ],
    alternatives: ["excalidraw", "mobbin"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "Clojure, ClojureScript",
    hostingInfra: "Self-hosted / managed",
    categoryPath: "/tools/design/ui",
  },
  {
    slug: "fontshare",
    name: "Fontshare",
    domain: "fontshare.com",
    url: "https://www.fontshare.com",
    tagline:
      "A free, commercially licensed typeface library with variable fonts, pairing guidance, and no account required.",
    description:
      "Fontshare publishes high-craft typefaces under a license that permits commercial use, filling the gap between overused system fonts and expensive foundry catalogs.",
    whyItMatters: [
      "Independent projects rarely budget for type licensing, yet typography is the fastest lever on perceived quality. Fontshare offers complete families — not just display weights — with a license that is readable in one screen.",
      "Variable axes and web-ready WOFF2 files mean the same family can carry an entire product without a second purchase.",
    ],
    categorySlug: "design-typography",
    categoryName: "Design & Creative",
    subcategory: "Color & Fonts",
    pricingModel: "Free",
    pricingBadge: "Free Commercial",
    platforms: ["Web"],
    curatorScore: 8.8,
    tags: ["Typography", "Free Commercial", "Variable Fonts"],
    iconBg: "bg-[#1D1D1F]",
    iconText: "Fs",
    iconTextColor: "text-white",
    features: [
      {
        title: "Commercial License",
        description:
          "Every family can be used in client and commercial work without a separate agreement.",
        icon: "shield",
      },
      {
        title: "Variable Families",
        description:
          "Weight and optical-size axes ship in the browser-ready files.",
        icon: "layers",
      },
      {
        title: "Curated Pairings",
        description:
          "Editorial pairing suggestions reduce the usual trial-and-error.",
        icon: "layers",
      },
      {
        title: "No Account Wall",
        description:
          "Download WOFF2 and OTF files directly, without a signup funnel.",
        icon: "zap",
      },
    ],
    strengths: [
      {
        title: "Genuinely Free",
        detail: "The license permits commercial embedding and client work.",
      },
      {
        title: "Complete Families",
        detail: "Text, display, and mono cuts rather than one-off display faces.",
      },
    ],
    limitations: [
      {
        title: "Smaller Catalog",
        detail: "A few dozen families, not a full foundry archive.",
      },
      {
        title: "No Variable Everywhere",
        detail: "Some older families ship static weights only.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description:
          "All typefaces, all weights, commercial use permitted under the ITF license.",
      },
    ],
    specs: [
      { label: "License", value: "ITF Free" },
      { label: "Formats", value: "WOFF2 / OTF" },
      { label: "Variable Axes", value: "Weight / Optical" },
    ],
    alternatives: ["typst"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "Static site, WOFF2",
    hostingInfra: "Cloudflare",
    categoryPath: "/tools/design/type",
  },

  // ------------------------------------------------------------------
  // Media & Video
  // ------------------------------------------------------------------
  {
    slug: "davinci-resolve",
    name: "DaVinci Resolve",
    domain: "blackmagicdesign.com",
    url: "https://www.blackmagicdesign.com/products/davinciresolve",
    tagline:
      "Professional editing, color grading, audio post, and visual effects in one desktop suite with a genuinely capable free tier.",
    description:
      "Resolve compresses what used to be four separate post-production purchases into a single application, and the free edition is not a demo — it is the same engine with a few collaboration and noise-reduction limits.",
    whyItMatters: [
      "Independent filmmakers can now finish a project end to end without renting a cloud editing seat. The node-based color page alone replaces tools that cost more than the entire suite.",
      "Because projects and media stay on local disks, it is also the safest default for confidential footage.",
    ],
    categorySlug: "media-video-production",
    categoryName: "Media & Streaming",
    subcategory: "Video & Audio Editors",
    pricingModel: "Freemium",
    pricingBadge: "Free Desktop Edition",
    platforms: ["macOS", "Windows", "Linux", "iPad"],
    curatorScore: 9.3,
    tags: ["Video Editing", "Color Grading", "Free Tier"],
    iconBg: "bg-[#1D1D1F]",
    iconText: "DR",
    iconTextColor: "text-amber-300",
    features: [
      {
        title: "Node-Based Color",
        description:
          "A color page with power windows, qualifiers, and node graphs that rivals dedicated grading suites.",
        icon: "layers",
      },
      {
        title: "Fairlight Audio",
        description:
          "Multi-track audio post with EQ, dynamics, and Fairlight console support built in.",
        icon: "zap",
      },
      {
        title: "Fusion Compositing",
        description:
          "Node-based VFX and motion graphics without leaving the project timeline.",
        icon: "cpu",
      },
      {
        title: "Proxy Workflows",
        description:
          "Generate lightweight proxies for laptop editing and relink to full-resolution media on delivery.",
        icon: "cycle",
      },
    ],
    strengths: [
      {
        title: "Free Tier Is Real",
        detail: "The free edition handles full projects up to 4K with few limits.",
      },
      {
        title: "One-Time Studio Price",
        detail: "The paid upgrade is a perpetual license, not a subscription.",
      },
      {
        title: "Local Media",
        detail: "Footage stays on your own drives by default.",
      },
    ],
    limitations: [
      {
        title: "Hardware Hungry",
        detail: "Comfortable editing needs a discrete GPU and generous RAM.",
      },
      {
        title: "Steep Surface",
        detail: "The page-based interface takes a real project to learn.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        popular: true,
        description:
          "Full editing, color, Fusion, and Fairlight with a small feature ceiling.",
      },
      {
        name: "Studio",
        price: "$295",
        period: " one-time",
        description:
          "Neural Engine, advanced noise reduction, collaboration, and 32K delivery.",
      },
    ],
    specs: [
      { label: "License", value: "Proprietary" },
      { label: "GPU", value: "Metal / CUDA / OpenCL" },
      { label: "Project DB", value: "Local / PostgreSQL" },
    ],
    alternatives: ["kdenlive", "handbrake"],
    firstIndexed: "November 2026",
    primaryTech: "C++, CUDA, Metal",
    hostingInfra: "Local desktop",
    categoryPath: "/tools/media/editing",
  },
  {
    slug: "handbrake",
    name: "HandBrake",
    domain: "handbrake.fr",
    url: "https://handbrake.fr",
    tagline:
      "The long-standing open-source video transcoder: batch queues, sane presets, hardware encoding, and zero upload.",
    description:
      "HandBrake turns almost any source into a clean, standards-compliant file without a cloud round trip. It remains the fastest way to shrink a screen recording or normalise a folder of clips.",
    whyItMatters: [
      "Transcoding is exactly the kind of task that should never require an upload. HandBrake runs entirely on local hardware, supports modern codecs, and exposes just enough control without becoming a node editor.",
      "The queue and preset system make repeatable delivery possible for small teams that cannot justify a media pipeline service.",
    ],
    categorySlug: "media-video-production",
    categoryName: "Media & Streaming",
    subcategory: "Video & Audio Editors",
    pricingModel: "Open Source",
    pricingBadge: "GPLv2",
    platforms: ["macOS", "Windows", "Linux"],
    curatorScore: 9.0,
    tags: ["Open Source", "Transcoding", "Batch"],
    iconBg: "bg-orange-50",
    iconText: "HB",
    iconTextColor: "text-orange-700",
    features: [
      {
        title: "Batch Queue",
        description:
          "Line up an entire folder, apply one preset, and walk away.",
        icon: "layers",
      },
      {
        title: "Hardware Encoding",
        description:
          "VideoToolbox, NVENC, and Quick Sync acceleration where available.",
        icon: "zap",
      },
      {
        title: "Modern Codecs",
        description:
          "H.264, H.265, AV1, and VP9 output with quality-based rate control.",
        icon: "cycle",
      },
      {
        title: "Subtitle Handling",
        description:
          "Burn in, mux, or pass through subtitle tracks without a second tool.",
        icon: "command",
      },
    ],
    strengths: [
      {
        title: "Reliable Output",
        detail: "Presets produce files that play everywhere without fiddling.",
      },
      {
        title: "Completely Local",
        detail: "No account, no upload, no telemetry.",
      },
      {
        title: "Free Forever",
        detail: "GPLv2 with builds for all three desktop platforms.",
      },
    ],
    limitations: [
      {
        title: "No Timeline",
        detail: "It transcodes files; it does not edit sequences.",
      },
      {
        title: "Preset Literacy",
        detail: "Understanding quality knobs still requires some reading.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description: "Full application under GPLv2, no paid tier.",
      },
    ],
    specs: [
      { label: "License", value: "GPLv2" },
      { label: "Codecs", value: "H.264 / H.265 / AV1" },
      { label: "Acceleration", value: "GPU + CPU" },
    ],
    alternatives: ["davinci-resolve", "kdenlive"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "C, C++",
    hostingInfra: "Local desktop",
    categoryPath: "/tools/media/transcoding",
  },
  {
    slug: "kdenlive",
    name: "Kdenlive",
    domain: "kdenlive.org",
    url: "https://kdenlive.org",
    tagline:
      "A mature open-source non-linear editor with multi-track timelines, proxy editing, and no subscription.",
    description:
      "Kdenlive covers the everyday editing work that most creators actually do — cuts, titles, transitions, and audio cleanup — on Linux, Windows, and macOS.",
    whyItMatters: [
      "Not every project needs a color suite. Kdenlive is lighter, starts faster, and runs comfortably on modest hardware while still supporting proxies and multi-track audio.",
      "It is also a dependable escape hatch for editors who want their project files and effects to remain inspectable.",
    ],
    categorySlug: "media-video-production",
    categoryName: "Media & Streaming",
    subcategory: "Video & Audio Editors",
    pricingModel: "Open Source",
    pricingBadge: "GPLv2",
    platforms: ["Windows", "macOS", "Linux"],
    curatorScore: 8.5,
    tags: ["Open Source", "Video Editing", "Cross-Platform"],
    iconBg: "bg-sky-50",
    iconText: "KD",
    iconTextColor: "text-sky-700",
    features: [
      {
        title: "Multi-Track Timeline",
        description:
          "Unlimited video and audio tracks with configurable compositing.",
        icon: "layers",
      },
      {
        title: "Proxy Editing",
        description:
          "Generate lightweight proxies for smooth editing on older machines.",
        icon: "cycle",
      },
      {
        title: "Title Templates",
        description:
          "Built-in titler with keyframable text and shape templates.",
        icon: "command",
      },
      {
        title: "MLT Framework",
        description:
          "Effects and project files remain scriptable and inspectable.",
        icon: "git",
      },
    ],
    strengths: [
      {
        title: "Low Hardware Bar",
        detail: "Edits comfortably on integrated graphics with proxies.",
      },
      {
        title: "Genuinely Free",
        detail: "No watermark, export cap, or account requirement.",
      },
    ],
    limitations: [
      {
        title: "Stability Edges",
        detail: "Complex projects can still crash on some platforms.",
      },
      {
        title: "Fewer Presets",
        detail: "The effects library is smaller than commercial suites.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description: "Full editor under GPLv2, community supported.",
      },
    ],
    specs: [
      { label: "License", value: "GPLv2" },
      { label: "Framework", value: "MLT / Qt" },
      { label: "Proxy", value: "Built-in" },
    ],
    alternatives: ["davinci-resolve", "handbrake"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "C++, Qt, MLT",
    hostingInfra: "Local desktop",
    categoryPath: "/tools/media/nle",
  },

  // ------------------------------------------------------------------
  // Privacy & Encryption
  // ------------------------------------------------------------------
  {
    slug: "bitwarden",
    name: "Bitwarden",
    domain: "bitwarden.com",
    url: "https://bitwarden.com",
    tagline:
      "Open-source password management with end-to-end encryption, passkey support, and a self-hosted server option.",
    description:
      "Bitwarden makes the secure choice the affordable one: audited clients, a free tier that covers unlimited vault items, and a server you can run yourself.",
    whyItMatters: [
      "Password managers are single points of failure, so the code and sync path matter more than the marketing page. Bitwarden publishes client source, commissions independent audits, and lets organisations keep the vault on their own infrastructure.",
      "The free tier is unusually complete, which removes the usual excuse for reusing credentials.",
    ],
    categorySlug: "privacy-encryption",
    categoryName: "Privacy & Security",
    subcategory: "Password Managers",
    pricingModel: "Open Source",
    pricingBadge: "Open Source + Free",
    platforms: [
      "Web",
      "macOS",
      "Windows",
      "Linux",
      "iOS",
      "Android",
      "Self-Hosted Docker",
    ],
    curatorScore: 9.4,
    tags: ["Passwords", "Open Source", "E2E Encryption"],
    iconBg: "bg-blue-50",
    iconText: "BW",
    iconTextColor: "text-[#0059b5]",
    features: [
      {
        title: "End-to-End Vault",
        description:
          "Vault items are encrypted on device before they reach the server.",
        icon: "shield",
      },
      {
        title: "Passkeys & TOTP",
        description:
          "Store passkeys and generate time-based codes without another app.",
        icon: "zap",
      },
      {
        title: "Self-Hosted Server",
        description:
          "Run the full sync service on your own hardware with Docker.",
        icon: "layers",
      },
      {
        title: "CLI & Browser Tools",
        description:
          "A capable command-line client and extensions for every major browser.",
        icon: "command",
      },
    ],
    strengths: [
      {
        title: "Audited Clients",
        detail: "Regular third-party security assessments are published.",
      },
      {
        title: "Generous Free Tier",
        detail: "Unlimited items and device sync at no cost.",
      },
      {
        title: "Cross-Platform",
        detail: "Consistent clients on desktop, mobile, browser, and CLI.",
      },
    ],
    limitations: [
      {
        title: "Interface Density",
        detail: "The web vault exposes more settings than casual users need.",
      },
      {
        title: "Self-Host Maintenance",
        detail: "Running the server means owning backups and upgrades.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        popular: true,
        description:
          "Unlimited vault items, device sync, passkeys, and secure sharing.",
      },
      {
        name: "Premium",
        price: "$10",
        period: "/yr",
        description:
          "Built-in TOTP, file attachments, emergency access, and vault health reports.",
      },
      {
        name: "Families",
        price: "$40",
        period: "/yr",
        description: "Six users with premium features and shared collections.",
      },
    ],
    specs: [
      { label: "License", value: "GPLv3 / SDK" },
      { label: "Encryption", value: "AES-256 + PBKDF2" },
      { label: "Deploy", value: "Cloud / Docker" },
    ],
    alternatives: ["kagi-search"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "TypeScript, C#, Rust",
    hostingInfra: "Azure / self-hosted",
    categoryPath: "/tools/privacy/credentials",
  },
  {
    slug: "proton-mail",
    name: "Proton Mail",
    domain: "proton.me",
    url: "https://proton.me/mail",
    tagline:
      "Encrypted email from a Swiss nonprofit foundation, with zero-access encryption, aliases, and a usable free tier.",
    description:
      "Proton Mail encrypts message bodies and attachments so the provider cannot read them, and pairs the inbox with calendar, drive, and VPN services under one privacy-first account.",
    whyItMatters: [
      "Email is still the recovery key for everything else. Moving the inbox to a provider that cannot scan message contents removes a large, quiet source of data exposure.",
      "Swiss jurisdiction and a foundation ownership structure reduce the pressure to monetise message data, though metadata handling still deserves scrutiny.",
    ],
    categorySlug: "privacy-encryption",
    categoryName: "Privacy & Security",
    subcategory: "Encrypted Email & Storage",
    pricingModel: "Freemium",
    pricingBadge: "Swiss E2EE",
    platforms: ["Web", "macOS", "Windows", "Linux", "iOS", "Android"],
    curatorScore: 9.2,
    tags: ["Encrypted Email", "Swiss", "Freemium"],
    iconBg: "bg-violet-50",
    iconText: "PM",
    iconTextColor: "text-violet-700",
    features: [
      {
        title: "Zero-Access Encryption",
        description:
          "Message bodies and attachments are encrypted before reaching Proton servers.",
        icon: "shield",
      },
      {
        title: "Alias Addresses",
        description:
          "Generate disposable addresses to keep the primary inbox clean.",
        icon: "layers",
      },
      {
        title: "Encrypted Calendar",
        description:
          "Events and reminders share the same encryption model as mail.",
        icon: "cycle",
      },
      {
        title: "Custom Domains",
        description:
          "Bring a personal domain on paid plans with catch-all routing.",
        icon: "command",
      },
    ],
    strengths: [
      {
        title: "Strong Defaults",
        detail: "Encryption is on by default, not an advanced toggle.",
      },
      {
        title: "Coherent Suite",
        detail: "Mail, calendar, drive, and VPN share one account.",
      },
    ],
    limitations: [
      {
        title: "Bridge Required",
        detail: "Desktop IMAP clients need the Proton Bridge application.",
      },
      {
        title: "Metadata Visibility",
        detail: "Subject lines and timestamps are encrypted, but routing metadata still exists.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description: "1 GB storage, one address, and mobile apps.",
      },
      {
        name: "Mail Plus",
        price: "$4.99",
        period: "/mo",
        popular: true,
        description:
          "15 GB storage, custom domains, aliases, and priority support.",
      },
    ],
    specs: [
      { label: "Jurisdiction", value: "Switzerland" },
      { label: "Encryption", value: "OpenPGP / E2EE" },
      { label: "Bridge", value: "macOS / Windows / Linux" },
    ],
    alternatives: ["bitwarden", "kagi-search"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "TypeScript, Go, OpenPGP",
    hostingInfra: "Proton data centres",
    categoryPath: "/tools/privacy/email",
  },
  {
    slug: "cryptomator",
    name: "Cryptomator",
    domain: "cryptomator.org",
    url: "https://cryptomator.org",
    tagline:
      "Transparent, client-side encryption for cloud folders — one vault that works with any storage provider.",
    description:
      "Cryptomator creates an encrypted vault inside an ordinary folder, then mounts it as a normal drive. Files are encrypted before sync, so Dropbox, Drive, or OneDrive only ever sees ciphertext.",
    whyItMatters: [
      "Cloud sync is convenient; trusting every provider with plaintext documents is not. Cryptomator keeps the existing sync workflow and inserts encryption at the filesystem boundary, which means no provider-specific integration is required.",
      "The vault remains portable: copy the encrypted folder anywhere and unlock it with the same passphrase.",
    ],
    categorySlug: "privacy-encryption",
    categoryName: "Privacy & Security",
    subcategory: "Encrypted Email & Storage",
    pricingModel: "Open Source",
    pricingBadge: "GPLv3 · Free Desktop",
    platforms: ["macOS", "Windows", "Linux", "iOS", "Android"],
    curatorScore: 9.1,
    tags: ["Encryption", "Cloud Storage", "Open Source"],
    iconBg: "bg-emerald-50",
    iconText: "C",
    iconTextColor: "text-emerald-700",
    features: [
      {
        title: "Transparent Vaults",
        description:
          "Unlocked vaults appear as ordinary drives in Finder or Explorer.",
        icon: "layers",
      },
      {
        title: "Provider Agnostic",
        description:
          "Works with any folder-based sync client without plugins.",
        icon: "cycle",
      },
      {
        title: "AES-256 Encryption",
        description:
          "File contents and names are encrypted with authenticated ciphers.",
        icon: "shield",
      },
      {
        title: "Mobile Access",
        description:
          "Companion apps unlock the same vaults on iOS and Android.",
        icon: "command",
      },
    ],
    strengths: [
      {
        title: "No Provider Lock-In",
        detail: "The encrypted folder can move between clouds unchanged.",
      },
      {
        title: "Simple Mental Model",
        detail: "A vault is just a folder with a passphrase.",
      },
    ],
    limitations: [
      {
        title: "Filename Leakage",
        detail: "Directory structure is partially obscured, not fully hidden.",
      },
      {
        title: "Mobile Is Paid",
        detail: "The mobile apps are a separate one-time purchase.",
      },
    ],
    pricingTiers: [
      {
        name: "Desktop",
        price: "$0",
        description: "Free and open source on macOS, Windows, and Linux.",
      },
      {
        name: "Mobile",
        price: "$14.99",
        period: " one-time",
        description: "iOS and Android apps with the same vault format.",
      },
      {
        name: "Supporter",
        price: "$25",
        period: " one-time",
        popular: true,
        description:
          "Desktop plus mobile bundle that funds ongoing maintenance.",
      },
    ],
    specs: [
      { label: "License", value: "GPLv3" },
      { label: "Cipher", value: "AES-256-GCM" },
      { label: "Vault Format", value: "Portable folder" },
    ],
    alternatives: ["bitwarden", "proton-mail"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "Java, Kotlin, Swift",
    hostingInfra: "Local client",
    categoryPath: "/tools/privacy/storage",
  },

  // ------------------------------------------------------------------
  // Education & Learning
  // ------------------------------------------------------------------
  {
    slug: "anki",
    name: "Anki",
    domain: "apps.ankiweb.net",
    url: "https://apps.ankiweb.net",
    tagline:
      "The reference spaced-repetition system: offline-first, scriptable, and backed by decades of memory research.",
    description:
      "Anki schedules reviews at expanding intervals so recall is rehearsed just before it fades. The desktop application is open source, the data is local, and the algorithm is documented.",
    whyItMatters: [
      "Most study apps optimise for streak notifications rather than retention. Anki exposes the scheduling model, supports image, audio, and LaTeX cards, and works without a connection.",
      "Because decks are portable files, years of study material remain usable even if the service disappears.",
    ],
    categorySlug: "education-learning",
    categoryName: "Education & Books",
    subcategory: "Courses & STEM",
    pricingModel: "Open Source",
    pricingBadge: "AGPL · Free Desktop",
    platforms: ["macOS", "Windows", "Linux", "iOS", "Android", "Web"],
    curatorScore: 9.3,
    tags: ["Spaced Repetition", "Open Source", "Offline"],
    iconBg: "bg-sky-50",
    iconText: "A",
    iconTextColor: "text-sky-700",
    features: [
      {
        title: "FSRS Scheduling",
        description:
          "Modern memory-model scheduling with configurable retention targets.",
        icon: "cycle",
      },
      {
        title: "Rich Card Types",
        description:
          "Images, audio, cloze deletions, and LaTeX render natively.",
        icon: "layers",
      },
      {
        title: "Shared Decks",
        description:
          "Import community decks for languages, medicine, and professional exams.",
        icon: "git",
      },
      {
        title: "Fully Offline",
        description:
          "Reviews and card edits work without a network; sync is optional.",
        icon: "shield",
      },
    ],
    strengths: [
      {
        title: "Proven Retention",
        detail: "The scheduling model is grounded in published memory research.",
      },
      {
        title: "Data Ownership",
        detail: "Decks are local files that can be backed up and versioned.",
      },
      {
        title: "Extensible",
        detail: "Add-ons and scripting cover specialised study workflows.",
      },
    ],
    limitations: [
      {
        title: "Plain Interface",
        detail: "The desktop UI prioritises function over visual polish.",
      },
      {
        title: "Learning Curve",
        detail: "Card design and scheduling settings reward patient users.",
      },
    ],
    pricingTiers: [
      {
        name: "Desktop",
        price: "$0",
        popular: true,
        description:
          "Open-source desktop app for macOS, Windows, and Linux.",
      },
      {
        name: "AnkiMobile",
        price: "$24.99",
        period: " one-time",
        description:
          "Official iOS app; proceeds fund desktop development.",
      },
    ],
    specs: [
      { label: "License", value: "AGPLv3" },
      { label: "Scheduler", value: "FSRS / SM-2" },
      { label: "Storage", value: "Local + optional sync" },
    ],
    alternatives: ["exercism", "khan-academy"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "Python, Rust, TypeScript",
    hostingInfra: "Local desktop / AnkiWeb",
    categoryPath: "/tools/education/memory",
  },
  {
    slug: "exercism",
    name: "Exercism",
    domain: "exercism.org",
    url: "https://exercism.org",
    tagline:
      "Free coding practice across 75+ language tracks, with real human mentoring instead of autograded pass/fail.",
    description:
      "Exercism pairs small, test-driven exercises with volunteer mentors who review the code and explain idioms. The CLI fetches tests locally, so practice happens in a real editor.",
    whyItMatters: [
      "Autograders can confirm output but rarely teach taste. Exercism's mentoring layer turns each exercise into a short code review, which is the part beginners usually cannot get on their own.",
      "Because the exercises run through a CLI, learners build fluency with git, tests, and local tooling at the same time.",
    ],
    categorySlug: "education-learning",
    categoryName: "Education & Books",
    subcategory: "Coding Practice",
    pricingModel: "Free",
    pricingBadge: "Free Forever",
    platforms: ["Web", "macOS", "Windows", "Linux"],
    curatorScore: 9.0,
    tags: ["Coding Practice", "Mentoring", "Free"],
    iconBg: "bg-violet-50",
    iconText: "Ex",
    iconTextColor: "text-violet-700",
    features: [
      {
        title: "75+ Language Tracks",
        description:
          "From Python and Rust to Elixir and Bash, each with a structured syllabus.",
        icon: "layers",
      },
      {
        title: "Human Mentoring",
        description:
          "Volunteer reviewers comment on idiom, naming, and design — not just correctness.",
        icon: "command",
      },
      {
        title: "Local CLI Workflow",
        description:
          "Download exercises, run tests, and submit from a real development environment.",
        icon: "git",
      },
      {
        title: "Test-Driven Exercises",
        description:
          "Every task ships with a failing test suite to guide the implementation.",
        icon: "cycle",
      },
    ],
    strengths: [
      {
        title: "Real Feedback",
        detail: "Mentored review is the differentiator most platforms lack.",
      },
      {
        title: "No Paywall",
        detail: "The full learning path is free; donations are optional.",
      },
    ],
    limitations: [
      {
        title: "Mentor Latency",
        detail: "Review turnaround depends on volunteer availability.",
      },
      {
        title: "No Video Production",
        detail: "Learners who prefer lectures will need another resource.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description:
          "All tracks, exercises, mentoring, and CLI tooling at no cost.",
      },
    ],
    specs: [
      { label: "Tracks", value: "75+" },
      { label: "Workflow", value: "CLI + tests" },
      { label: "Mentoring", value: "Volunteer" },
    ],
    alternatives: ["anki", "khan-academy"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "Ruby on Rails, React",
    hostingInfra: "Independent cloud",
    categoryPath: "/tools/education/code",
  },
  {
    slug: "khan-academy",
    name: "Khan Academy",
    domain: "khanacademy.org",
    url: "https://www.khanacademy.org",
    tagline:
      "A nonprofit learning platform with mastery-based math, science, and computing courses that remain free and ad-free.",
    description:
      "Khan Academy pairs short instructional videos with practice sets that adapt to mastery, covering everything from arithmetic to differential equations and introductory computer science.",
    whyItMatters: [
      "The platform is one of the few large-scale learning resources with no advertising, no subscription, and a published nonprofit mission. Progress tracking is available without a paywall.",
      "For self-taught learners, the mastery model provides a clearer signal than video completion: topics unlock only when the underlying skill is solid.",
    ],
    categorySlug: "education-learning",
    categoryName: "Education & Books",
    subcategory: "Courses & STEM",
    pricingModel: "Free",
    pricingBadge: "Nonprofit · Free",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 9.2,
    tags: ["STEM", "Nonprofit", "Mastery Learning"],
    iconBg: "bg-emerald-50",
    iconText: "KA",
    iconTextColor: "text-emerald-700",
    features: [
      {
        title: "Mastery Learning",
        description:
          "Practice adapts to demonstrated understanding rather than time spent.",
        icon: "cycle",
      },
      {
        title: "Full Math Sequence",
        description:
          "Arithmetic through multivariable calculus with worked examples.",
        icon: "layers",
      },
      {
        title: "Computing Courses",
        description:
          "Introductory programming, algorithms, and web basics.",
        icon: "command",
      },
      {
        title: "Teacher Dashboards",
        description:
          "Class rosters and progress views for educators, still free.",
        icon: "shield",
      },
    ],
    strengths: [
      {
        title: "No Ads",
        detail: "The learning surface is not interrupted by advertising.",
      },
      {
        title: "Depth",
        detail: "A coherent curriculum rather than disconnected videos.",
      },
    ],
    limitations: [
      {
        title: "Uneven Advanced Topics",
        detail: "Upper-level and niche subjects are thinner than core math.",
      },
      {
        title: "Account for Progress",
        detail: "Persistent mastery tracking requires a free account.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description:
          "All courses, practice, and teacher tools; supported by donations.",
      },
    ],
    specs: [
      { label: "Model", value: "Nonprofit" },
      { label: "Subjects", value: "Math / Science / CS" },
      { label: "Tracking", value: "Mastery-based" },
    ],
    alternatives: ["anki", "exercism"],
    zeroTrackers: true,
    firstIndexed: "November 2026",
    primaryTech: "React, Python",
    hostingInfra: "Google Cloud",
    categoryPath: "/tools/education/stem",
  },

  // ------------------------------------------------------------------
  // Everyday Micro-Utilities
  // ------------------------------------------------------------------
  {
    slug: "squoosh",
    name: "Squoosh",
    domain: "squoosh.app",
    url: "https://squoosh.app",
    tagline:
      "Browser-based image compression with WASM codecs, side-by-side quality comparison, and zero uploads.",
    description:
      "Squoosh runs modern image codecs inside the browser tab, letting you compress, resize, and convert images while the file never leaves the device.",
    whyItMatters: [
      "Image compression is a routine task that most online tools route through a server. Squoosh uses WebAssembly so the computation happens locally, which makes it safe for unreleased assets and confidential screenshots.",
      "The split preview makes quality trade-offs visible instead of asking users to trust a percentage slider.",
    ],
    categorySlug: "everyday-micro-utilities",
    categoryName: "Online Utilities",
    subcategory: "Image & File Optimizers",
    pricingModel: "Free",
    pricingBadge: "Client-Side Only",
    platforms: ["Web", "PWA"],
    curatorScore: 9.1,
    tags: ["Image Compression", "WASM", "Zero Upload"],
    iconBg: "bg-amber-50",
    iconText: "Sq",
    iconTextColor: "text-amber-700",
    features: [
      {
        title: "Local WASM Codecs",
        description:
          "MozJPEG, WebP, AVIF, and OxiPNG run inside the browser sandbox.",
        icon: "zap",
      },
      {
        title: "Side-by-Side Preview",
        description:
          "Compare original and compressed output at matching zoom levels.",
        icon: "layers",
      },
      {
        title: "No Upload Path",
        description:
          "Files are processed in memory and never transmitted to a server.",
        icon: "shield",
      },
      {
        title: "Installable PWA",
        description:
          "Works offline once loaded, including batch-style repeated edits.",
        icon: "cycle",
      },
    ],
    strengths: [
      {
        title: "Private by Architecture",
        detail: "There is no upload endpoint to trust or audit.",
      },
      {
        title: "Modern Formats",
        detail: "AVIF and WebP support without a desktop install.",
      },
    ],
    limitations: [
      {
        title: "One File at a Time",
        detail: "No true batch queue for large folders.",
      },
      {
        title: "Memory Bound",
        detail: "Very large images can exhaust browser memory.",
      },
    ],
    pricingTiers: [
      {
        name: "Free",
        price: "$0",
        description: "Open-source client-side tool with no account or cap.",
      },
    ],
    specs: [
      { label: "Execution", value: "Client-side WASM" },
      { label: "Formats", value: "AVIF / WebP / JPEG / PNG" },
      { label: "Uploads", value: "None" },
    ],
    alternatives: ["tinywow", "stirling-pdf"],
    zeroTrackers: true,
    isClientSide: true,
    isTrending: true,
    recentlyAdded: "Added 3 days ago",
    firstIndexed: "November 2026",
    primaryTech: "WebAssembly, TypeScript",
    hostingInfra: "Static hosting",
    categoryPath: "/tools/utilities/image",
  },
];

export const EXPANSION_WEBSITES: WebsiteItem[] = RAW.map(makeWebsite);
