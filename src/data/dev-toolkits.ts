import type { WebsiteItem } from "./webora-data";

export type DevCategorySlug =
  | "code-editors-ides"
  | "frontend-development"
  | "backend-development"
  | "api-development"
  | "databases-data"
  | "developer-utilities"
  | "website-health-diagnostics"
  | "mobile-development"
  | "sdks-libraries"
  | "testing-qa"
  | "cloud-deployment"
  | "monitoring-observability"
  | "security-tools"
  | "version-control"
  | "devops-automation";

export interface DevSubcategorySpec {
  name: string;
  description: string;
}

export interface DevTaskPrompt {
  label: string;
  query: string;
  summary: string;
  devCategorySlug: DevCategorySlug;
  recommendedSlugs: string[];
  utilityToolId?: string;
}

export interface DevCategory {
  slug: DevCategorySlug;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  sdlcStage: "Plan & Code" | "Build & Data" | "Test & Diagnose" | "Ship & Operate";
  phase: 1 | 2 | 3 | 4;
  iconKey: string;
  accentBg: string;
  accentText: string;
  securityNote?: string;
  subcategories: DevSubcategorySpec[];
  tasks: string[];
}

export const DEV_CATEGORIES: DevCategory[] = [
  // ── Phase 1: Core Everyday Developer Stack ──────────────────────────────
  {
    slug: "code-editors-ides",
    name: "Code Editors & IDEs",
    shortTitle: "Editors & IDEs",
    tagline: "General editors, AI coding IDEs, Java/Python/C++ IDEs, browser sandboxes, and SQL GUIs.",
    description:
      "Organized by language ecosystem and workflow — separating general code editors, AI-native environments, Java, Python, C/C++, browser IDEs, cloud workspaces, and SQL clients.",
    sdlcStage: "Plan & Code",
    phase: 1,
    iconKey: "code",
    accentBg: "bg-slate-100",
    accentText: "text-[#1D1D1F]",
    subcategories: [
      { name: "General Code Editors", description: "Fast multi-language editors built for extensions and keyboard workflows." },
      { name: "AI Coding Environments", description: "Agentic IDEs and AI pair programmers with workspace context." },
      { name: "Java IDEs", description: "Enterprise JDK toolchains, refactoring, Maven/Gradle integration, and debuggers." },
      { name: "Python IDEs", description: "Virtualenv-aware Python and scientific computing workbenches." },
      { name: "C/C++ IDEs", description: "Native compilers, memory profilers, and systems development environments." },
      { name: "Web IDEs", description: "Instant browser workspaces for frontend previews and full-stack prototyping." },
      { name: "Cloud Development Environments", description: "Containerized ephemeral devboxes pre-configured from Git repos." },
      { name: "SQL IDEs", description: "Database explorers, schema inspectors, and query consoles." },
    ],
    tasks: [
      "Debug Java or Spring Boot code",
      "Run code in browser without local setup",
      "Edit code with AI agentic assistance",
      "Query PostgreSQL or MySQL with a visual client",
    ],
  },
  {
    slug: "frontend-development",
    name: "Frontend & Website Development",
    shortTitle: "Frontend & Web",
    tagline: "Frameworks, CSS systems, UI components, DevTools, validators, accessibility, and speed.",
    description:
      "Everything required to build, style, validate, inspect accessibility, test responsive breakpoints, and optimize web interfaces.",
    sdlcStage: "Build & Data",
    phase: 1,
    iconKey: "layout",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-700",
    subcategories: [
      { name: "Frontend Frameworks", description: "Component architectures and SSR/SSG web application frameworks." },
      { name: "CSS Frameworks", description: "Utility classes and responsive layout foundations." },
      { name: "Component Libraries", description: "Accessible UI primitives, tables, and design-system building blocks." },
      { name: "Website Builders", description: "Visual canvas and CMS platforms for production web publishing." },
      { name: "Browser Developer Tools", description: "Built-in DOM, network, performance, and storage inspectors." },
      { name: "CSS Generators", description: "Visual builders for gradients, CSS Grid tracks, and keyframe animations." },
      { name: "Browser Compatibility", description: "Feature support matrices and authoritative web standards documentation." },
      { name: "Accessibility", description: "WCAG contrast checkers, screen-reader tree audits, and ARIA validators." },
      { name: "HTML Validation", description: "Standards-compliant markup, SVG, and structured schema checking." },
      { name: "Web Performance", description: "Core Web Vitals measurement and bundle speed diagnostics." },
      { name: "Responsive Testing", description: "Side-by-side viewport emulators and real device browser labs." },
    ],
    tasks: [
      "Build an accessible React or Next.js UI",
      "Check browser CSS & JS API support",
      "Audit WCAG accessibility errors",
      "Test responsive viewports and Core Web Vitals",
    ],
  },
  {
    slug: "backend-development",
    name: "Backend Development",
    shortTitle: "Backend",
    tagline: "Java/Spring, Node.js, Python, Go, Rust, .NET, PHP, auth, queues, Redis, and API gateways.",
    description:
      "Server-side frameworks, auth identity layers, async message brokers, caches, and reverse proxies organized across runtime ecosystems.",
    sdlcStage: "Build & Data",
    phase: 1,
    iconKey: "server",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-800",
    subcategories: [
      { name: "Java Development", description: "JVM enterprise frameworks, cloud-native microservices, and native GraalVM stacks." },
      { name: "Node.js Development", description: "TypeScript and JavaScript server runtimes and modular frameworks." },
      { name: "Python Backend", description: "Typed OpenAPI endpoints, batteries-included web apps, and microframeworks." },
      { name: ".NET Backend", description: "Cross-platform C# web APIs and high-throughput Kestrel services." },
      { name: "PHP Backend", description: "Full-featured MVC frameworks and composer-based web APIs." },
      { name: "Go Backend", description: "Compiled concurrency runtimes and lightweight HTTP routers." },
      { name: "Rust Backend", description: "Zero-cost memory-safe HTTP servers and async services." },
      { name: "API Frameworks", description: "Typed RPC, GraphQL schemas, and binary service contracts." },
      { name: "Authentication", description: "OAuth2, OIDC, SSO providers, and self-hosted identity servers." },
      { name: "Background Jobs", description: "Durable workflow orchestration, AMQP brokers, and event streaming." },
      { name: "Caching", description: "In-memory key-value stores for sessions, rate limits, and pub/sub." },
      { name: "API Gateways", description: "Traffic routing, TLS termination, rate limiting, and ingress control." },
    ],
    tasks: [
      "Build a Spring Boot or FastAPI REST API",
      "Add OAuth2 / OIDC authentication",
      "Configure async queues or durable workflows",
      "Deploy a Redis/Valkey cache or API gateway",
    ],
  },
  {
    slug: "api-development",
    name: "API Development & Testing",
    shortTitle: "APIs & Testing",
    tagline: "API clients, OpenAPI specs, docs, mock servers, contract testing, GraphQL, WebSockets, and k6.",
    description:
      "Distinct tools for sending API requests, documenting OpenAPI/AsyncAPI contracts, mocking backends, running automated suites, and load testing.",
    sdlcStage: "Test & Diagnose",
    phase: 1,
    iconKey: "webhook",
    accentBg: "bg-[#CCFBF1]",
    accentText: "text-[#0F766E]",
    subcategories: [
      { name: "API Clients", description: "Desktop and Git-friendly GUI clients for HTTP, GraphQL, and gRPC." },
      { name: "API Documentation", description: "Interactive OpenAPI explorers and developer portal generators." },
      { name: "API Specification", description: "Open-standard schema specs for synchronous HTTP and event-driven APIs." },
      { name: "API Mocking", description: "Local and HTTP stub servers so frontend/QA teams can test independently." },
      { name: "API Automation", description: "Code-first REST/BDD verification suites for CI pipelines." },
      { name: "API Load Testing", description: "Scriptable concurrency and stress testing tools for throughput limits." },
      { name: "Contract Testing", description: "Consumer-driven schema checks preventing breaking API changes." },
      { name: "SOAP Testing", description: "WSDL and enterprise XML web service verification suites." },
      { name: "GraphQL Testing", description: "Schema introspection IDEs and federated query sandboxes." },
      { name: "WebSocket Testing", description: "Bidirectional frame inspectors for real-time sockets and SSE." },
    ],
    tasks: [
      "Test a REST API",
      "Generate interactive OpenAPI documentation",
      "Run a local mock API server",
      "Load test an API endpoint",
    ],
  },
  {
    slug: "databases-data",
    name: "Databases & Data",
    shortTitle: "Databases",
    tagline: "PostgreSQL, MySQL, MongoDB, SQL clients, serverless Postgres, ER diagrams, and migrations.",
    description:
      "Relational and NoSQL engines, desktop database IDEs, hosted Postgres branches, ERD diagrammers, browser SQL sandboxes, and schema migration tools.",
    sdlcStage: "Build & Data",
    phase: 1,
    iconKey: "database",
    accentBg: "bg-sky-50",
    accentText: "text-sky-800",
    subcategories: [
      { name: "SQL Databases", description: "ACID relational engines and transactional data warehouses." },
      { name: "NoSQL Databases", description: "Document stores and horizontally scalable wide-column clusters." },
      { name: "Database Management", description: "Desktop SQL GUIs, Redis explorers, and schema inspectors." },
      { name: "Database Hosting", description: "Managed Postgres, MySQL, and edge-ready serverless branches." },
      { name: "Redis Management", description: "Key inspection, memory profiling, and stream viewers." },
      { name: "Database Schema Design", description: "Visual entity-relationship modeling with SQL DDL export." },
      { name: "SQL Playgrounds", description: "Zero-install browser sandboxes for testing SQL queries and joins." },
      { name: "Database Migration", description: "Deterministic versioned SQL schema rollouts and changelogs." },
      { name: "Message & Event Streaming", description: "High-throughput event logs and message brokers." },
    ],
    tasks: [
      "Design a database ER diagram",
      "Run SQL queries online without installing a server",
      "Connect a GUI client to PostgreSQL or Redis",
      "Automate database schema migrations",
    ],
  },
  {
    slug: "developer-utilities",
    name: "Developer Utilities & Parsers",
    shortTitle: "Dev Utilities",
    tagline: "JSON, XML, YAML, JWT, regex, SQL formatting, Base64, diffing, cron, cURL, and SVG tools.",
    description:
      "Curated browser parsers plus Webora's own local zero-upload utilities for JSON, JWT inspection, regex testing, Base64, UUIDs, timestamps, and cURL.",
    sdlcStage: "Plan & Code",
    phase: 1,
    iconKey: "wrench",
    accentBg: "bg-amber-50",
    accentText: "text-amber-800",
    securityNote:
      "Use Webora's built-in client-side utilities at /utilities for sensitive payloads. Never paste production JWTs, API keys, or private customer data into third-party websites.",
    subcategories: [
      { name: "JSON Formatter & Validator", description: "Pretty-print, minify, validate syntax, and inspect schemas." },
      { name: "XML & YAML Formatting", description: "Lint config files, Kubernetes manifests, and XSD documents." },
      { name: "JWT & Encoding", description: "Decode claims headers locally and transform Base64 or URL strings." },
      { name: "Regex & Diff Tools", description: "Debug regular expressions with capture groups and text comparisons." },
      { name: "SQL & Code Playgrounds", description: "Format SQL queries cleanly and prototype HTML/CSS/JS live." },
      { name: "UUID, Cron & cURL Tools", description: "Generate UUIDv4s, explain cron schedules, and convert cURL commands." },
      { name: "HTTP & Mock Data Helpers", description: "Reference HTTP status codes, optimize SVGs, and mock JSON datasets." },
    ],
    tasks: [
      "Format and validate JSON locally",
      "Decode a JWT token safely in browser",
      "Test a regex expression with capture groups",
      "Convert a cURL command to fetch or Python",
    ],
  },

  // ── Phase 2: Website Health & Infrastructure Diagnostics ────────────────
  {
    slug: "website-health-diagnostics",
    name: "Website Health & Diagnostics",
    shortTitle: "Site Diagnostics",
    tagline: "Uptime alerts, SSL/TLS inspection, DNS lookup, HTTP security headers, speed, and tracing.",
    description:
      "Task-driven diagnostics helping engineers troubleshoot why a site is down, slow, insecure, misconfigured in DNS, or throwing server exceptions.",
    sdlcStage: "Test & Diagnose",
    phase: 2,
    iconKey: "activity",
    accentBg: "bg-teal-50",
    accentText: "text-teal-800",
    securityNote:
      "External diagnostic tools: clicking any listing opens the vendor's official website. Webora catalogs and compares diagnostic services rather than running live server or SSL probes itself.",
    subcategories: [
      { name: "Website Uptime", description: "Global synthetic checks, heartbeat alerts, and status pages." },
      { name: "HTTP Response Checker", description: "Redirect chain inspection, status codes, and response timings." },
      { name: "SSL Certificate Checker", description: "TLS cipher suites, certificate chains, and CT log transparency." },
      { name: "DNS Lookup", description: "A/AAAA/MX/TXT/SPF/DMARC diagnostics and mail server checks." },
      { name: "DNS Propagation", description: "Multi-region DNS resolver convergence across continents." },
      { name: "HTTP Headers", description: "CSP, HSTS, X-Frame-Options, and security header grading." },
      { name: "Website Performance", description: "Lighthouse waterfall traces, TTFB, and Core Web Vitals." },
      { name: "Web Technology Detection", description: "Inspect frameworks, CDNs, analytics, and hosting stacks." },
      { name: "Security Diagnostics", description: "Modern web standards, IPv6, DNSSEC, and TLS posture scans." },
      { name: "Error & APM Diagnostics", description: "Exception stack traces, RUM telemetry, and OpenTelemetry traces." },
    ],
    tasks: [
      "Is my website online?",
      "Is my SSL certificate valid?",
      "Is DNS configured correctly?",
      "Are my response headers secure?",
    ],
  },

  // ── Phase 3 & 4 SDLC Foundations (Starter Curated Entries) ──────────────
  {
    slug: "mobile-development",
    name: "Mobile Development",
    shortTitle: "Mobile Dev",
    tagline: "Android Studio, Xcode, Flutter, React Native, Expo, Kotlin Multiplatform, and device QA.",
    description:
      "Native iOS/Android toolchains, cross-platform frameworks, device cloud labs, mobile UI test runners, app beta distribution, and mobile analytics.",
    sdlcStage: "Build & Data",
    phase: 3,
    iconKey: "smartphone",
    accentBg: "bg-purple-50",
    accentText: "text-purple-800",
    securityNote:
      "Visual Studio App Center was retired by Microsoft in 2025 and is excluded as an active recommendation; use Firebase App Distribution, TestFlight, or CI/CD releases instead.",
    subcategories: [
      { name: "Android Development", description: "Official Kotlin/Compose IDEs and Jetpack developer documentation." },
      { name: "iOS Development", description: "Swift, SwiftUI, Xcode toolchain, and Apple platform docs." },
      { name: "Cross-Platform", description: "Single-codebase iOS and Android UI frameworks." },
      { name: "Mobile App Frameworks", description: "Managed build workflows, OTA updates, and shared Kotlin logic." },
      { name: "Device Testing", description: "Real smartphone clouds and WebDriver mobile automation." },
      { name: "Mobile UI Testing", description: "Declarative E2E flow runners for iOS and Android apps." },
      { name: "App Distribution", description: "Pre-release beta builds for QA testers before App Store/Play release." },
      { name: "Mobile Analytics", description: "Crash telemetry, funnels, and privacy-respecting product events." },
    ],
    tasks: [
      "Build cross-platform iOS & Android apps with Flutter or React Native",
      "Automate mobile UI end-to-end tests",
      "Distribute beta APK/IPA builds to testers",
    ],
  },
  {
    slug: "sdks-libraries",
    name: "SDKs & Package Registries",
    shortTitle: "SDKs & Packages",
    tagline: "npm, Maven Central, PyPI, NuGet, crates.io, Go Packages, Postman API Network, and cloud SDKs.",
    description:
      "Official package registries across major languages plus API directories, OpenAPI SDK generators, payments, auth, and cloud provider SDK portals.",
    sdlcStage: "Build & Data",
    phase: 3,
    iconKey: "package",
    accentBg: "bg-orange-50",
    accentText: "text-orange-800",
    subcategories: [
      { name: "API Discovery", description: "Public workspace catalogs and machine-readable OpenAPI indexes." },
      { name: "API Documentation", description: "API catalogs and hosted multi-service endpoint marketplaces." },
      { name: "Package Registries", description: "Authoritative registries for Java, JS/TS, Python, .NET, Rust, and Go." },
      { name: "API SDK Generation", description: "Generate typed client libraries directly from OpenAPI schemas." },
      { name: "Payment Integrations", description: "Official checkout, webhook, and billing SDK documentation." },
      { name: "Authentication SDKs", description: "Drop-in login, session management, and identity SDK guides." },
      { name: "Cloud SDKs", description: "CLI tools and typed libraries for AWS, Google Cloud, and Azure." },
    ],
    tasks: [
      "Find official Java, npm, Python, Rust, or Go packages",
      "Generate a typed SDK from an OpenAPI spec",
      "Integrate Stripe or authentication SDKs",
    ],
  },
  {
    slug: "testing-qa",
    name: "Testing & QA",
    shortTitle: "Testing & QA",
    tagline: "Playwright, Selenium, Cypress, JUnit, Jest, pytest, k6, visual diffs, QA suites, and Jira.",
    description:
      "End-to-end browser runners, unit frameworks, load generators, screenshot regression diffs, test management, bug trackers, and static quality gates.",
    sdlcStage: "Test & Diagnose",
    phase: 4,
    iconKey: "check",
    accentBg: "bg-lime-50",
    accentText: "text-lime-800",
    subcategories: [
      { name: "Browser Automation", description: "Cross-browser E2E testing with auto-waiting and traces." },
      { name: "Mobile Automation", description: "Device-level iOS and Android UI verification tools." },
      { name: "Unit Testing", description: "Language-native test runners and assertion libraries." },
      { name: "Load Testing", description: "Distributed performance and spike simulation frameworks." },
      { name: "Visual Testing", description: "Automated pixel and UI component snapshot diffing." },
      { name: "Test Management", description: "Structured QA test cases, runs, and CI reporting." },
      { name: "Bug Tracking", description: "Issue triage, sprint workflows, and engineering backlogs." },
      { name: "Code Quality", description: "Static maintainability gates, coverage reports, and lint metrics." },
    ],
    tasks: [
      "Write automated Playwright browser tests",
      "Run k6 load tests on staging APIs",
      "Track software defects cleanly",
    ],
  },
  {
    slug: "cloud-deployment",
    name: "Cloud & Deployment",
    shortTitle: "Cloud & Hosting",
    tagline: "AWS, Azure, Google Cloud, Vercel, Netlify, Render, Cloudflare Workers, and edge hosting.",
    description:
      "Hyperscale cloud providers, zero-config frontend/full-stack hosts, managed containers, and global edge deployment platforms.",
    sdlcStage: "Ship & Operate",
    phase: 4,
    iconKey: "cloud",
    accentBg: "bg-cyan-50",
    accentText: "text-cyan-800",
    subcategories: [
      { name: "Cloud Hosting", description: "Hyperscale compute, IAM, storage, and managed Kubernetes clouds." },
      { name: "Web Hosting", description: "Git-pushed Next.js, static, Docker web service, and edge hosts." },
    ],
    tasks: [
      "Deploy a full-stack web app from Git",
      "Host Docker services with managed SSL",
    ],
  },
  {
    slug: "monitoring-observability",
    name: "Monitoring & Observability",
    shortTitle: "Observability",
    tagline: "Sentry, Bugsnag, Datadog, New Relic, Grafana, Prometheus, OpenTelemetry, and Jaeger.",
    description:
      "Application exception tracking, infrastructure metrics, unified dashboards, and vendor-neutral OpenTelemetry distributed tracing.",
    sdlcStage: "Ship & Operate",
    phase: 4,
    iconKey: "pulse",
    accentBg: "bg-rose-50",
    accentText: "text-rose-800",
    subcategories: [
      { name: "Error Monitoring", description: "Real-time crash capture with source maps and release regression tracking." },
      { name: "Application Monitoring", description: "Full-stack APM profiling across hosts, containers, and databases." },
      { name: "Metrics & Dashboards", description: "Time-series scraping, PromQL alerting, and observability panels." },
      { name: "Distributed Tracing", description: "Vendor-neutral spans and latency flamegraphs across microservices." },
    ],
    tasks: [
      "Is my application generating exceptions?",
      "Is my infrastructure running out of resources?",
      "Trace slow requests across microservices",
    ],
  },
  {
    slug: "security-tools",
    name: "Security & Code Quality",
    shortTitle: "App Security",
    tagline: "Snyk, Trivy, OWASP ZAP, HashiCorp Vault, Infisical, OSV, and PortSwigger training.",
    description:
      "SAST, DAST vulnerability scanners, container SBOM audits, dependency CVE databases, secret managers, and secure coding quality gates.",
    sdlcStage: "Test & Diagnose",
    phase: 4,
    iconKey: "shield",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-900",
    subcategories: [
      { name: "Security Scanning", description: "DAST web scanners, container image CVE checks, and IaC audits." },
      { name: "Secret Management", description: "Dynamic secrets, KMS encryption, and environment syncing." },
      { name: "Dependency Scanning", description: "Open-source advisory databases and supply-chain alerts." },
      { name: "Code Quality", description: "Static bug, taint analysis, and clean-code pull request checks." },
    ],
    tasks: [
      "Scan Docker images and dependencies for CVEs",
      "Manage API secrets safely across environments",
      "Run automated OWASP security testing",
    ],
  },
  {
    slug: "version-control",
    name: "Version Control",
    shortTitle: "Version Control",
    tagline: "GitHub, GitLab, Bitbucket, pull request workflows, and engineering issue tracking.",
    description:
      "Source code hosting platforms, code review workflows, branch protections, and issue management built around Git.",
    sdlcStage: "Plan & Code",
    phase: 4,
    iconKey: "git",
    accentBg: "bg-neutral-100",
    accentText: "text-[#1D1D1F]",
    subcategories: [
      { name: "Git Hosting", description: "Cloud and self-hosted Git repositories with PR reviews and security." },
      { name: "Issue Tracking", description: "Keyboard-first cycle planning and bug tracking linked to commits." },
    ],
    tasks: [
      "Host Git repositories and pull requests",
      "Manage sprint issues alongside commits",
    ],
  },
  {
    slug: "devops-automation",
    name: "DevOps & Automation",
    shortTitle: "DevOps & CI/CD",
    tagline: "GitHub Actions, Jenkins, CircleCI, Docker, Podman, Kubernetes, Helm, Terraform, and OpenTofu.",
    description:
      "Lifecycle automation covering source build pipelines, OCI containers, cluster orchestration, and declarative Infrastructure as Code.",
    sdlcStage: "Ship & Operate",
    phase: 4,
    iconKey: "layers",
    accentBg: "bg-blue-50",
    accentText: "text-blue-800",
    subcategories: [
      { name: "CI/CD", description: "Automated test, build, and deployment pipeline runners." },
      { name: "Containers", description: "OCI container engines, rootless daemons, and multi-arch builds." },
      { name: "Orchestration", description: "Container scheduling, service discovery, and Helm charts." },
      { name: "Infrastructure as Code", description: "Declarative cloud provisioning and server configuration automation." },
    ],
    tasks: [
      "Set up automated GitHub Actions CI/CD",
      "Containerize apps with Docker or Podman",
      "Provision cloud infra with Terraform or OpenTofu",
    ],
  },
];

export const DEV_DIAGNOSTIC_TASKS: DevTaskPrompt[] = [
  {
    label: "Test a REST API",
    query: "api client rest postman bruno hoppscotch",
    summary: "Compare Postman, Bruno, Insomnia, Hoppscotch, and Swagger without guesswork.",
    devCategorySlug: "api-development",
    recommendedSlugs: ["postman", "bruno", "hoppscotch", "insomnia", "swagger"],
  },
  {
    label: "Is my website online?",
    query: "uptime http response status check",
    summary: "Check synthetic global availability, HTTP redirects, and uptime alert monitors.",
    devCategorySlug: "website-health-diagnostics",
    recommendedSlugs: ["uptimerobot", "better-stack", "httpstatus-io"],
  },
  {
    label: "Is my SSL certificate valid?",
    query: "ssl tls certificate checker crt",
    summary: "Verify certificate chains, expiry, TLS 1.3 cipher strength, and CT logs.",
    devCategorySlug: "website-health-diagnostics",
    recommendedSlugs: ["ssl-labs", "crt-sh", "internet-nl"],
  },
  {
    label: "Is DNS configured correctly?",
    query: "dns lookup propagation mx spf dmarc",
    summary: "Inspect global A/AAAA/MX/TXT records, DNS propagation, and email auth.",
    devCategorySlug: "website-health-diagnostics",
    recommendedSlugs: ["dnschecker", "mxtoolbox", "whatsmydns"],
  },
  {
    label: "Is my website loading slowly?",
    query: "pagespeed performance core web vitals gtmetrix",
    summary: "Measure LCP, INP, CLS, waterfall blocking assets, and CDN caching headers.",
    devCategorySlug: "website-health-diagnostics",
    recommendedSlugs: ["pagespeed-insights", "web-dev", "gtmetrix"],
  },
  {
    label: "Are my response headers secure?",
    query: "security headers csp hsts observatory",
    summary: "Audit Content-Security-Policy, HSTS, CORS, and browser hardening headers.",
    devCategorySlug: "website-health-diagnostics",
    recommendedSlugs: ["securityheaders", "mozilla-observatory", "internet-nl"],
  },
  {
    label: "Is my app generating exceptions?",
    query: "error monitoring sentry bugsnag tracing",
    summary: "Capture runtime stack traces, release regressions, and distributed OpenTelemetry spans.",
    devCategorySlug: "monitoring-observability",
    recommendedSlugs: ["sentry", "bugsnag", "opentelemetry", "datadog"],
  },
  {
    label: "Inspect JWT or format JSON locally",
    query: "json formatter jwt decoder local utility",
    summary: "Run Webora's local browser JSON formatter and JWT payload decoder — zero uploads.",
    devCategorySlug: "developer-utilities",
    recommendedSlugs: ["jsonlint", "jwt-io", "curlconverter"],
    utilityToolId: "jwt",
  },
  {
    label: "Test a regex pattern locally",
    query: "regex tester capture groups",
    summary: "Match flags and capture groups directly in this browser tab with Webora Regex Tester.",
    devCategorySlug: "developer-utilities",
    recommendedSlugs: ["regex101"],
    utilityToolId: "regex",
  },
  {
    label: "Convert cURL to fetch / Python / Java",
    query: "curl converter http status",
    summary: "Turn terminal cURL requests into clean client code locally in your browser.",
    devCategorySlug: "developer-utilities",
    recommendedSlugs: ["curlconverter", "postman", "bruno"],
    utilityToolId: "curl",
  },
  {
    label: "Design a SQL schema & manage Postgres",
    query: "postgresql sql database schema dbeaver supabase",
    summary: "Model ER diagrams, run browser SQL fiddles, or inspect Postgres with DBeaver/Neon.",
    devCategorySlug: "databases-data",
    recommendedSlugs: ["dbdiagram-io", "dbeaver", "postgresql", "supabase", "neon-db"],
  },
  {
    label: "Scan containers & dependencies for CVEs",
    query: "security scan trivy snyk owasp osv",
    summary: "Catch vulnerable packages, Docker layers, and hardcoded credentials before release.",
    devCategorySlug: "security-tools",
    recommendedSlugs: ["trivy", "snyk", "osv-dev", "owasp-zap"],
  },
];

export const DEV_LOCAL_UTILITY_LINKS = [
  { id: "json", label: "JSON Formatter", hint: "Validate, pretty-print & minify locally" },
  { id: "jwt", label: "JWT Decoder", hint: "Inspect header, claims & exp locally" },
  { id: "regex", label: "Regex Tester", hint: "Live flags, matches & capture groups" },
  { id: "base64", label: "Base64 Encoder", hint: "UTF-8 safe encode & decode" },
  { id: "timestamp", label: "Timestamp Converter", hint: "Unix seconds/ms <-> ISO & UTC" },
  { id: "uuid", label: "UUID Generator", hint: "Batch crypto.randomUUID() v4" },
  { id: "curl", label: "cURL Converter", hint: "Convert cURL to fetch / Python / Java" },
  { id: "http", label: "HTTP Status Reference", hint: "Searchable 1xx–5xx response guide" },
];

export interface DevToolOverride {
  devCategories: DevCategorySlug[];
  devSubcategories?: Partial<Record<DevCategorySlug, string[]>>;
  languages?: string[];
  frameworks?: string[];
  hostingMode?: WebsiteItem["hostingMode"];
  experienceLevel?: WebsiteItem["experienceLevel"];
  docsUrl?: string;
  repoUrl?: string;
  packageRegistry?: string;
  sourceUrl?: string;
  pricingVerifiedAt?: string;
  featuresVerifiedAt?: string;
  useCases?: string[];
  isRecentlyUpdated?: boolean;
}

/**
 * Attaches multi-category Development & Engineering metadata onto existing curated listings
 * (already in CORE_WEBSITES / AI_CATALOG_WEBSITES / EXPANSION_WEBSITES / PRO_CATALOG_WEBSITES / QUICK_CATALOG_WEBSITES)
 * so one database listing appears across every relevant SDLC view without duplication.
 */
export const EXISTING_DEV_TOOL_OVERRIDES: Record<string, DevToolOverride> = {
  zed: {
    devCategories: ["code-editors-ides"],
    devSubcategories: { "code-editors-ides": ["General Code Editors"] },
    languages: ["Rust", "Multi-language", "TypeScript", "Python", "Go"],
    hostingMode: "Local",
    experienceLevel: "All Levels",
    docsUrl: "https://zed.dev/docs",
    repoUrl: "https://github.com/zed-industries/zed",
    isRecentlyUpdated: true,
  },
  cursor: {
    devCategories: ["code-editors-ides"],
    devSubcategories: { "code-editors-ides": ["AI Coding Environments"] },
    languages: ["TypeScript", "Python", "Java", "Multi-language"],
    hostingMode: "Hybrid",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.cursor.com/",
    sourceUrl: "https://cursor.com/",
    featuresVerifiedAt: "2026-12-07",
    isRecentlyUpdated: true,
  },
  windsurf: {
    devCategories: ["code-editors-ides"],
    devSubcategories: { "code-editors-ides": ["AI Coding Environments"] },
    languages: ["TypeScript", "Python", "Java", "Go", "Multi-language"],
    hostingMode: "Hybrid",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.windsurf.com/",
    isRecentlyUpdated: true,
  },
  "github-copilot": {
    devCategories: ["code-editors-ides"],
    devSubcategories: { "code-editors-ides": ["AI Coding Environments"] },
    languages: ["Multi-language", "TypeScript", "Python", "Java", "C#", "Go"],
    frameworks: ["VS Code", "JetBrains", "Neovim"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.github.com/en/copilot",
    isRecentlyUpdated: true,
  },
  replit: {
    devCategories: ["code-editors-ides", "cloud-deployment"],
    devSubcategories: {
      "code-editors-ides": ["Web IDEs", "AI Coding Environments"],
      "cloud-deployment": ["Web Hosting"],
    },
    languages: ["Python", "JavaScript", "TypeScript", "Java", "Go"],
    hostingMode: "Cloud",
    experienceLevel: "Beginner",
    docsUrl: "https://docs.replit.com/",
    sourceUrl: "https://replit.com/",
    featuresVerifiedAt: "2026-12-07",
    isRecentlyUpdated: true,
  },
  v0: {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["Component Libraries"] },
    languages: ["TypeScript", "JavaScript", "CSS"],
    frameworks: ["React", "Next.js", "Tailwind CSS"],
    hostingMode: "Cloud",
    experienceLevel: "Beginner",
    docsUrl: "https://v0.dev/docs",
    isRecentlyUpdated: true,
  },
  bolt: {
    devCategories: ["frontend-development", "code-editors-ides"],
    devSubcategories: {
      "frontend-development": ["Website Builders"],
      "code-editors-ides": ["Web IDEs"],
    },
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["React", "Next.js", "Vite", "Tailwind CSS"],
    hostingMode: "Cloud",
    experienceLevel: "Beginner",
    isRecentlyUpdated: true,
  },
  lovable: {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["Website Builders"] },
    languages: ["TypeScript", "SQL"],
    frameworks: ["React", "Tailwind CSS", "Supabase"],
    hostingMode: "Cloud",
    experienceLevel: "Beginner",
    docsUrl: "https://docs.lovable.dev/",
    isRecentlyUpdated: true,
  },
  "shadcn-blocks": {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["Component Libraries"] },
    languages: ["TypeScript", "CSS"],
    frameworks: ["React", "Next.js", "Tailwind CSS", "Radix UI"],
    hostingMode: "Local",
    experienceLevel: "Intermediate",
    docsUrl: "https://ui.shadcn.com/docs",
    repoUrl: "https://github.com/shadcn-ui/ui",
    isRecentlyUpdated: true,
  },
  figma: {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["Website Builders"] },
    languages: ["CSS"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://help.figma.com/",
    isRecentlyUpdated: true,
  },
  supabase: {
    devCategories: ["databases-data", "backend-development"],
    devSubcategories: {
      "databases-data": ["Database Hosting", "SQL Databases"],
      "backend-development": ["Authentication"],
    },
    languages: ["SQL", "TypeScript", "Python", "Go", "Dart"],
    frameworks: ["PostgreSQL", "Next.js", "Flutter"],
    hostingMode: "Cloud & Self-hosted",
    experienceLevel: "All Levels",
    docsUrl: "https://supabase.com/docs",
    repoUrl: "https://github.com/supabase/supabase",
    sourceUrl: "https://supabase.com/",
    packageRegistry: "npm / PyPI / pub.dev",
    pricingVerifiedAt: "2026-12-07",
    featuresVerifiedAt: "2026-12-07",
    isRecentlyUpdated: true,
  },
  bruno: {
    devCategories: ["api-development", "developer-utilities"],
    devSubcategories: {
      "api-development": ["API Clients", "GraphQL Testing", "WebSocket Testing"],
      "developer-utilities": ["UUID, Cron & cURL Tools"],
    },
    languages: ["JavaScript", "Multi-language"],
    frameworks: ["REST", "GraphQL", "gRPC", "WebSockets", "Git"],
    hostingMode: "Local",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.usebruno.com/",
    repoUrl: "https://github.com/usebruno/bruno",
    sourceUrl: "https://www.usebruno.com/product/api-client",
    packageRegistry: "npm (@usebruno/cli)",
    pricingVerifiedAt: "2026-12-07",
    featuresVerifiedAt: "2026-12-07",
    useCases: [
      "test-rest-api",
      "test-graphql-api",
      "test-grpc-api",
      "test-websocket-api",
    ],
    isRecentlyUpdated: true,
  },
  linear: {
    devCategories: ["version-control", "testing-qa"],
    devSubcategories: {
      "version-control": ["Issue Tracking"],
      "testing-qa": ["Bug Tracking"],
    },
    languages: ["Multi-language"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://linear.app/docs",
    isRecentlyUpdated: true,
  },
  github: {
    devCategories: ["version-control", "devops-automation", "security-tools"],
    devSubcategories: {
      "version-control": ["Git Hosting"],
      "devops-automation": ["CI/CD"],
      "security-tools": ["Dependency Scanning"],
    },
    languages: ["Multi-language"],
    frameworks: ["Git", "GitHub Actions"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.github.com/",
    isRecentlyUpdated: true,
  },
  "stack-overflow": {
    devCategories: ["code-editors-ides"],
    devSubcategories: { "code-editors-ides": ["General Code Editors"] },
    languages: ["Multi-language"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
  },
  vercel: {
    devCategories: ["cloud-deployment", "frontend-development"],
    devSubcategories: {
      "cloud-deployment": ["Web Hosting"],
      "frontend-development": ["Web Performance"],
    },
    languages: ["TypeScript", "JavaScript", "Python", "Go"],
    frameworks: ["Next.js", "React", "Svelte", "Vue"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://vercel.com/docs",
    isRecentlyUpdated: true,
  },
  ghostty: {
    devCategories: ["code-editors-ides", "developer-utilities"],
    devSubcategories: {
      "code-editors-ides": ["General Code Editors"],
      "developer-utilities": ["UUID, Cron & cURL Tools"],
    },
    languages: ["Zig", "Multi-language"],
    hostingMode: "Local",
    experienceLevel: "Intermediate",
    docsUrl: "https://ghostty.org/docs",
    repoUrl: "https://github.com/ghostty-org/ghostty",
    isRecentlyUpdated: true,
  },
  "pagespeed-insights": {
    devCategories: ["website-health-diagnostics", "frontend-development"],
    devSubcategories: {
      "website-health-diagnostics": ["Website Performance"],
      "frontend-development": ["Web Performance"],
    },
    languages: ["HTML", "CSS", "JavaScript"],
    frameworks: ["Lighthouse"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://developers.google.com/speed/docs/insights/v5/get-started",
    isRecentlyUpdated: true,
  },
  "cloudflare-web-analytics": {
    devCategories: ["website-health-diagnostics"],
    devSubcategories: { "website-health-diagnostics": ["Website Performance"] },
    languages: ["JavaScript"],
    hostingMode: "Cloud",
    experienceLevel: "Beginner",
    docsUrl: "https://developers.cloudflare.com/analytics/web-analytics/",
  },
  "schema-markup-validator": {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["HTML Validation"] },
    languages: ["JSON", "HTML"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
  },
  "rich-results-test": {
    devCategories: ["frontend-development"],
    devSubcategories: { "frontend-development": ["HTML Validation"] },
    languages: ["JSON", "HTML"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
  },
  "google-search-console": {
    devCategories: ["website-health-diagnostics"],
    devSubcategories: { "website-health-diagnostics": ["Website Performance"] },
    languages: ["HTML"],
    hostingMode: "Cloud",
    experienceLevel: "All Levels",
    docsUrl: "https://support.google.com/webmasters/",
  },
  urlscan: {
    devCategories: ["website-health-diagnostics", "security-tools"],
    devSubcategories: {
      "website-health-diagnostics": ["Security Diagnostics", "HTTP Response Checker"],
      "security-tools": ["Security Scanning"],
    },
    languages: ["HTTP", "TLS"],
    hostingMode: "Cloud",
    experienceLevel: "Intermediate",
    docsUrl: "https://urlscan.io/docs/",
  },
  shodan: {
    devCategories: ["security-tools", "website-health-diagnostics"],
    devSubcategories: {
      "security-tools": ["Security Scanning"],
      "website-health-diagnostics": ["Security Diagnostics"],
    },
    languages: ["Multi-language"],
    hostingMode: "Cloud",
    experienceLevel: "Advanced",
    docsUrl: "https://developer.shodan.io/",
  },
  "portswigger-academy": {
    devCategories: ["security-tools"],
    devSubcategories: { "security-tools": ["Security Scanning"] },
    languages: ["HTTP", "JavaScript", "SQL"],
    hostingMode: "Cloud",
    experienceLevel: "Intermediate",
  },
  n8n: {
    devCategories: ["backend-development", "devops-automation"],
    devSubcategories: {
      "backend-development": ["Background Jobs"],
      "devops-automation": ["CI/CD"],
    },
    languages: ["TypeScript", "JavaScript"],
    frameworks: ["Node.js", "Docker"],
    hostingMode: "Cloud & Self-hosted",
    experienceLevel: "Intermediate",
    docsUrl: "https://docs.n8n.io/",
    repoUrl: "https://github.com/n8n-io/n8n",
    packageRegistry: "npm (n8n)",
    isRecentlyUpdated: true,
  },
  squoosh: {
    devCategories: ["frontend-development", "developer-utilities"],
    devSubcategories: {
      "frontend-development": ["Web Performance"],
      "developer-utilities": ["HTTP & Mock Data Helpers"],
    },
    languages: ["WebAssembly"],
    hostingMode: "Local",
    experienceLevel: "Beginner",
    repoUrl: "https://github.com/GoogleChromeLabs/squoosh",
  },
  homebrew: {
    devCategories: ["developer-utilities"],
    devSubcategories: { "developer-utilities": ["UUID, Cron & cURL Tools"] },
    languages: ["Ruby", "Multi-language"],
    hostingMode: "Local",
    experienceLevel: "All Levels",
    docsUrl: "https://docs.brew.sh/",
    repoUrl: "https://github.com/Homebrew/brew",
    isRecentlyUpdated: true,
  },
};

export function getDevCategoryBySlug(slug: string): DevCategory | undefined {
  return DEV_CATEGORIES.find((c) => c.slug === slug);
}
