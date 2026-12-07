import type { WebsiteItem } from "./webora-data";

type AiSubcategory =
  | "AI Writing & Chat"
  | "AI Coding & Agents"
  | "AI Image & Design"
  | "AI Video Generation"
  | "AI Audio & Music"
  | "AI Productivity & Docs"
  | "Automation & Workflows"
  | "AI Education & Research"
  | "AI Marketing & SEO"
  | "OSINT & Intelligence"
  | "Local & Offline LLMs";

interface AiToolSeed {
  slug: string;
  name: string;
  domain: string;
  url: string;
  subcategory: AiSubcategory;
  tagline: string;
  description: string;
  pricingModel: WebsiteItem["pricingModel"];
  pricingBadge: string;
  platforms: string[];
  curatorScore: number;
  tags: string[];
  iconBg: string;
  iconText: string;
  isTrending?: boolean;
  zeroTrackers?: boolean;
  isClientSide?: boolean;
  recentlyAdded?: string;
  strengths: [string, string];
  limitation: string;
}

const IMAGES = [
  "/images/pro-display-dev.webp",
  "/images/studio-desk.webp",
  "/images/reading-workspace.webp",
  "/images/ipad-design.webp",
];

function makeAiTool(seed: AiToolSeed, index: number): WebsiteItem {
  const freeOrOpen =
    seed.pricingModel === "Free" || seed.pricingModel === "Open Source";

  return {
    slug: seed.slug,
    name: seed.name,
    domain: seed.domain,
    url: seed.url,
    tagline: seed.tagline,
    description: seed.description,
    whyItMatters: [seed.description],
    categorySlug: "ai-machine-intelligence",
    categoryName: "AI Tools",
    subcategory: seed.subcategory,
    pricingModel: seed.pricingModel,
    pricingBadge: seed.pricingBadge,
    platforms: seed.platforms,
    curatorScore: seed.curatorScore,
    rankLabel: seed.isTrending ? "Featured AI Pick" : "Curator Verified",
    isVerified: true,
    isTrending: seed.isTrending ?? false,
    recentlyAdded: seed.recentlyAdded ?? "This week",
    isClientSide: seed.isClientSide ?? false,
    zeroTrackers: seed.zeroTrackers ?? false,
    tags: [...seed.tags, "ai-tools", seed.subcategory.toLowerCase()],
    footerNote: seed.isTrending ? "Featured AI" : "Curator Verified",
    iconBg: seed.iconBg,
    iconText: seed.iconText,
    iconTextColor: "text-white",
    previewImage: IMAGES[index % IMAGES.length],
    previewCaption: `${seed.name} — ${seed.subcategory} review`,
    lastChecked: "Today 09:00 UTC",
    evaluatedBy: "Siftly AI Editorial",
    indexedId: `SFT-AI-${2001 + index}`,
    specs: [
      { label: "Category", value: seed.subcategory },
      { label: "Pricing", value: seed.pricingBadge },
      { label: "Platforms", value: seed.platforms.join(", ") },
    ],
    features: [
      {
        title: seed.subcategory,
        description: seed.tagline,
        icon: "cpu",
      },
      {
        title: "Cross-Platform Access",
        description: `Available across ${seed.platforms.join(" and ")}.`,
        icon: "layers",
      },
    ],
    strengths: [
      { title: "Core Strength", detail: seed.strengths[0] },
      { title: "Workflow Fit", detail: seed.strengths[1] },
    ],
    limitations: [
      { title: "Consideration", detail: seed.limitation },
    ],
    pricingTiers: [
      {
        name: freeOrOpen ? "Standard" : "Starter",
        price: freeOrOpen ? "$0" : seed.pricingBadge,
        description: freeOrOpen
          ? "Core features available free or open source."
          : "Free trial or tiered usage credits depending on plan.",
        popular: true,
      },
    ],
    alternatives: [],
    collections: ["free-ai-everyday-research"],
    indexMetadata: {
      firstIndexed: "December 2026",
      primaryTech: "AI / Web",
      hostingInfra: "Cloud / Native",
      categoryPath: `/categories/ai-machine-intelligence?sub=${encodeURIComponent(
        seed.subcategory
      )}`,
    },
  };
}

const AI_SEEDS: AiToolSeed[] = [
  // 1. AI Writing & Chat
  {
    slug: "chatgpt",
    name: "ChatGPT",
    domain: "chatgpt.com",
    url: "https://chatgpt.com",
    subcategory: "AI Writing & Chat",
    tagline:
      "Conversational AI assistant for drafting prose, brainstorming, code synthesis, voice chat, and multimodal analysis.",
    description:
      "OpenAI's flagship multimodal assistant supporting web search, file analysis, Canvas collaborative editing, and voice mode.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "macOS", "Windows", "iOS", "Android"],
    curatorScore: 9.4,
    tags: ["chat", "writing", "reasoning", "multimodal"],
    iconBg: "bg-[#10A37F]",
    iconText: "GPT",
    isTrending: true,
    strengths: [
      "Versatile Canvas workspace for iterative writing and code edits.",
      "Broad multimodal support spanning voice, vision, and live search.",
    ],
    limitation: "Higher usage caps and priority models require a paid Plus or Pro plan.",
  },
  {
    slug: "jasper",
    name: "Jasper",
    domain: "jasper.ai",
    url: "https://www.jasper.ai",
    subcategory: "AI Writing & Chat",
    tagline:
      "Brand-voice copywriting workbench built for marketing teams creating long-form articles, campaigns, and briefs.",
    description:
      "Enterprise-ready AI writing suite with reusable brand voice guidelines, campaign templates, and team collaboration.",
    pricingModel: "Commercial",
    pricingBadge: "Commercial",
    platforms: ["Web", "Chrome"],
    curatorScore: 8.5,
    tags: ["copywriting", "brand-voice", "content"],
    iconBg: "bg-[#EA580C]",
    iconText: "JS",
    strengths: [
      "Strong brand-style memory keeps tone consistent across contributors.",
      "Purpose-built campaign workflows for marketing and editorial teams.",
    ],
    limitation: "Subscription-only pricing without an ongoing free tier.",
  },
  {
    slug: "copy-ai",
    name: "Copy.ai",
    domain: "copy.ai",
    url: "https://www.copy.ai",
    subcategory: "AI Writing & Chat",
    tagline:
      "Go-to-market AI writing and workflow platform for drafting outreach, product copy, and structured content.",
    description:
      "Combines prompt-driven copy templates with repeatable go-to-market content workflows for sales and marketing.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 8.3,
    tags: ["copywriting", "workflows", "writing"],
    iconBg: "bg-[#0D9488]",
    iconText: "CP",
    strengths: [
      "Fast multi-step workflows for turning briefs into ready copy.",
      "Free starter allowance for individual testing.",
    ],
    limitation: "Long-form technical writing still benefits from manual fact-checking.",
  },
  {
    slug: "quillbot",
    name: "QuillBot",
    domain: "quillbot.com",
    url: "https://quillbot.com",
    subcategory: "AI Writing & Chat",
    tagline:
      "Paraphrasing, grammar checking, citation formatting, and concise summarization utility directly in the browser.",
    description:
      "Focused editing companion helping students and writers tighten clarity, fix grammar, and format citations.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "Chrome", "Word"],
    curatorScore: 8.6,
    tags: ["paraphrasing", "grammar", "summarizer"],
    iconBg: "bg-[#16A34A]",
    iconText: "QB",
    strengths: [
      "Instant side-by-side rewrite modes (Standard, Fluency, Concise).",
      "Includes built-in summarizer and citation helper.",
    ],
    limitation: "Free tier limits word count per paraphrase pass.",
  },

  // 2. AI Coding & Agents
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    domain: "github.com/features/copilot",
    url: "https://github.com/features/copilot",
    subcategory: "AI Coding & Agents",
    tagline:
      "AI pair programmer integrated inside VS Code, JetBrains, Neovim, and GitHub pull requests.",
    description:
      "Delivers inline completions, multi-file chat edits, PR summaries, and agentic workspace fixes across major IDEs.",
    pricingModel: "Freemium",
    pricingBadge: "Free + Pro",
    platforms: ["VS Code", "JetBrains", "Neovim", "Web"],
    curatorScore: 9.3,
    tags: ["coding", "ide", "autocomplete", "pull-requests"],
    iconBg: "bg-[#141416]",
    iconText: "GH",
    isTrending: true,
    strengths: [
      "Native integration across VS Code, JetBrains IDEs, and GitHub PRs.",
      "Includes a free tier with monthly completions and chat requests.",
    ],
    limitation: "Full multi-model agent quotas require a monthly plan.",
  },
  {
    slug: "lovable",
    name: "Lovable",
    domain: "lovable.dev",
    url: "https://lovable.dev",
    subcategory: "AI Coding & Agents",
    tagline:
      "Full-stack web app builder that generates React, Tailwind, and Supabase backends from natural-language prompts.",
    description:
      "Turns product specs into live, editable full-stack apps synced bidirectionally with GitHub repositories.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.0,
    tags: ["no-code", "fullstack", "react", "supabase"],
    iconBg: "bg-[#E11D48]",
    iconText: "LV",
    isTrending: true,
    strengths: [
      "Two-way GitHub sync lets developers take over clean React code anytime.",
      "Built-in deployment and visual edit selection.",
    ],
    limitation: "Complex custom backends still benefit from direct local IDE refinement.",
  },
  {
    slug: "replit",
    name: "Replit Agent",
    domain: "replit.com",
    url: "https://replit.com",
    subcategory: "AI Coding & Agents",
    tagline:
      "Cloud IDE with an autonomous software agent that plans, installs packages, sets up databases, and deploys apps.",
    description:
      "Browser-first development environment combining instant cloud containers, hosting, and autonomous build agents.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 8.9,
    tags: ["cloud-ide", "agents", "deployment"],
    iconBg: "bg-[#F97316]",
    iconText: "RP",
    strengths: [
      "Zero local setup—provisions runtime, database, and URL in minutes.",
      "Collaborative multiplayer coding right in the browser.",
    ],
    limitation: "Always-on deployments and heavy agent compute consume paid credits.",
  },
  {
    slug: "windsurf",
    name: "Windsurf",
    domain: "windsurf.com",
    url: "https://windsurf.com",
    subcategory: "AI Coding & Agents",
    tagline:
      "Agentic AI code editor featuring Cascade for deep codebase indexing, terminal execution, and multi-file edits.",
    description:
      "Dedicated AI-native IDE designed around real-time developer flow, automated context retrieval, and inline previews.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["macOS", "Windows", "Linux"],
    curatorScore: 9.1,
    tags: ["ide", "coding-agent", "autocomplete"],
    iconBg: "bg-[#0F766E]",
    iconText: "WS",
    strengths: [
      "Cascade agent tracks edits and terminal output automatically.",
      "Generous free tier with fast tab autocomplete.",
    ],
    limitation: "Requires switching to or syncing extensions from VS Code.",
  },

  // 3. AI Image & Design
  {
    slug: "ideogram",
    name: "Ideogram",
    domain: "ideogram.ai",
    url: "https://ideogram.ai",
    subcategory: "AI Image & Design",
    tagline:
      "AI image generator renowned for crisp typography, posters, logos, and clean layout rendering.",
    description:
      "Excels at rendering legible text inside generated graphics, brand concepts, stickers, and editorial illustrations.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS"],
    curatorScore: 9.1,
    tags: ["image-generation", "typography", "logos"],
    iconBg: "bg-[#18181B]",
    iconText: "ID",
    isTrending: true,
    strengths: [
      "Industry-leading accuracy on embedded text and poster typography.",
      "Clean Canvas editor for remixing and extending compositions.",
    ],
    limitation: "Free generations are queued and publicly visible by default.",
  },
  {
    slug: "flux-bfl",
    name: "Black Forest Labs (FLUX)",
    domain: "bfl.ai",
    url: "https://bfl.ai",
    subcategory: "AI Image & Design",
    tagline:
      "Open-weight and frontier image generation models delivering photorealism, anatomy accuracy, and prompt adherence.",
    description:
      "Creator of the FLUX.1 family (Schnell, Dev, Pro) used across local workflows like ComfyUI and cloud playgrounds.",
    pricingModel: "Open Source",
    pricingBadge: "Open Weights + API",
    platforms: ["Web", "Local GPU", "API"],
    curatorScore: 9.4,
    tags: ["open-weights", "image-generation", "flux"],
    iconBg: "bg-[#0F172A]",
    iconText: "FX",
    isTrending: true,
    strengths: [
      "FLUX.1 Schnell runs locally under Apache 2.0 with sharp prompt fidelity.",
      "Fine-grained control when paired with LoRAs and ComfyUI.",
    ],
    limitation: "Local weights require substantial VRAM (12GB+ recommended).",
  },
  {
    slug: "leonardo-ai",
    name: "Leonardo.Ai",
    domain: "leonardo.ai",
    url: "https://leonardo.ai",
    subcategory: "AI Image & Design",
    tagline:
      "Creative visual suite for game assets, concept art, consistent character sheets, and real-time canvas painting.",
    description:
      "All-in-one visual generation studio offering custom model training, Phoenix fine-tuning, and live canvas tools.",
    pricingModel: "Freemium",
    pricingBadge: "Daily Free Tokens",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 8.8,
    tags: ["game-art", "avatars", "image-editing"],
    iconBg: "bg-[#6D28D9]",
    iconText: "LN",
    strengths: [
      "Daily free token refresh makes experimentation accessible.",
      "Dedicated asset, texture, and character-consistency presets.",
    ],
    limitation: "Interface packs many advanced controls that take time to learn.",
  },
  {
    slug: "recraft",
    name: "Recraft",
    domain: "recraft.ai",
    url: "https://www.recraft.ai",
    subcategory: "AI Image & Design",
    tagline:
      "AI design tool capable of generating editable SVG vectors, cohesive icon sets, and brand-matched illustrations.",
    description:
      "Purpose-built for graphic designers needing scalable vector SVGs, consistent style sets, and mockup exports.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.2,
    tags: ["svg", "vector", "icons", "logos"],
    iconBg: "bg-[#2563EB]",
    iconText: "RC",
    strengths: [
      "Outputs true editable SVG vectors, not just flat PNG rasters.",
      "Locks consistent visual style across multi-icon brand sets.",
    ],
    limitation: "Commercial ownership of assets requires a paid subscription.",
  },

  // 4. AI Video Generation
  {
    slug: "runway",
    name: "Runway",
    domain: "runwayml.com",
    url: "https://runwayml.com",
    subcategory: "AI Video Generation",
    tagline:
      "Generative video studio powered by Gen-3 Alpha for text-to-video, camera motion control, and VFX rotoscoping.",
    description:
      "Flagship creative video suite combining generative clips, Act-One character performance, and browser video editing.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS"],
    curatorScore: 9.2,
    tags: ["text-to-video", "vfx", "video-editing"],
    iconBg: "bg-[#111827]",
    iconText: "RW",
    isTrending: true,
    strengths: [
      "Fine camera-pan, tilt, and motion-brush controls over video scenes.",
      "Includes non-generative pro tools like green-screen and inpainting.",
    ],
    limitation: "Free trial credits run out quickly during high-resolution renders.",
  },
  {
    slug: "luma-dream-machine",
    name: "Luma Dream Machine",
    domain: "lumalabs.ai",
    url: "https://lumalabs.ai/dream-machine",
    subcategory: "AI Video Generation",
    tagline:
      "Fast, physically coherent text-to-video and image-to-video generator with smooth keyframe interpolation.",
    description:
      "Generates fluid cinematic clips and keyframe transitions from reference images or descriptive motion prompts.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS"],
    curatorScore: 8.9,
    tags: ["video-generator", "keyframes", "3d"],
    iconBg: "bg-[#0284C7]",
    iconText: "LM",
    strengths: [
      "Start-and-end keyframe interpolation creates smooth transitions.",
      "Strong natural physics and camera continuity.",
    ],
    limitation: "Watermarks and higher throughput require paid tiers.",
  },
  {
    slug: "kling-ai",
    name: "Kling AI",
    domain: "klingai.com",
    url: "https://klingai.com",
    subcategory: "AI Video Generation",
    tagline:
      "High-definition AI video and motion synthesis studio supporting 1080p clips, lip-sync, and motion brush.",
    description:
      "Produces extended coherent video clips with realistic human motion, camera trajectories, and visual effects.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 8.8,
    tags: ["text-to-video", "image-to-video", "1080p"],
    iconBg: "bg-[#059669]",
    iconText: "KL",
    strengths: [
      "Longer clip durations with natural fluid dynamics.",
      "Built-in lip-sync and image-to-video animation tools.",
    ],
    limitation: "Free queue wait times can be long during peak traffic.",
  },
  {
    slug: "descript",
    name: "Descript",
    domain: "descript.com",
    url: "https://www.descript.com",
    subcategory: "AI Video Generation",
    tagline:
      "Edit video and podcasts as easily as editing a text document, with Studio Sound and automatic filler removal.",
    description:
      "Transcript-driven video and audio editor featuring AI eye-contact correction, green screen, and one-click clip cutting.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["macOS", "Windows", "Web"],
    curatorScore: 9.0,
    tags: ["video-editing", "transcription", "podcast"],
    iconBg: "bg-[#1D4ED8]",
    iconText: "DS",
    strengths: [
      "Delete 'ums', pauses, and retakes simply by editing the transcript.",
      "Studio Sound instantly cleans noisy room microphones.",
    ],
    limitation: "Exporting 4K without watermarks requires a paid creator tier.",
  },

  // 5. AI Audio & Music
  {
    slug: "suno",
    name: "Suno",
    domain: "suno.com",
    url: "https://suno.com",
    subcategory: "AI Audio & Music",
    tagline:
      "Full-song AI music generator composing vocals, lyrics, instrumentation, and radio-ready arrangements from text.",
    description:
      "Generates complete songs across virtually any genre with custom lyrics, vocal styles, and section extensions.",
    pricingModel: "Freemium",
    pricingBadge: "Daily Free Credits",
    platforms: ["Web", "iOS"],
    curatorScore: 9.1,
    tags: ["music", "vocals", "song-generator"],
    iconBg: "bg-[#18181B]",
    iconText: "SN",
    isTrending: true,
    strengths: [
      "Produces cohesive verses, choruses, and vocals in under a minute.",
      "Supports custom lyric structure tags like [Verse] and [Chorus].",
    ],
    limitation: "Commercial licensing of generated tracks requires a Pro or Premier plan.",
  },
  {
    slug: "udio",
    name: "Udio",
    domain: "udio.com",
    url: "https://www.udio.com",
    subcategory: "AI Audio & Music",
    tagline:
      "High-fidelity AI music studio with stem exports, audio inpainting, and fine-grained genre/era prompt control.",
    description:
      "Built for musicians and creators seeking rich acoustic texture, remixing controls, and downloadable audio stems.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 8.9,
    tags: ["music", "stems", "audio-generation"],
    iconBg: "bg-[#DB2777]",
    iconText: "UD",
    strengths: [
      "Detailed acoustic separation and clean vocal phrasing.",
      "Allows extending tracks forward or backward and regenerating sections.",
    ],
    limitation: "Complex multi-section arrangements take several iterations.",
  },

  // 6. AI Productivity & Docs
  {
    slug: "gamma",
    name: "Gamma",
    domain: "gamma.app",
    url: "https://gamma.app",
    subcategory: "AI Productivity & Docs",
    tagline:
      "Create polished presentations, pitch decks, and interactive web docs from an outline or pasted notes in seconds.",
    description:
      "Replaces manual slide formatting with responsive card layouts, AI-generated themes, and clean PDF/PPTX export.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.2,
    tags: ["presentations", "slides", "docs"],
    iconBg: "bg-[#4F46E5]",
    iconText: "GM",
    isTrending: true,
    strengths: [
      "Generates clean, visually balanced slide decks without rigid boxes.",
      "Exports directly to PowerPoint, Google Slides, or PDF.",
    ],
    limitation: "Removing the Gamma badge on exports requires a Plus plan.",
  },
  {
    slug: "notebooklm",
    name: "NotebookLM",
    domain: "notebooklm.google.com",
    url: "https://notebooklm.google.com",
    subcategory: "AI Productivity & Docs",
    tagline:
      "Source-grounded AI research notebook that turns PDFs, docs, and links into cited Q&A and Audio Overviews.",
    description:
      "Upload study guides, contracts, or papers and query strictly across your sources with inline citation jumps.",
    pricingModel: "Free",
    pricingBadge: "Free",
    platforms: ["Web"],
    curatorScore: 9.5,
    tags: ["research", "pdf-rag", "study-guide", "audio-overview"],
    iconBg: "bg-[#0D9488]",
    iconText: "NB",
    isTrending: true,
    strengths: [
      "Answers stay grounded in your uploaded documents with clickable citations.",
      "Generates conversational two-host Audio Overviews from any notebook.",
    ],
    limitation: "Requires a Google account and internet connection.",
  },
  {
    slug: "granola",
    name: "Granola",
    domain: "granola.ai",
    url: "https://www.granola.ai",
    subcategory: "AI Productivity & Docs",
    tagline:
      "Bot-free AI notepad that transcribes your meeting audio locally and merges it with your rough bullet notes.",
    description:
      "Enhances your own shorthand meeting notes with structured context from system audio—without joining calls as an intrusive bot.",
    pricingModel: "Freemium",
    pricingBadge: "Free Trial + Pro",
    platforms: ["macOS", "iOS", "Windows"],
    curatorScore: 9.1,
    tags: ["meeting-notes", "transcription", "productivity"],
    iconBg: "bg-[#15803D]",
    iconText: "GR",
    strengths: [
      "Zero awkward recording bot joining Zoom or Google Meet calls.",
      "Preserves what you actually cared about by anchoring to your notes.",
    ],
    limitation: "Unlimited meetings require a monthly subscription.",
  },

  // 7. Automation & Workflows
  {
    slug: "n8n",
    name: "n8n",
    domain: "n8n.io",
    url: "https://n8n.io",
    subcategory: "Automation & Workflows",
    tagline:
      "Source-available workflow automation and AI agent builder with 400+ integrations and self-hosting support.",
    description:
      "Visual node-based automation platform allowing JavaScript/Python code nodes, LangChain AI agents, and local self-hosting.",
    pricingModel: "Open Source",
    pricingBadge: "Self-Host Free • Cloud",
    platforms: ["Web", "Docker", "Self-Hosted"],
    curatorScore: 9.5,
    tags: ["automation", "ai-agents", "self-hosted", "webhooks"],
    iconBg: "bg-[#EA4B71]",
    iconText: "n8n",
    isTrending: true,
    zeroTrackers: true,
    strengths: [
      "Self-hostable via Docker with full control over sensitive data.",
      "Native AI agent nodes with memory, tools, and custom JS/Python.",
    ],
    limitation: "Self-hosting requires managing your own server and backups.",
  },
  {
    slug: "make",
    name: "Make",
    domain: "make.com",
    url: "https://www.make.com",
    subcategory: "Automation & Workflows",
    tagline:
      "Visual drag-and-drop workflow builder connecting thousands of apps, webhooks, and AI models with branching logic.",
    description:
      "Powerful no-code automation canvas supporting routers, iterators, error handlers, and OpenAI/Anthropic modules.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.0,
    tags: ["no-code", "automation", "integrations"],
    iconBg: "bg-[#6D28D9]",
    iconText: "MK",
    strengths: [
      "Visual scenario builder makes complex branching and JSON mapping clear.",
      "Generous free tier for personal automations.",
    ],
    limitation: "High-frequency webhook scenarios consume operations quickly.",
  },
  {
    slug: "zapier",
    name: "Zapier",
    domain: "zapier.com",
    url: "https://zapier.com",
    subcategory: "Automation & Workflows",
    tagline:
      "The largest no-code app automation directory connecting 7,000+ SaaS tools with AI Agents and Interfaces.",
    description:
      "Automate repetitive tasks across email, CRM, Slack, and AI chatbots with natural-language Zap generation.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 8.8,
    tags: ["automation", "saas", "ai-agents"],
    iconBg: "bg-[#FF4F00]",
    iconText: "ZP",
    strengths: [
      "Unmatched library of 7,000+ prebuilt SaaS integrations.",
      "Includes Tables, Interfaces, and AI Agent builders in one suite.",
    ],
    limitation: "Multi-step Zaps and premium app connectors can get pricey at scale.",
  },

  // 8. AI Education & Research
  {
    slug: "elicit",
    name: "Elicit",
    domain: "elicit.com",
    url: "https://elicit.com",
    subcategory: "AI Education & Research",
    tagline:
      "AI research assistant that automates literature reviews, extracts paper tables, and synthesizes academic findings.",
    description:
      "Searches over 125M academic papers to build structured comparison matrices with verifiable claims and methodology notes.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.2,
    tags: ["research", "academic", "papers", "literature-review"],
    iconBg: "bg-[#0F766E]",
    iconText: "EL",
    strengths: [
      "Extracts sample sizes, interventions, and outcomes into clean CSV/tables.",
      "Links every extracted cell directly to the source paper quote.",
    ],
    limitation: "Deep batch PDF extractions consume paid monthly credits.",
  },
  {
    slug: "consensus",
    name: "Consensus",
    domain: "consensus.app",
    url: "https://consensus.app",
    subcategory: "AI Education & Research",
    tagline:
      "Evidence-based AI search engine that extracts findings strictly from peer-reviewed scientific publications.",
    description:
      "Computes a Consensus Meter showing how peer-reviewed studies split on empirical research questions.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 9.1,
    tags: ["science", "peer-reviewed", "academic-search"],
    iconBg: "bg-[#2563EB]",
    iconText: "CN",
    strengths: [
      "Consensus Meter visualizes agreement across clinical and scientific studies.",
      "Zero hallucinated citations—only indexes verified academic papers.",
    ],
    limitation: "Limited outside empirical scientific/medical literature.",
  },
  {
    slug: "wolfram-alpha",
    name: "Wolfram|Alpha",
    domain: "wolframalpha.com",
    url: "https://www.wolframalpha.com",
    subcategory: "AI Education & Research",
    tagline:
      "Computational knowledge engine solving symbolic math, calculus, physics, chemistry, and structured data queries.",
    description:
      "Deterministic symbolic math and curated scientific knowledge engine with step-by-step derivations.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 9.3,
    tags: ["math", "science", "symbolic-computation"],
    iconBg: "bg-[#EA580C]",
    iconText: "Wα",
    strengths: [
      "Deterministic symbolic computation rather than probabilistic guessing.",
      "Indispensable for calculus, linear algebra, and unit conversions.",
    ],
    limitation: "Step-by-step solution breakdowns require Wolfram|Alpha Pro.",
  },

  // 9. AI Marketing & SEO
  {
    slug: "semrush",
    name: "Semrush",
    domain: "semrush.com",
    url: "https://www.semrush.com",
    subcategory: "AI Marketing & SEO",
    tagline:
      "Comprehensive SEO, keyword intelligence, competitor traffic, and AI visibility analytics suite.",
    description:
      "Tracks organic rankings, backlink health, AI search visibility, and content optimization opportunities.",
    pricingModel: "Commercial",
    pricingBadge: "Free Trial • Paid",
    platforms: ["Web"],
    curatorScore: 8.9,
    tags: ["seo", "marketing", "keyword-research"],
    iconBg: "bg-[#FF642D]",
    iconText: "SR",
    strengths: [
      "Deep keyword difficulty, site audit, and competitor gap metrics.",
      "Includes AI writing and SEO content brief templates.",
    ],
    limitation: "Full datasets carry an agency-level monthly price.",
  },
  {
    slug: "ahrefs",
    name: "Ahrefs",
    domain: "ahrefs.com",
    url: "https://ahrefs.com",
    subcategory: "AI Marketing & SEO",
    tagline:
      "Industry-standard backlink index, site explorer, and free Webmaster Tools for technical SEO audits.",
    description:
      "Crawls billions of pages to reveal linking domains, organic traffic keywords, and site health issues.",
    pricingModel: "Commercial",
    pricingBadge: "Free Webmaster • Paid",
    platforms: ["Web"],
    curatorScore: 9.1,
    tags: ["seo", "backlinks", "site-audit"],
    iconBg: "bg-[#1D4ED8]",
    iconText: "AH",
    strengths: [
      "Ahrefs Webmaster Tools is free for verifying and auditing your own domains.",
      "Highly accurate backlink discovery and broken-link checks.",
    ],
    limitation: "Competitor explorer plans are relatively expensive for solo sites.",
  },
  {
    slug: "predis-ai",
    name: "Predis.ai",
    domain: "predis.ai",
    url: "https://predis.ai",
    subcategory: "AI Marketing & SEO",
    tagline:
      "AI social media studio generating branded carousels, short videos, ad creatives, and scheduled captions.",
    description:
      "Turns short product prompts into ready-to-publish Instagram, LinkedIn, and short-form social visuals.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "iOS", "Android"],
    curatorScore: 8.4,
    tags: ["social-media", "ads", "marketing"],
    iconBg: "bg-[#0D9488]",
    iconText: "PD",
    strengths: [
      "Generates multi-slide carousels and short videos in one workflow.",
      "Built-in post calendar and brand kit colors.",
    ],
    limitation: "Templates can look repetitive without manual copy edits.",
  },

  // 10. OSINT & Intelligence
  {
    slug: "urlscan",
    name: "urlscan.io",
    domain: "urlscan.io",
    url: "https://urlscan.io",
    subcategory: "OSINT & Intelligence",
    tagline:
      "Free sandbox scanner that inspects live website screenshots, DOM trees, network requests, TLS certs, and redirects.",
    description:
      "Essential defensive security and OSINT scanner for safely inspecting unknown links before opening them.",
    pricingModel: "Freemium",
    pricingBadge: "Free Public • Pro",
    platforms: ["Web", "API"],
    curatorScore: 9.5,
    tags: ["osint", "security", "url-scanner", "recon"],
    iconBg: "bg-[#0F766E]",
    iconText: "US",
    isTrending: true,
    strengths: [
      "Shows every third-party script, IP, ASN, and redirect chain safely.",
      "Generous free public scan quota and searchable history.",
    ],
    limitation: "Public scans are visible to everyone unless using a paid private tier.",
  },
  {
    slug: "epieos",
    name: "Epieos",
    domain: "epieos.com",
    url: "https://epieos.com",
    subcategory: "OSINT & Intelligence",
    tagline:
      "OSINT lookup engine for checking public digital footprints and linked services tied to an email or phone.",
    description:
      "Helps security analysts and individuals verify public account exposure without notifying the target.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web"],
    curatorScore: 8.7,
    tags: ["osint", "footprint", "investigation"],
    iconBg: "bg-[#1E293B]",
    iconText: "EP",
    strengths: [
      "Clean, fast interface for non-intrusive public footprint verification.",
      "Useful for self-auditing your own exposed online accounts.",
    ],
    limitation: "Deep automated batch lookups require paid credits.",
  },
  {
    slug: "shodan",
    name: "Shodan",
    domain: "shodan.io",
    url: "https://www.shodan.io",
    subcategory: "OSINT & Intelligence",
    tagline:
      "Search engine for internet-connected servers, open ports, SSL certificates, and exposed infrastructure.",
    description:
      "Security researchers and sysadmins use Shodan to audit exposed attack surfaces and verify firewall rules.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "CLI", "API"],
    curatorScore: 9.4,
    tags: ["osint", "cybersecurity", "infrastructure"],
    iconBg: "bg-[#B91C1C]",
    iconText: "SH",
    strengths: [
      "Unmatched historical banner, port, and certificate index.",
      "Essential for verifying your own organization's external exposure.",
    ],
    limitation: "Advanced filter queries and bulk exports require membership.",
  },
  {
    slug: "haveibeenpwned",
    name: "Have I Been Pwned",
    domain: "haveibeenpwned.com",
    url: "https://haveibeenpwned.com",
    subcategory: "OSINT & Intelligence",
    tagline:
      "Trusted breach intelligence service to check whether your email address or passwords appeared in known data leaks.",
    description:
      "Maintained by Troy Hunt, offering free breach alerts, k-anonymity password checks, and domain monitoring.",
    pricingModel: "Free",
    pricingBadge: "Free",
    platforms: ["Web", "API"],
    curatorScore: 9.8,
    tags: ["osint", "breach-check", "security", "privacy"],
    iconBg: "bg-[#1D4ED8]",
    iconText: "PW",
    zeroTrackers: true,
    strengths: [
      "100% free individual breach search and password k-anonymity check.",
      "Gold-standard reputation in defensive cybersecurity.",
    ],
    limitation: "Automated domain-wide API queries require an API key.",
  },
  {
    slug: "hunter-io",
    name: "Hunter.io",
    domain: "hunter.io",
    url: "https://hunter.io",
    subcategory: "OSINT & Intelligence",
    tagline:
      "Domain search and email verification utility surfacing publicly indexed business contact patterns and sources.",
    description:
      "Identifies official company email formats and cites the exact public web pages where addresses appeared.",
    pricingModel: "Freemium",
    pricingBadge: "Freemium",
    platforms: ["Web", "Chrome", "API"],
    curatorScore: 8.6,
    tags: ["osint", "email-verification", "domain-search"],
    iconBg: "bg-[#EA580C]",
    iconText: "HN",
    strengths: [
      "Shows public source URLs and verification confidence scores.",
      "Free monthly lookups for quick domain checks.",
    ],
    limitation: "Bulk domain verification requires a paid plan.",
  },
];

export const AI_CATALOG_WEBSITES: WebsiteItem[] = AI_SEEDS.map(makeAiTool);
