import { getWebsiteBySlug, type WebsiteItem } from "./webora-data";

export interface ProfessionSubcategory {
  name: string;
  collectionGroup?: string;
  description: string;
  toolSlugs: string[];
}

export interface ProfessionTask {
  label: string;
  query: string;
}

export type ProfessionGroup =
  | "Flagship Toolkits"
  | "Engineering & Security"
  | "Creative & Media"
  | "Research, Law & Education"
  | "Business, Commerce & Freelance";

export interface ProfessionToolkit {
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  group: ProfessionGroup;
  isFeatured?: boolean;
  priorityBadge?: string;
  iconBg: string;
  iconText: string;
  accentText: string;
  notice?: string;
  workflowCollections?: string[];
  subcategories: ProfessionSubcategory[];
  tasks: ProfessionTask[];
  relatedCategories: string[];
  relatedProfessions: string[];
}

export const PROFESSIONS: ProfessionToolkit[] = [
  // ── 1. SEO Specialists (Flagship High Priority) ────────────────────────────
  {
    slug: "seo-specialists",
    name: "SEO Specialists",
    shortTitle: "SEO Specialists",
    tagline: "SEO research, keyword intelligence, technical crawls, schema, local SEO, and rank tracking.",
    description:
      "Comprehensive SEO toolkit organized around what search specialists actually need to accomplish: keyword discovery, backlink auditing, crawling 500+ URLs, monitoring indexing coverage, validating structured data, and tracking rankings.",
    group: "Flagship Toolkits",
    isFeatured: true,
    priorityBadge: "High Priority Toolkit",
    iconBg: "bg-[#CCFBF1]",
    iconText: "SEO",
    accentText: "text-[#0F766E]",
    notice:
      "Verified-site tiers (such as Google Search Console, Bing Webmaster Tools, and Ahrefs Webmaster Tools) require domain ownership verification. Confirm crawl limits and regional pricing on each official site.",
    subcategories: [
      {
        name: "SEO Research",
        description: "All-in-one competitive intelligence, backlink indexes, and organic opportunity discovery.",
        toolSlugs: ["ahrefs", "semrush", "moz"],
      },
      {
        name: "Keyword Research",
        description: "First-party search volume ranges, long-tail ideas, and user question graphs.",
        toolSlugs: ["google-keyword-planner", "answerthepublic"],
      },
      {
        name: "Technical SEO",
        description: "Desktop crawlers for status codes, redirects, canonization, and internal architecture.",
        toolSlugs: ["screaming-frog", "sitebulb"],
      },
      {
        name: "Search Performance",
        description: "Official search engine indexing telemetry, sitemaps, and search query clicks.",
        toolSlugs: ["google-search-console", "bing-webmaster-tools"],
      },
      {
        name: "Website Analytics",
        description: "Organic traffic attribution, conversion funnels, and cookie-free Core Web Vitals.",
        toolSlugs: ["google-analytics", "cloudflare-web-analytics"],
      },
      {
        name: "SEO Audits",
        description: "Automated page diagnostics, crawl health checks, and Core Web Vitals scoring.",
        toolSlugs: ["ahrefs", "pagespeed-insights"],
      },
      {
        name: "Schema & Structured Data",
        description: "JSON-LD validation and Google rich-result eligibility previewing.",
        toolSlugs: ["schema-markup-validator", "rich-results-test"],
      },
      {
        name: "Local SEO",
        description: "Local citation builders, map pack rank grids, and business profile monitoring.",
        toolSlugs: ["brightlocal", "whitespark"],
      },
      {
        name: "Rank Tracking",
        description: "Daily desktop and mobile SERP position and feature monitoring.",
        toolSlugs: ["se-ranking", "accuranker"],
      },
      {
        name: "SEO Content",
        description: "SERP-backed content briefs, entity coverage, and editorial optimization.",
        toolSlugs: ["surfer-seo", "frase"],
      },
    ],
    tasks: [
      { label: "Find keywords for my website", query: "find keywords for my website" },
      { label: "Check my backlinks", query: "check backlinks" },
      { label: "Audit 500 pages", query: "audit 500 pages" },
      { label: "Track Google rankings", query: "track google rankings" },
      { label: "Improve local SEO", query: "improve local seo" },
    ],
    relatedCategories: ["business-ledger", "developer-tooling", "ai-machine-intelligence"],
    relatedProfessions: ["digital-marketers", "writers-authors", "developers"],
  },

  // ── 2. Doctors & Healthcare (Flagship) ─────────────────────────────────────
  {
    slug: "doctors-healthcare",
    name: "Doctors & Healthcare",
    shortTitle: "Doctors & Healthcare",
    tagline: "Biomedical research, peer-reviewed clinical references, calculators, drug lookups, and medical imaging.",
    description:
      "Clinical research databases, evidence summaries, medical score calculators, drug interaction monographs, and specialty education curated for clinicians and healthcare researchers.",
    group: "Flagship Toolkits",
    isFeatured: true,
    priorityBadge: "Clinical Reference Index",
    iconBg: "bg-sky-50",
    iconText: "MD",
    accentText: "text-sky-800",
    notice:
      "Clinical reference & research distinction: These resources are reference libraries, calculators, and literature APIs (such as NCBI PubMed E-utilities) — distinct from hospital EHR/appointment software or patient-facing portals. Directory listings are NOT medical advice and do not imply clinical validation.",
    subcategories: [
      {
        name: "Medical Research",
        description: "Peer-reviewed biomedical literature indexes, systematic reviews, and NCBI E-utilities.",
        toolSlugs: ["pubmed", "cochrane-library"],
      },
      {
        name: "Clinical References",
        description: "Point-of-care diagnostic and therapeutic monographs across medical specialties.",
        toolSlugs: ["uptodate", "merck-manual"],
      },
      {
        name: "Medical Calculators",
        description: "Evidence-cited risk scores, clinical decision algorithms, and unit converters.",
        toolSlugs: ["mdcalc", "omni-calculator-health"],
      },
      {
        name: "Drug Information",
        description: "Pharmacology monographs, formulary lookups, and multi-drug interaction checking.",
        toolSlugs: ["drugs-com", "epocrates"],
      },
      {
        name: "Medical Imaging",
        description: "Peer-reviewed radiology encyclopedia and diagnostic imaging case library.",
        toolSlugs: ["radiopaedia"],
      },
      {
        name: "Clinical Education",
        description: "Specialty journals, continuing medical education (CME), and clinical case briefings.",
        toolSlugs: ["medscape", "the-bmj"],
      },
      {
        name: "Clinical Trials",
        description: "Public global registry and structured study protocol index.",
        toolSlugs: ["clinicaltrials-gov"],
      },
      {
        name: "Doctor Networking",
        description: "Verified clinician collaboration networks and telehealth communication tools.",
        toolSlugs: ["doximity"],
      },
    ],
    tasks: [
      { label: "Find medical research papers", query: "medical research papers" },
      { label: "Use a medical calculator", query: "medical calculator" },
      { label: "Radiology case reference", query: "radiology reference" },
      { label: "Clinical guidelines lookup", query: "clinical guidelines" },
    ],
    relatedCategories: ["education-learning", "documents-knowledge", "everyday-micro-utilities"],
    relatedProfessions: ["researchers", "teachers-educators"],
  },

  // ── 3. Musicians & Producers (Flagship) ────────────────────────────────────
  {
    slug: "musicians",
    name: "Musicians",
    shortTitle: "Musicians & Producers",
    tagline: "Browser & desktop DAWs, recording, mastering, royalty-free samples, and music distribution.",
    description:
      "Everything independent artists, beatmakers, and audio engineers need to record tracks online or in-studio, clean audio, distribute releases to major DSPs, and monitor listener analytics.",
    group: "Flagship Toolkits",
    isFeatured: true,
    priorityBadge: "Music Production Toolkit",
    iconBg: "bg-amber-50",
    iconText: "♪",
    accentText: "text-amber-800",
    subcategories: [
      {
        name: "Music Production",
        description: "Cloud and desktop DAWs for arranging beats, synths, vocals, and full sessions.",
        toolSlugs: ["bandlab", "fl-studio", "ableton"],
      },
      {
        name: "Online Music Creation",
        description: "Browser recording studios requiring zero local installation.",
        toolSlugs: ["soundtrap", "bandlab"],
      },
      {
        name: "Audio Recording & Editing",
        description: "Lightweight multitrack editors, noise cleanup, and low-latency studio software.",
        toolSlugs: ["audacity", "reaper"],
      },
      {
        name: "Music Distribution",
        description: "Release distributors delivering singles and albums to Spotify, Apple Music, and DSPs.",
        toolSlugs: ["distrokid", "tunecore"],
      },
      {
        name: "Streaming Analytics & Publishing",
        description: "Official artist dashboards, playlist pitching, and listener demographics.",
        toolSlugs: ["spotify-for-artists", "soundcloud-for-artists"],
      },
      {
        name: "AI Music Tools",
        description: "Automated audio mastering and AI-assisted composition workflows.",
        toolSlugs: ["landr", "suno", "udio"],
      },
      {
        name: "Samples & Sounds",
        description: "Cleared royalty-free loops, one-shots, FX, and synth presets.",
        toolSlugs: ["splice"],
      },
    ],
    tasks: [
      { label: "Record music online", query: "record music online" },
      { label: "Remove background noise", query: "remove background noise" },
      { label: "Distribute my music", query: "distribute my music" },
      { label: "Find royalty-free samples", query: "royalty-free samples" },
    ],
    relatedCategories: ["media-video-production", "ai-machine-intelligence"],
    relatedProfessions: ["podcasters", "editors-creators"],
  },

  // ── 4. Editors & Creators (Flagship — Separate Editor Collections) ──────────
  {
    slug: "editors-creators",
    name: "Editors & Creators",
    shortTitle: "Editors & Creators",
    tagline: "Dedicated collections for video editors, photo editors, audio cleanup, subtitles, PDFs, and design.",
    description:
      "Organized into distinct Video Editor, Photo Editor, Audio Editor, and Document & Graphics collections so creators can immediately pick desktop suites or zero-install browser tools.",
    group: "Flagship Toolkits",
    isFeatured: true,
    priorityBadge: "4 Creator Collections",
    iconBg: "bg-orange-50",
    iconText: "ED",
    accentText: "text-[#9b3f00]",
    workflowCollections: [
      "Video Editors",
      "Photo Editors",
      "Audio Editors",
      "Document & Design Editors",
    ],
    subcategories: [
      {
        name: "Video Editing",
        collectionGroup: "Video Editors",
        description: "Desktop & cross-platform timeline editors, color grading, and cuts.",
        toolSlugs: ["davinci-resolve", "capcut", "kdenlive"],
      },
      {
        name: "Online Video Editing",
        collectionGroup: "Video Editors",
        description: "Fast browser editors for social clips, resizing, and video compression.",
        toolSlugs: ["veed", "canva", "handbrake"],
      },
      {
        name: "Subtitles & Transcription",
        collectionGroup: "Video Editors",
        description: "Automatic multi-language captions, transcript editing, and burned-in subtitles.",
        toolSlugs: ["descript", "kapwing", "veed"],
      },
      {
        name: "Photo Editing",
        collectionGroup: "Photo Editors",
        description: "Client-side & web raster editors with background cutout tools.",
        toolSlugs: ["photopea", "pixlr", "squoosh"],
      },
      {
        name: "Professional Image Editing",
        collectionGroup: "Photo Editors",
        description: "Industry-standard desktop and studio image retouching and compositing.",
        toolSlugs: ["adobe-photoshop"],
      },
      {
        name: "Audio Editing",
        collectionGroup: "Audio Editors",
        description: "Multi-track audio cleanup, filler-word removal, and noise reduction.",
        toolSlugs: ["audacity", "descript"],
      },
      {
        name: "Document Editing",
        collectionGroup: "Document & Design Editors",
        description: "Collaborative cloud docs and open-source desktop document suites.",
        toolSlugs: ["google-docs", "onlyoffice"],
      },
      {
        name: "PDF Editing",
        collectionGroup: "Document & Design Editors",
        description: "Merge, split, compress, sign, and self-host PDF editing workflows.",
        toolSlugs: ["ilovepdf", "sejda", "stirling-pdf"],
      },
      {
        name: "Graphic Design",
        collectionGroup: "Document & Design Editors",
        description: "Vector systems, brand layouts, slides, and collaborative design boards.",
        toolSlugs: ["figma", "canva", "penpot"],
      },
    ],
    tasks: [
      { label: "Edit a PDF", query: "edit a pdf" },
      { label: "Remove an image background", query: "remove image background" },
      { label: "Add subtitles to a video", query: "add subtitles to a video" },
      { label: "Compress a video", query: "compress video" },
      { label: "Edit audio online", query: "edit audio" },
    ],
    relatedCategories: ["media-video-production", "design-typography", "documents-knowledge"],
    relatedProfessions: ["photographers", "podcasters", "ui-ux-designers"],
  },

  // ── 5–19. Additional 15 Professional Toolkits ─────────────────────────────
  {
    slug: "developers",
    name: "Developers",
    shortTitle: "Developers",
    tagline: "Full-lifecycle IDEs, frontend/backend stacks, API clients, databases, diagnostics, and DevOps.",
    description: "Core engineering workbench spanning code editors, React/Next.js, Java/Spring, Python/Go backends, REST/GraphQL testers, PostgreSQL/Redis clients, SSL/DNS health checks, and package registries.",
    group: "Engineering & Security",
    iconBg: "bg-slate-100",
    iconText: "</>",
    accentText: "text-[#1D1D1F]",
    subcategories: [
      { name: "Code Editors & IDEs", description: "General, AI-native, Java, Python, C++, and browser coding environments.", toolSlugs: ["vscode", "cursor", "google-antigravity", "intellij-idea", "pycharm", "zed", "stackblitz"] },
      { name: "Frontend & Styling", description: "Modern web UI frameworks, styling engines, components, and browser docs.", toolSlugs: ["react", "nextjs", "tailwind-css", "shadcn-blocks", "mdn-web-docs", "caniuse"] },
      { name: "Backend & Auth", description: "Production Java/Spring, Node, Python, Go, Rust servers, identity, and caches.", toolSlugs: ["spring", "fastapi", "nestjs", "golang", "auth0", "keycloak", "redis"] },
      { name: "API Testing & Mocking", description: "API clients, interactive OpenAPI docs, mocks, and k6 load suites.", toolSlugs: ["postman", "bruno", "hoppscotch", "swagger", "mockoon", "grafana-k6"] },
      { name: "Databases & SQL", description: "PostgreSQL, MongoDB, SQL IDEs, ER schema builders, and migrations.", toolSlugs: ["postgresql", "dbeaver", "supabase", "neon-db", "dbdiagram-io", "flyway"] },
      { name: "Website Health & Diagnostics", description: "Uptime alerts, SSL/TLS inspection, DNS propagation, headers, and APM traces.", toolSlugs: ["uptimerobot", "ssl-labs", "dnschecker", "securityheaders", "pagespeed-insights", "sentry"] },
      { name: "DevOps, QA & Registries", description: "Git hosting, Docker, Kubernetes, Playwright, Maven Central, npm, and Trivy.", toolSlugs: ["github", "docker", "kubernetes", "playwright", "trivy", "maven-central", "npm-registry"] },
    ],
    tasks: [
      { label: "Test a REST API", query: "api client rest postman bruno" },
      { label: "Is my SSL certificate valid?", query: "ssl tls certificate checker" },
      { label: "Is DNS configured correctly?", query: "dns lookup propagation" },
      { label: "Design a SQL schema", query: "postgresql sql database schema" },
      { label: "Decode JWT or format JSON locally", query: "jwt json utilities" },
    ],
    relatedCategories: ["developer-tooling", "software-downloads"],
    relatedProfessions: ["cybersecurity", "ui-ux-designers", "seo-specialists"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity Professionals",
    shortTitle: "Cybersecurity",
    tagline: "Interactive security labs, vulnerability research, breach checks, and OSINT infrastructure scanners.",
    description: "Hands-on web security academies, cyber defense ranges, URL/port intelligence scanners, and credential exposure checks.",
    group: "Engineering & Security",
    iconBg: "bg-emerald-50",
    iconText: "SEC",
    accentText: "text-emerald-800",
    subcategories: [
      { name: "Security Training Labs", description: "Guided OWASP, web app security, and defensive cyber rooms.", toolSlugs: ["portswigger-academy", "tryhackme", "hack-the-box"] },
      { name: "Threat & Breach Lookup", description: "URL detonation checks, surface indexing, and breach alerts.", toolSlugs: ["shodan", "urlscan", "haveibeenpwned"] },
    ],
    tasks: [
      { label: "Test website security", query: "test website security" },
      { label: "Practice OWASP labs", query: "owasp labs" },
    ],
    relatedCategories: ["privacy-encryption", "developer-tooling"],
    relatedProfessions: ["developers"],
  },
  {
    slug: "ui-ux-designers",
    name: "UI/UX Designers",
    shortTitle: "UI/UX Designers",
    tagline: "Interface prototyping, design systems, visual inspiration, component patterns, and portfolios.",
    description: "Product design tools for wireframing, open-source UI prototyping, design system exploration, and case-study showcases.",
    group: "Creative & Media",
    iconBg: "bg-indigo-50",
    iconText: "UI",
    accentText: "text-indigo-700",
    subcategories: [
      { name: "Wireframing & Prototyping", description: "Interactive vector systems, components, and boards.", toolSlugs: ["figma", "penpot", "excalidraw"] },
      { name: "Inspiration & Portfolios", description: "Real app screen references and designer showcases.", toolSlugs: ["mobbin", "behance", "dribbble"] },
      { name: "UI Component Libraries", description: "Copy-paste Tailwind and design-system building blocks.", toolSlugs: ["shadcn-blocks"] },
    ],
    tasks: [
      { label: "Wireframe an app UI", query: "wireframing ui" },
      { label: "Browse mobile UI patterns", query: "mobbin" },
    ],
    relatedCategories: ["design-typography", "developer-tooling"],
    relatedProfessions: ["editors-creators", "developers", "freelancers"],
  },
  {
    slug: "writers-authors",
    name: "Writers & Authors",
    shortTitle: "Writers & Authors",
    tagline: "Proofreading, readability scoring, distraction-free prose workspaces, and long-form publishing.",
    description: "Editorial workflow tools covering grammar clarity, Markdown writing, research archiving, and reader-friendly publishing.",
    group: "Creative & Media",
    iconBg: "bg-stone-100",
    iconText: "WR",
    accentText: "text-stone-700",
    subcategories: [
      { name: "Grammar & Clarity", description: "Proofreading, tone, and sentence readability tools.", toolSlugs: ["grammarly", "hemingway"] },
      { name: "Drafting & Publishing", description: "Focused writing apps and publication networks.", toolSlugs: ["ia-writer", "medium", "obsidian"] },
      { name: "SEO Writing", description: "SERP-aligned outlines and topic optimization.", toolSlugs: ["frase", "surfer-seo"] },
    ],
    tasks: [
      { label: "Check grammar & readability", query: "check grammar" },
      { label: "Draft focused articles", query: "publish articles" },
    ],
    relatedCategories: ["productivity-focus", "documents-knowledge"],
    relatedProfessions: ["seo-specialists", "translators"],
  },
  {
    slug: "digital-marketers",
    name: "Digital Marketers",
    shortTitle: "Digital Marketers",
    tagline: "Email newsletters, social media scheduling, CRM funnels, and organic growth analytics.",
    description: "Audience growth stack for running newsletters, scheduling multi-channel social queues, tracking CRM leads, and monitoring traffic.",
    group: "Business, Commerce & Freelance",
    iconBg: "bg-rose-50",
    iconText: "MKT",
    accentText: "text-rose-700",
    subcategories: [
      { name: "Email & CRM", description: "Newsletters, lifecycle campaigns, and starter CRMs.", toolSlugs: ["mailchimp", "hubspot"] },
      { name: "Social Scheduling & Content", description: "Multi-channel post queues and social visual templates.", toolSlugs: ["buffer", "typefully", "canva"] },
      { name: "Search & Analytics", description: "Traffic insights and keyword discovery.", toolSlugs: ["google-analytics", "semrush"] },
    ],
    tasks: [
      { label: "Send email newsletters", query: "email marketing" },
      { label: "Schedule social posts", query: "schedule social posts" },
    ],
    relatedCategories: ["business-ledger", "ai-machine-intelligence"],
    relatedProfessions: ["seo-specialists", "ecommerce-sellers"],
  },
  {
    slug: "photographers",
    name: "Photographers",
    shortTitle: "Photographers",
    tagline: "RAW color grading, non-destructive retouching, client-side cutouts, portfolios, and stock licensing.",
    description: "Workflow tools for developing RAW photos, browser raster editing, building portfolio galleries, and licensing stock imagery.",
    group: "Creative & Media",
    iconBg: "bg-amber-50",
    iconText: "CAM",
    accentText: "text-amber-800",
    subcategories: [
      { name: "Photo & RAW Editing", description: "Desktop and browser photo processors and retouchers.", toolSlugs: ["adobe-lightroom", "adobe-photoshop", "photopea"] },
      { name: "Stock & Portfolios", description: "High-resolution licensing galleries and creator portfolios.", toolSlugs: ["unsplash", "five-hundred-px", "behance"] },
    ],
    tasks: [
      { label: "Edit RAW photography", query: "edit raw photos" },
      { label: "Find free stock photos", query: "free stock photos" },
    ],
    relatedCategories: ["design-typography"],
    relatedProfessions: ["editors-creators", "ui-ux-designers"],
  },
  {
    slug: "researchers",
    name: "Researchers",
    shortTitle: "Researchers",
    tagline: "Scholarly citation indexes, AI literature synthesis, reference managers, and clinical databases.",
    description: "Academic research toolkit combining paper discovery, influential citation graphs, PDF annotation, and bibliography generators.",
    group: "Research, Law & Education",
    iconBg: "bg-blue-50",
    iconText: "RES",
    accentText: "text-blue-800",
    subcategories: [
      { name: "Academic Paper Search", description: "Cross-disciplinary paper indexes and TLDR literature search.", toolSlugs: ["google-scholar", "semantic-scholar", "pubmed"] },
      { name: "Citations & Knowledge Synthesis", description: "Reference libraries, AI paper reviews, and spatial notes.", toolSlugs: ["zotero", "elicit", "consensus", "notebooklm"] },
    ],
    tasks: [
      { label: "Find academic papers", query: "find academic papers" },
      { label: "Manage research citations", query: "manage citations" },
    ],
    relatedCategories: ["education-learning", "documents-knowledge"],
    relatedProfessions: ["doctors-healthcare", "lawyers-legal", "teachers-educators"],
  },
  {
    slug: "teachers-educators",
    name: "Teachers & Educators",
    shortTitle: "Teachers & Educators",
    tagline: "Class management, live formative quizzes, interactive lesson videos, and spaced-repetition flashcards.",
    description: "Classroom and online teaching resources for organizing assignments, running live review games, and building interactive video lessons.",
    group: "Research, Law & Education",
    iconBg: "bg-teal-50",
    iconText: "EDU",
    accentText: "text-[#0F766E]",
    subcategories: [
      { name: "Classrooms & Quizzes", description: "Assignment LMS workflows and live classroom quiz games.", toolSlugs: ["google-classroom", "kahoot", "edpuzzle"] },
      { name: "Study & Course Libraries", description: "Open curriculum courses and spaced-repetition decks.", toolSlugs: ["khan-academy", "anki", "canva"] },
    ],
    tasks: [
      { label: "Create interactive quizzes", query: "create class quizzes" },
      { label: "Manage classroom assignments", query: "manage classes" },
    ],
    relatedCategories: ["education-learning", "documents-knowledge"],
    relatedProfessions: ["researchers", "editors-creators"],
  },
  {
    slug: "accountants-finance",
    name: "Accountants & Finance",
    shortTitle: "Accountants & Finance",
    tagline: "Cloud bookkeeping, invoicing, bank reconciliation, multi-currency ledgers, and self-hosted tools.",
    description: "Financial ledger, expense tracking, and invoicing tools for small-business bookkeepers, accountants, and solo operators.",
    group: "Business, Commerce & Freelance",
    iconBg: "bg-emerald-50",
    iconText: "FIN",
    accentText: "text-emerald-800",
    subcategories: [
      { name: "Cloud Accounting & Tax", description: "Full small-business bookkeeping and multi-currency ledgers.", toolSlugs: ["wave", "quickbooks", "xero"] },
      { name: "Invoicing & Open Ledgers", description: "Self-hosted invoicing and personal wealth tracking.", toolSlugs: ["invoice-ninja", "maybe-finance"] },
    ],
    tasks: [
      { label: "Track invoices & bookkeeping", query: "business accounting" },
      { label: "Self-host invoicing", query: "invoice" },
    ],
    relatedCategories: ["business-ledger"],
    relatedProfessions: ["ecommerce-sellers", "freelancers"],
  },
  {
    slug: "lawyers-legal",
    name: "Lawyers & Legal Professionals",
    shortTitle: "Lawyers & Legal",
    tagline: "Open court opinions, statutory reference libraries, citation managers, and contract e-signatures.",
    description: "Public primary law research repositories paired with tamper-evident document execution and PDF management workflows.",
    group: "Research, Law & Education",
    iconBg: "bg-slate-100",
    iconText: "LAW",
    accentText: "text-[#1D1D1F]",
    subcategories: [
      { name: "Legal Research & Statutes", description: "Searchable public court dockets, opinions, and codes.", toolSlugs: ["courtlistener", "cornell-lii", "zotero"] },
      { name: "Contracts & Document Prep", description: "E-signature routing and secure PDF editing.", toolSlugs: ["docusign", "sejda"] },
    ],
    tasks: [
      { label: "Research court opinions", query: "legal case research" },
      { label: "Sign contracts electronically", query: "sign contracts" },
    ],
    relatedCategories: ["documents-knowledge", "business-ledger"],
    relatedProfessions: ["researchers", "freelancers"],
  },
  {
    slug: "architects-engineers",
    name: "Architects & Engineers",
    shortTitle: "Architects & Engineers",
    tagline: "2D CAD blueprints, 3D building modeling, and photorealistic architectural rendering.",
    description: "Design and drafting tools for floor plans, 3D structural modeling, engineering blueprints, and real-time visualization.",
    group: "Engineering & Security",
    iconBg: "bg-cyan-50",
    iconText: "CAD",
    accentText: "text-cyan-800",
    subcategories: [
      { name: "CAD Drafting & 3D Modeling", description: "Technical DWG drafting and architectural massing.", toolSlugs: ["autocad", "sketchup"] },
      { name: "3D Visualization & Rendering", description: "Open-source 3D modeling, lighting, and animation pipelines.", toolSlugs: ["blender", "excalidraw"] },
    ],
    tasks: [
      { label: "Draft 2D CAD blueprints", query: "cad drafting" },
      { label: "Render 3D models free", query: "3d rendering" },
    ],
    relatedCategories: ["design-typography"],
    relatedProfessions: ["ui-ux-designers", "developers"],
  },
  {
    slug: "freelancers",
    name: "Freelancers",
    shortTitle: "Freelancers",
    tagline: "Client marketplaces, commission-free portfolios, project proposals, contracts, and invoicing.",
    description: "Independent work stack to win freelance clients, showcase verified work, send e-sign contracts, and collect payments.",
    group: "Business, Commerce & Freelance",
    iconBg: "bg-violet-50",
    iconText: "PRO",
    accentText: "text-violet-800",
    subcategories: [
      { name: "Client Marketplaces & Portfolios", description: "Global contract marketplaces and modern independent profiles.", toolSlugs: ["upwork", "fiverr", "contra"] },
      { name: "Contracts, Invoicing & Ops", description: "E-signatures, invoicing, social scheduling, and grammar checks.", toolSlugs: ["docusign", "wave", "grammarly"] },
    ],
    tasks: [
      { label: "Build a freelance portfolio", query: "freelance portfolio" },
      { label: "Find contract work", query: "freelance clients" },
    ],
    relatedCategories: ["business-ledger", "productivity-focus"],
    relatedProfessions: ["ui-ux-designers", "digital-marketers", "writers-authors"],
  },
  {
    slug: "podcasters",
    name: "Podcasters",
    shortTitle: "Podcasters",
    tagline: "Local-track remote interviews, multi-track noise cleanup, transcript editing, and RSS hosting.",
    description: "End-to-end podcasting toolkit covering studio recording over browser links, editing transcripts, and distributing RSS feeds.",
    group: "Creative & Media",
    iconBg: "bg-fuchsia-50",
    iconText: "MIC",
    accentText: "text-fuchsia-800",
    subcategories: [
      { name: "Recording & Audio Editing", description: "Lossless remote interviews and transcript-based audio cuts.", toolSlugs: ["riverside", "descript", "audacity", "soundtrap"] },
      { name: "Podcast Hosting & Distribution", description: "RSS hosting, Spotify distribution, and monetization analytics.", toolSlugs: ["spotify-for-creators", "podbean"] },
    ],
    tasks: [
      { label: "Record a remote podcast", query: "record remote podcast" },
      { label: "Clean podcast audio", query: "edit audio" },
    ],
    relatedCategories: ["media-video-production"],
    relatedProfessions: ["musicians", "editors-creators"],
  },
  {
    slug: "translators",
    name: "Translators",
    shortTitle: "Translators",
    tagline: "Neural document translation, CAT workbenches, translation memories, terminology, and proofing.",
    description: "Language engineering stack for fast document translation, CAT glossaries, collaborative localization, and grammar verification.",
    group: "Research, Law & Education",
    iconBg: "bg-sky-50",
    iconText: "L10n",
    accentText: "text-sky-800",
    subcategories: [
      { name: "CAT Workbenches & Localization", description: "Translation memory, terminology databases, and team localization.", toolSlugs: ["smartcat", "trados"] },
      { name: "Neural Translation & Proofing", description: "High-accuracy translation and writing checks.", toolSlugs: ["deepl", "grammarly"] },
    ],
    tasks: [
      { label: "Translate documents cleanly", query: "translate pdf document" },
      { label: "Use a CAT localization tool", query: "cat tool" },
    ],
    relatedCategories: ["documents-knowledge", "everyday-micro-utilities"],
    relatedProfessions: ["writers-authors", "researchers"],
  },
  {
    slug: "ecommerce-sellers",
    name: "E-commerce Sellers",
    shortTitle: "E-commerce Sellers",
    tagline: "Hosted and open-source storefronts, product visuals, analytics, email retention, and accounting.",
    description: "Online merchant stack to launch storefronts, build product graphics, send email flows, and track store performance.",
    group: "Business, Commerce & Freelance",
    iconBg: "bg-teal-50",
    iconText: "SHOP",
    accentText: "text-[#0F766E]",
    subcategories: [
      { name: "Storefront Platforms", description: "Managed SaaS checkout or self-hosted WordPress stores.", toolSlugs: ["shopify", "woocommerce"] },
      { name: "Visuals, Email & Analytics", description: "Product templates, lifecycle newsletters, and bookkeeping.", toolSlugs: ["canva", "mailchimp", "google-analytics", "quickbooks"] },
    ],
    tasks: [
      { label: "Build an online store", query: "build online store" },
      { label: "Design product visuals", query: "canva" },
    ],
    relatedCategories: ["shopping-commerce", "business-ledger"],
    relatedProfessions: ["digital-marketers", "accountants-finance"],
  },
];

export function getProfessionBySlug(slug: string): ProfessionToolkit | undefined {
  return PROFESSIONS.find((p) => p.slug === slug);
}

export function getToolsForProfession(profession: ProfessionToolkit): WebsiteItem[] {
  const seen = new Set<string>();
  const out: WebsiteItem[] = [];
  for (const sub of profession.subcategories) {
    for (const slug of sub.toolSlugs) {
      if (seen.has(slug)) continue;
      const tool = getWebsiteBySlug(slug);
      if (tool) {
        seen.add(slug);
        out.push(tool);
      }
    }
  }
  return out;
}

export function countToolsInProfession(profession: ProfessionToolkit): number {
  return getToolsForProfession(profession).length;
}
