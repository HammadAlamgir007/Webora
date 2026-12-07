/**
 * Maps candidate metadata, tags, and descriptions into Siftly activities and category slugs.
 */
const KEYWORD_RULES = [
  {
    pattern:
      /\b(ai|llm|machine learning|neural network|gpt|diffusion|chatbot|osint|voice cloning|text-to-video|text-to-image|ai agent|artificial intelligence)\b/i,
    activities: ["coding"],
    categories: ["ai-machine-intelligence"],
  },
  {
    pattern:
      /\b(uptodown|f-droid|apkmirror|flathub|ninite|fosshub|alternativeto|apk|software download|app store|package manager|flatpak|winget|homebrew)\b/i,
    activities: ["coding"],
    categories: ["software-downloads"],
  },
  {
    pattern:
      /\b(developer tool|ide|github|programming language|software framework|compiler|open-source|code editor|web application|application software)\b/i,
    activities: ["coding"],
    categories: ["developer-tooling"],
  },
  {
    pattern:
      /\b(graphic design|typography|type foundry|svg|figma|photography|illustration|ui design|whiteboard|vector graphics|color palette|icon pack)\b/i,
    activities: ["fun"],
    categories: ["design-typography"],
  },
  {
    pattern:
      /\b(note-taking|task manager|project management|time tracking|calendar app|launcher|to-do|kanban|bookmark manager)\b/i,
    activities: ["documents"],
    categories: ["productivity-focus"],
  },
  {
    pattern:
      /\b(pdf|word processor|spreadsheet|markdown|latex|typesetting|office suite|document converter|form builder|newsletter platform)\b/i,
    activities: ["documents"],
    categories: ["documents-knowledge"],
  },
  {
    pattern:
      /\b(unit converter|calculator|json formatter|image compressor|regex tester|file converter|thesaurus|dictionary|speed test|timezone|web archive)\b/i,
    activities: ["documents"],
    categories: ["everyday-micro-utilities"],
  },
  {
    pattern:
      /\b(video streaming service|music streaming service|online video platform|podcast|screen recorder|cinema|movie streaming|audio editor|video editor)\b/i,
    activities: ["streaming", "movies"],
    categories: ["media-video-production"],
  },
  {
    pattern:
      /\b(ebook|digital library|open library|online course|university|academic journal|openalex|mooc|interactive science|coding practice|encyclopedia)\b/i,
    activities: ["learning"],
    categories: ["education-learning"],
  },
  {
    pattern: /\b(accounting|invoicing|financial service|tax software|billing platform|web analytics|crm|budgeting)\b/i,
    activities: ["documents"],
    categories: ["business-ledger"],
  },
  {
    pattern: /\b(privacy|cybersecurity|vpn|password manager|encryption|tor browser|private search|ad blocker|dns privacy)\b/i,
    activities: ["privacy"],
    categories: ["privacy-encryption"],
  },
  {
    pattern: /\b(online marketplace|online shop|online store|online bookshop|ecommerce|e-commerce|price tracker|digital storefront)\b/i,
    activities: ["shopping"],
    categories: ["shopping-commerce"],
  },
  {
    pattern: /\b(online game|browser game|video game|esports|chess|puzzle game)\b/i,
    activities: ["games"],
    categories: ["news-games-sports"],
  },
  {
    pattern: /\b(sports news|football league|cricket|basketball|tennis|olympic|news agency|daily newspaper|news website|travel guide|weather radar|live score)\b/i,
    activities: ["fun"],
    categories: ["news-games-sports"],
  },
  { pattern: /\b(anime|manga)\b/i, activities: ["anime"], categories: ["media-video-production"] },
];

const PROFESSION_RULES = [
  { pattern: /\b(seo|keyword research|backlink|serp|search console|structured data|schema markup|rank track)\b/i, professions: ["seo-specialists", "digital-marketers"], useCase: "seo & search visibility" },
  { pattern: /\b(medical|clinical|pubmed|biomedical|radiology|drug interaction|pharmacology|hospital|mdcalc|cochrane)\b/i, professions: ["doctors-healthcare", "researchers"], useCase: "clinical & medical research" },
  { pattern: /\b(daw|audio workstation|beatmaking|music distribution|spotify for artists|mastering|synth|music production|loops|samples)\b/i, professions: ["musicians"], useCase: "music production & distribution" },
  { pattern: /\b(video edit|subtitles|transcription|background removal|photo edit|pdf edit|retouching|color grading)\b/i, professions: ["editors-creators"], useCase: "media & document editing" },
  { pattern: /\b(ide|git|code hosting|compiler|api client|developer tool|database|deploy|next\.?js|debugging)\b/i, professions: ["developers"], useCase: "software engineering" },
  { pattern: /\b(cybersecurity|owasp|pentest|vulnerability|breach check|ctf|threat|vpn|encryption)\b/i, professions: ["cybersecurity"], useCase: "security analysis & training" },
  { pattern: /\b(wirefram|prototyp|ui design|design system|figma|dribbble)\b/i, professions: ["ui-ux-designers"], useCase: "interface & UX design" },
  { pattern: /\b(grammar|readability|proofread|blog publishing|copywriting)\b/i, professions: ["writers-authors"], useCase: "writing & editing" },
  { pattern: /\b(email marketing|newsletter|crm|social media scheduling)\b/i, professions: ["digital-marketers"], useCase: "marketing campaigns" },
  { pattern: /\b(raw photo|photography|stock photo)\b/i, professions: ["photographers"], useCase: "photography workflow" },
  { pattern: /\b(citation|academic paper|journal|bibliograph|scholar|openalex)\b/i, professions: ["researchers"], useCase: "academic research" },
  { pattern: /\b(classroom|quiz|lesson|curriculum|flashcard)\b/i, professions: ["teachers-educators"], useCase: "teaching & instruction" },
  { pattern: /\b(accounting|invoicing|bookkeeping|payroll|ledger)\b/i, professions: ["accountants-finance"], useCase: "accounting & finance" },
  { pattern: /\b(legal|court opinion|statute|docket|contract|e-sign)\b/i, professions: ["lawyers-legal"], useCase: "legal research & contracts" },
  { pattern: /\b(cad|3d model|architecture|blueprint|blender|sketchup)\b/i, professions: ["architects-engineers"], useCase: "CAD & 3D engineering" },
  { pattern: /\b(freelance|client portfolio|contract escrow)\b/i, professions: ["freelancers"], useCase: "freelance operations" },
  { pattern: /\b(podcast|rss feed|remote recording)\b/i, professions: ["podcasters"], useCase: "podcast production" },
  { pattern: /\b(translation|localization|cat tool|terminology)\b/i, professions: ["translators"], useCase: "translation & localization" },
  { pattern: /\b(ecommerce|e-commerce|online store|shopify|woocommerce|storefront)\b/i, professions: ["ecommerce-sellers"], useCase: "online storefront operations" },
];

const DEV_CATEGORY_RULES = [
  { pattern: /\b(ide|code editor|vscode|intellij|pycharm|xcode|eclipse|neovim|cursor|zed)\b/i, devCategories: ["code-editors-ides"] },
  { pattern: /\b(react|next\.?js|vue|angular|svelte|tailwind|css|wcag|accessibility|mdn|w3c validator)\b/i, devCategories: ["frontend-development"] },
  { pattern: /\b(spring boot|quarkus|node\.?js|nestjs|fastapi|django|flask|laravel|asp\.net|golang|rust|grpc|rabbitmq|kafka|redis|kong|traefik|keycloak)\b/i, devCategories: ["backend-development"] },
  { pattern: /\b(postman|insomnia|bruno|hoppscotch|openapi|swagger|mockoon|wiremock|graphql|websocket|soapui|rest api|api client)\b/i, devCategories: ["api-development"] },
  { pattern: /\b(postgres(?:ql)?|mysql|sql server|mongodb|cassandra|dbeaver|pgadmin|datagrip|supabase|neon|planetscale|flyway|liquibase|er diagram|database|sql)\b/i, devCategories: ["databases-data"] },
  { pattern: /\b(json|xml|yaml|jwt|base64|regex|crontab|curlconverter|diffchecker|svgomg|uuid)\b/i, devCategories: ["developer-utilities"] },
  { pattern: /\b(uptime|ssl|tls|dns|mxtoolbox|httpstatus|securityheaders|observatory|gtmetrix|pagespeed|lighthouse|wappalyzer|builtwith)\b/i, devCategories: ["website-health-diagnostics"] },
  { pattern: /\b(android studio|xcode|flutter|react native|expo|ionic|kotlin multiplatform|appium|maestro)\b/i, devCategories: ["mobile-development"] },
  { pattern: /\b(npm|maven|pypi|nuget|crates\.io|pkg\.go\.dev|openapi generator|sdk|apis\.guru)\b/i, devCategories: ["sdks-libraries"] },
  { pattern: /\b(playwright|selenium|cypress|junit|jest|pytest|jmeter|k6|locust|percy|chromatic|sonarqube)\b/i, devCategories: ["testing-qa"] },
  { pattern: /\b(aws|azure|google cloud|vercel|netlify|render|serverless)\b/i, devCategories: ["cloud-deployment"] },
  { pattern: /\b(sentry|bugsnag|datadog|new relic|grafana|prometheus|opentelemetry|jaeger)\b/i, devCategories: ["monitoring-observability"] },
  { pattern: /\b(snyk|trivy|owasp|zap|vault|infisical|osv|cve|sbom|sast|dast)\b/i, devCategories: ["security-tools"] },
  { pattern: /\b(git hosting|github|gitlab|bitbucket|pull request)\b/i, devCategories: ["version-control"] },
  { pattern: /\b(docker|podman|kubernetes|helm|terraform|opentofu|ansible|jenkins|circleci|github actions|ci\/cd)\b/i, devCategories: ["devops-automation"] },
];

export function classifyCandidate(candidate) {
  const haystack = [
    candidate.name,
    candidate.description,
    ...(candidate.tags ?? []),
    ...(candidate.categories ?? []),
  ]
    .filter(Boolean)
    .join(" ");

  const activities = new Set(candidate.activities ?? []);
  const categories = new Set(candidate.categories ?? []);
  const professions = new Set(candidate.professions ?? []);
  const useCases = new Set(candidate.useCases ?? []);
  const devCategories = new Set(candidate.devCategories ?? []);

  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(haystack)) {
      for (const a of rule.activities) activities.add(a);
      for (const c of rule.categories) categories.add(c);
    }
  }

  for (const pRule of PROFESSION_RULES) {
    if (pRule.pattern.test(haystack)) {
      for (const p of pRule.professions) professions.add(p);
      useCases.add(pRule.useCase);
    }
  }

  for (const dRule of DEV_CATEGORY_RULES) {
    if (dRule.pattern.test(haystack)) {
      for (const dc of dRule.devCategories) devCategories.add(dc);
    }
  }

  const signalCount = categories.size + professions.size + devCategories.size + (candidate.rank ? 1 : 0);
  const confidenceScore = Math.min(1, Number((0.45 + signalCount * 0.1).toFixed(2)));

  return {
    ...candidate,
    activities: [...activities],
    categories: [...categories],
    devCategories: [...devCategories],
    professions: [...professions],
    useCases: [...useCases],
    websiteStatus: candidate.websiteStatus ?? "candidate",
    verificationMethod: candidate.verificationMethod ?? "automated-taxonomy-match",
    confidenceScore,
  };
}
