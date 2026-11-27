export type PhaseStatus = "Live" | "In Progress" | "Planned";

export interface PhaseMilestone {
  label: string;
  detail: string;
  done: boolean;
}

export interface PhaseItem {
  slug: string;
  number: string;
  name: string;
  status: PhaseStatus;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  milestones: PhaseMilestone[];
  routes: { label: string; href: string }[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export const PHASES: PhaseItem[] = [
  {
    slug: "discovery-index",
    number: "01",
    name: "Discovery & Index",
    status: "Live",
    tagline: "The searchable foundation of the registry.",
    description:
      "A global index of verified websites with task-level search, a full taxonomy, and editorial detail pages. This is the layer every later phase builds on.",
    metrics: [
      { label: "Categories", value: "10" },
      { label: "Verified entries", value: "47" },
      { label: "Detail pages", value: "47" },
    ],
    milestones: [
      {
        label: "Global task search",
        detail:
          "Query by purpose, name, category, platform, or license with privacy filters.",
        done: true,
      },
      {
        label: "Category & subcategory pages",
        detail:
          "Curated intros, spotlight picks, filterable listings, and editorial FAQs.",
        done: true,
      },
      {
        label: "Website detail dossiers",
        detail:
          "Benchmarks, capabilities, strengths, limitations, pricing, and trust audits.",
        done: true,
      },
      {
        label: "A–Z directory",
        detail:
          "Alphabetical browsing with category filters for readers who prefer not to search.",
        done: true,
      },
    ],
    routes: [
      { label: "Explore", href: "/" },
      { label: "Categories", href: "/categories" },
      { label: "Search", href: "/search" },
      { label: "Directory", href: "/directory" },
    ],
    accentBg: "bg-[#d7e2ff]/50",
    accentText: "text-[#0059b5]",
    accentBorder: "border-[#0071E3]/20",
  },
  {
    slug: "curated-collections",
    number: "02",
    name: "Curated Collections",
    status: "Live",
    tagline: "Coherent workbenches instead of disconnected links.",
    description:
      "Hand-assembled stacks for developers, researchers, students, and privacy-first practitioners, each with a point of view and a maintained tool list.",
    metrics: [
      { label: "Curated stacks", value: "7" },
      { label: "Stack categories", value: "4" },
      { label: "Editor dispatches", value: "3" },
    ],
    milestones: [
      {
        label: "Featured stack spotlight",
        detail:
          "A rotating editorial pick with score, save action, and full tool grid.",
        done: true,
      },
      {
        label: "Filterable stack library",
        detail:
          "Filter by developer, AI, privacy, or student workbenches; sort by score or size.",
        done: true,
      },
      {
        label: "Save interactions",
        detail:
          "Bookmark stacks locally during a session and revisit them from the library.",
        done: true,
      },
      {
        label: "Editorial deep dives",
        detail:
          "Long-form audits that explain why a stack holds together.",
        done: true,
      },
    ],
    routes: [
      { label: "Collections", href: "/collections" },
      { label: "Featured stack", href: "/collections" },
      { label: "About the editors", href: "/about" },
    ],
    accentBg: "bg-violet-50",
    accentText: "text-violet-700",
    accentBorder: "border-violet-200",
  },
  {
    slug: "verified-ecosystem",
    number: "03",
    name: "Verified Ecosystem",
    status: "Live",
    tagline: "Submission, inspection, and human sign-off.",
    description:
      "Creators nominate tools through a structured portal. Curators verify telemetry, pricing, and craft in a review console before anything enters the public index.",
    metrics: [
      { label: "Review stages", value: "5" },
      { label: "Acceptance rate", value: "41%" },
      { label: "Avg turnaround", value: "18.4h" },
    ],
    milestones: [
      {
        label: "Creator submission portal",
        detail:
          "Five-step form covering identity, taxonomy, privacy, pricing, and credentials.",
        done: true,
      },
      {
        label: "Editorial review workflow",
        detail:
          "Every nomination is checked for telemetry, pricing clarity, and craft before it enters the index.",
        done: true,
      },
      {
        label: "Trust audit on every profile",
        detail:
          "TLS validation, affiliate-cloaking checks, evaluator attribution, and last-checked dates.",
        done: true,
      },
      {
        label: "Automated policy flags",
        detail:
          "Redirect chains, self-signed certificates, and tracker counts trigger review blocks.",
        done: true,
      },
    ],
    routes: [
      { label: "Submit a website", href: "/submit" },
      { label: "Curation standards", href: "/about" },
    ],
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200",
  },
  {
    slug: "expansion-utilities",
    number: "04",
    name: "Expansion & Utilities",
    status: "Live",
    tagline: "Broader coverage and tools that run in the browser.",
    description:
      "The post-launch phase: new learning, finance, media, and privacy categories, side-by-side comparison, a complete directory, and a suite of zero-upload utilities.",
    metrics: [
      { label: "New entries", value: "15" },
      { label: "Quick utilities", value: "6" },
      { label: "Compare slots", value: "4" },
    ],
    milestones: [
      {
        label: "Education & Learning category",
        detail:
          "Spaced repetition, mentored coding practice, and ad-free STEM curricula.",
      },
      {
        label: "Side-by-side comparison",
        detail:
          "Compare up to four tools across score, pricing, platforms, privacy, and features.",
      },
      {
        label: "Zero-upload utilities",
        detail:
          "Word counter, case converter, JSON formatter, Base64, color converter, and slug generator.",
      },
      {
        label: "Full A–Z directory",
        detail:
          "Every entry in one alphabetical surface with category filters and score sorting.",
      },
    ].map((m) => ({ ...m, done: true })),
    routes: [
      { label: "Compare tools", href: "/compare" },
      { label: "Quick utilities", href: "/utilities" },
      { label: "Directory", href: "/directory" },
      { label: "Education", href: "/categories/education-learning" },
    ],
    accentBg: "bg-amber-50",
    accentText: "text-amber-800",
    accentBorder: "border-amber-200",
  },
];

export const PHASE_STATUS_TONE: Record<PhaseStatus, string> = {
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Progress": "bg-amber-50 text-amber-800 border-amber-200",
  Planned: "bg-[#F5F5F7] text-neutral-500 border-black/[0.08]",
};
