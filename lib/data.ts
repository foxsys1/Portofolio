export type ComicColor = "blue" | "coral" | "pink" | "yellow" | "mint" | "cream";

export type VoxelRelicId =
  | "shelter-homelab"
  | "chess-knight-relic"
  | "dune-spice-rack"
  | "alfred-sentinel-3d";

export interface VoxelRelic {
  id: VoxelRelicId;
  name: string;
  subtitle: string;
  glbSrc: string;
  posterSrc: string;
  projectSlug: string;
  accent: "cyan" | "crimson" | "violet" | "gold";
  lore: string;
  specs: string[];
}

export interface ShelterRoute {
  id: string;
  href: string;
  code: string;
  name: string;
}

export interface Identity {
  fullName: string;
  firstName: string;
  lastName: string;
  shortName: string;
  roleBanner: string;
  stickerText: string;
  bio: string;
  affiliation: string;
  institution: string;
  location: string;
  timezone: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  availability: string;
}

export interface RolePill {
  label: string;
  color: Exclude<ComicColor, "cream">;
}

export interface ProfileStat {
  key: string;
  value: string;
  tone?: "default" | "blue" | "online";
}

export type WorkCategory =
  | "ALL"
  | "HOMELAB & AI"
  | "ML & DATA"
  | "BACKEND & GO"
  | "FRONTEND & UGM";

export interface ExtraRepo {
  label: string;
  url: string;
  note: string;
}

export interface ProjectMetricRow {
  label: string;
  value: string;
  detail: string;
}

export interface SubModule {
  id: string;
  title: string;
  role: string;
  period: string;
  detail: string;
  repoUrl?: string;
}

export interface WorkProject {
  slug: string;
  appId: string;
  barColor: Exclude<ComicColor, "cream">;
  category: Exclude<WorkCategory, "ALL">;
  badge: string;
  title: string;
  tagline: string;
  summary: string;
  proofLine: string;
  bannerSrc: string;
  bannerAlt: string;
  diagramSrc: string;
  diagramAlt: string;
  relicId: VoxelRelicId;
  techStack: string[];
  featured?: boolean;
  repoUrl?: string;
  repoLabel?: string;
  labLink?: string;
  extraRepos?: ExtraRepo[];
  metrics: ProjectMetricRow[];
  sections: {
    problem: string;
    architecture: string;
    verification: string;
    outcome: string;
  };
  honestTradeoffs: string[];
  subModules?: SubModule[];
}

export interface MeshProvider {
  id: string;
  name: string;
  models: number;
  latencyMs: number;
  lane: string;
  priority: number;
}

export interface MlExperiment {
  id: "chess" | "ames" | "titanic";
  numeral: string;
  shortLabel: string;
  name: string;
  dataset: string;
  primaryMetric: string;
  primaryLabel: string;
  baselineMetric: string;
  baselineLabel: string;
  validationBadge: string;
  summary: string;
  repoUrl: string;
  repoLabel: string;
  findings: {
    label: string;
    value: string;
    pct: number;
    note: string;
    isFailure?: boolean;
  }[];
  takeaway: string;
}

export interface ExperienceItem {
  index: string;
  period: string;
  org: string;
  role: string;
  context: string;
  outcome: string;
  color: Exclude<ComicColor, "cream">;
  current?: boolean;
}

export interface ToolkitGroup {
  id: string;
  title: string;
  color: Exclude<ComicColor, "cream">;
  description: string;
  items: string[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  firstName: "YAZID",
  lastName: "ATA",
  shortName: "Yazid Ata",
  roleBanner: "INF. ENG. @ UGM",
  stickerText: "NO VIBECODE · REAL PROOF",
  bio: "Information Engineering student at UGM, Yogyakarta. I run a dual-node Linux homelab at $0/mo inference cost, hand-write Go/Gin APIs without vibe coding, and benchmark tabular ML pipelines against zero-ML baselines with failures logged openly.",
  affiliation: "Information Engineering @ UGM",
  institution: "Universitas Gadjah Mada (UGM)",
  location: "Yogyakarta, Indonesia",
  timezone: "UTC+7 (WIB)",
  email: "simonandreas769@gmail.com",
  githubUrl: "https://github.com/foxsys1",
  githubHandle: "github.com/foxsys1",
  linkedinUrl: "https://linkedin.com/in/yazid-ata",
  linkedinHandle: "linkedin.com/in/yazid-ata",
  availability: "Open for freelance & internships",
};

export const ROLE_PILLS: RolePill[] = [
  { label: "HOMELAB ARCHITECT", color: "pink" },
  { label: "ML ENGINEER", color: "blue" },
  { label: "GO & NEXT.JS", color: "coral" },
  { label: "UGM YOGYAKARTA", color: "yellow" },
];

export const PROFILE_STATS: ProfileStat[] = [
  { key: "CHESS_HOLDOUT", value: "74.91%", tone: "blue" },
  { key: "MESH_COST", value: "$0.00/MO", tone: "default" },
  { key: "FREE_MODELS", value: "90+", tone: "default" },
  { key: "LOC", value: "YOGYAKARTA // UTC+7", tone: "default" },
  { key: "STATUS", value: "ONLINE", tone: "online" },
];

export const TECH_ARSENAL: string[] = [
  "Go",
  "Gin",
  "GORM",
  "TypeScript",
  "Next.js",
  "Python",
  "CatBoost",
  "PostgreSQL",
  "Docker",
  "Linux",
  "Tailscale",
  "Tailwind CSS",
  "Redis",
  "Flutter",
];

export const WORK_CATEGORIES: WorkCategory[] = [
  "ALL",
  "HOMELAB & AI",
  "ML & DATA",
  "BACKEND & GO",
  "FRONTEND & UGM",
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "alfred-homelab-mesh",
    appId: "000",
    barColor: "blue",
    category: "HOMELAB & AI",
    badge: "HOMELAB",
    title: "ALFRED DUAL-NODE AI HOMELAB",
    tagline:
      "Two constrained Linux laptops running a $0/mo BGP-style LLM router across 90+ free models, hybrid pgvector memory, and a self-healing SRE doctor.",
    summary:
      "Control and worker planes split across laptopold (3.2 GiB) and oldlaptop (3.3 GiB) over Tailscale, with 9-provider failover, Drain3 CBR SRE healing, 23 goss checks, and chaos tests.",
    proofLine: "90+ FREE MODELS · $0.00/MO · 23 GOSS CHECKS",
    bannerSrc: "/assets/pixel-pop/banner-alfred-mesh.png",
    bannerAlt: "Pixel art illustration of Alfred dual-node Linux homelab mesh",
    diagramSrc: "/assets/diagrams/alfred-homelab-mesh.svg",
    diagramAlt: "Rain World D2 architecture diagram for Alfred dual-node homelab mesh",
    relicId: "shelter-homelab",
    techStack: ["Linux", "Docker", "Tailscale", "PostgreSQL", "pgvector", "Python"],
    featured: true,
    labLink: "/lab",
    metrics: [
      { label: "Node 01 (laptopold)", value: "3.2 GiB RAM", detail: "Hermes Agent + 9Router BGP mesh" },
      { label: "Node 02 (oldlaptop)", value: "3.3 GiB RAM", detail: "pgvector HNSW + BM25 + Redis + SearXNG" },
      { label: "Inference Cost Floor", value: "$0.00 / mo", detail: "90+ free routes across 9 providers" },
      { label: "Verification Harness", value: "23 goss checks", detail: "Static infra asserts + 7/7 chaos bench" },
    ],
    sections: {
      problem:
        "Free-tier LLM APIs drop connections, hit 429 rate limits mid-workflow, and fail silently. On 3.2 GiB Linux hardware, bloated stacks OOM fast and unverified agents hallucinate service health.",
      architecture:
        "Split the stack over Tailscale. laptopold runs Hermes Agent with lossless compaction plus a custom BGP-style LLM router scoring 90+ free routes across 9 providers using EWMA latency and 24h tombstoning. oldlaptop handles PostgreSQL (pgvector HNSW + BM25 hybrid KG), Redis, Browserless Chromium, SearXNG, and n8n.",
      verification:
        "Added 23 static goss assertions (including negative-auth checks), a 7-fault chaos benchmark suite, and a 4-tier Drain3/CBR SRE doctor that rolls back bad edits and quarantines dead upstream models automatically.",
      outcome:
        "Runs unattended 24/7 in Yogyakarta at $0 default inference spend while powering research, code audits, asset generation, and the exact D2 diagrams and pixel art on this portfolio.",
    },
    honestTradeoffs: [
      "Strict 3.2 GiB RAM ceiling forced aggressive container trimming, swap tuning, and rejecting heavy observability suites in favor of goss + lightweight health checks.",
      "Free-tier provider endpoints rotate and throttle constantly; the router enforces 24h dead-model tombstoning and keeps paid routes fail-closed so surprise bills never happen.",
      "Automated SRE repairs can loop on transient network drops, so the guard hook caps auto-repair attempts and escalates loudly to Telegram instead of masking faults.",
    ],
  },
  {
    slug: "chess-move-prediction",
    appId: "001",
    barColor: "coral",
    category: "ML & DATA",
    badge: "ML STUDY",
    title: "LICHESS 20 GB CHESS PREDICTOR",
    tagline:
      "Chronological hold-out study proving move-20 board geometry beats pure Elo rating math by +11.54% across 20 GB of streamed games.",
    summary:
      "Streamed the 20 GB Apr 2017 Lichess PGN archive with python-chess. CatBoost hit 0.7491 accuracy on 3,799 timestamp-locked hold-out games versus 0.6337 for the Elo rating rule.",
    proofLine: "CATBOOST 0.7491 VS ELO 0.6337 (+11.54%)",
    bannerSrc: "/assets/pixel-pop/banner-chess-ml.png",
    bannerAlt: "Pixel art illustration of chess board and ML evaluation bar",
    diagramSrc: "/assets/diagrams/chess-move-prediction.svg",
    diagramAlt: "Rain World D2 pipeline diagram for Lichess chess move prediction",
    relicId: "chess-knight-relic",
    techStack: ["Python", "CatBoost", "python-chess", "Scikit-Learn", "Streaming ETL"],
    featured: true,
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    metrics: [
      { label: "CatBoost Hold-out", value: "0.7491", detail: "Engineered move-20 positional features" },
      { label: "Ensemble Variant", value: "0.7486", detail: "Within 0.0005 of standalone CatBoost" },
      { label: "Elo Rule (0-ML Floor)", value: "0.6337", detail: "Pure rating-gap deterministic baseline" },
      { label: "Corpus Split", value: "38,148 / 3,799", detail: "Chronological lock on 20 GB PGN stream" },
    ],
    sections: {
      problem:
        "Random train-test splits on Lichess archives leak future player ratings and opening meta backward in time, inflating headline accuracy numbers with signal a real predictor never gets.",
      architecture:
        "Built a streaming PGN parser using python-chess so the 20 GB April 2017 archive never loads into memory at once. Extracted move-20 material balance, king safety, piece activity, and pawn structure.",
      verification:
        "Locked the final 3,799 games strictly by timestamp and evaluated against deterministic zero-ML baselines: Majority White (0.5135), Elo Rating Rule (0.6337), and Logistic learning curve (0.6676).",
      outcome:
        "CatBoost reached 0.7491 (+0.1154 lift over Elo math alone), confirming engineered board geometry captures real win-probability signal beyond player rating gaps.",
    },
    honestTradeoffs: [
      "An earlier random split inflated validation accuracy by leaking recurring players and future Elo trajectories; switching to a chronological cut dropped the number but made it trustworthy.",
      "Parsing 20 GB of raw PGN text sequentially takes wall-clock time on laptop CPUs, so feature extraction was narrowed to move-20 snapshots instead of full multi-ply engine search.",
    ],
  },
  {
    slug: "dune-api",
    appId: "002",
    barColor: "pink",
    category: "BACKEND & GO",
    badge: "GO / GIN",
    title: "DUNE-API (HANDWRITTEN GO REST)",
    tagline:
      "Handwritten Go, Gin, GORM, PostgreSQL, and JWT authentication REST API, built line by line with zero vibe coding.",
    summary:
      "Clean layered Go backend separating handlers, services, repositories, bcrypt + JWT auth middleware, and PostgreSQL persistence. Zero generated boilerplate mystery glue.",
    proofLine: "GO · GIN · GORM · POSTGRES · JWT · NO VIBECODE",
    bannerSrc: "/assets/pixel-pop/banner-dune-api.png",
    bannerAlt: "Pixel art illustration of Dune-inspired Go Gin REST API desert server",
    diagramSrc: "/assets/diagrams/dune-api.svg",
    diagramAlt: "Rain World D2 architecture diagram for dune-api Go Gin backend",
    relicId: "dune-spice-rack",
    techStack: ["Go", "Gin", "GORM", "PostgreSQL", "JWT", "REST API"],
    featured: true,
    repoUrl: "https://github.com/foxsys1/dune-api",
    repoLabel: "foxsys1/dune-api",
    metrics: [
      { label: "Language & Router", value: "Go + Gin", detail: "Explicit HTTP routing and typed DTOs" },
      { label: "ORM & Storage", value: "GORM + Postgres", detail: "Relational schema & clean repository boundary" },
      { label: "Authentication", value: "JWT + bcrypt", detail: "Signed bearer middleware & protected routes" },
      { label: "Craft Standard", value: "Handwritten", detail: "Zero vibe coding, clear error envelopes" },
    ],
    sections: {
      problem:
        "Most scaffolded CRUD APIs mix SQL queries, password hashing, and HTTP response formatting inside single handlers. When auth bugs or validation errors happen, debugging turns into guesswork.",
      architecture:
        "Structured explicit Go packages separating transport handlers, business services, GORM repositories, database setup, and JWT auth middleware. Every endpoint enforces typed request structs and consistent JSON error envelopes.",
      verification:
        "Tested protected vs unauthenticated routes, token parsing failures, invalid payloads, and clean PostgreSQL persistence paths manually end-to-end.",
      outcome:
        "A readable, maintainable Go REST backend written by hand from first principles, proving backend fundamentals without hiding behind generated templates or AI-slop glue.",
    },
    honestTradeoffs: [
      "Writing every handler, repository interface, and JWT middleware by hand takes longer upfront than prompting a scaffold generator, but leaves zero mystery code when something fails.",
      "Intentionally scoped to clean REST + Postgres + JWT essentials rather than bolting on speculative microservices or message brokers a small API does not need.",
    ],
  },
  {
    slug: "ml-benchmarks",
    appId: "003",
    barColor: "yellow",
    category: "ML & DATA",
    badge: "BENCHMARKS",
    title: "AMES HOUSING & TITANIC ML",
    tagline:
      "Honest tabular ML benchmarks with 5-fold CV, in-fold target encoding, zero-ML baselines, and logged model failures.",
    summary:
      "Ames Housing (CatBoost 0.1135 RMSLE vs Ridge 0.1182, logged Lasso 0.3993 failure) and Titanic (CatBoost 0.841 vs 0.773 rule, rejected Cabin Deck feature ablation).",
    proofLine: "AMES 0.1135 (LASSO 0.3993 FAIL) · TITANIC 0.841",
    bannerSrc: "/assets/pixel-pop/banner-ml-benchmarks.png",
    bannerAlt: "Pixel art illustration of housing charts and tabular ML benchmarks",
    diagramSrc: "/assets/diagrams/ml-benchmarks.svg",
    diagramAlt: "Rain World D2 diagram showing Ames and Titanic CV evaluation pipelines",
    relicId: "alfred-sentinel-3d",
    techStack: ["Python", "CatBoost", "Scikit-Learn", "Pandas", "NumPy", "5-Fold CV"],
    featured: true,
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    extraRepos: [
      {
        label: "foxsys1/titanic_dataset",
        url: "https://github.com/foxsys1/titanic_dataset",
        note: "6-step in-fold ablation ladder & rejected Deck feature",
      },
    ],
    metrics: [
      { label: "Ames CatBoost", value: "0.1135 RMSLE", detail: "Best of 8 tuned regressors (5-fold CV)" },
      { label: "Ames Ridge / Lasso", value: "0.1182 / 0.3993", detail: "Logged Lasso over-regularization collapse" },
      { label: "Titanic CatBoost", value: "0.841 acc", detail: "Smoothed in-fold ticket survival rates" },
      { label: "Titanic Deck Ablation", value: "0.835 (REJ.)", detail: "Dropped CV from 0.839; pruned from final" },
    ],
    sections: {
      problem:
        "Textbook Kaggle notebooks routinely hide target leakage, omit zero-ML baselines, and quietly delete failed models so their charts look neat.",
      architecture:
        "For Ames Housing, ran 8 regressors via RandomizedSearchCV on identical engineered features under 5-fold CV. For Titanic, built a 6-step incremental ablation ladder computing ticket-group survival rates strictly inside each fold.",
      verification:
        "Kept deterministic zero-ML baselines (Gender + Class 0.773 on Titanic; Ridge 0.1182 linear anchor on Ames) and preserved failed runs directly in the benchmark report.",
      outcome:
        "Ames CatBoost reached 0.1135 RMSLE while flagging Lasso/ElasticNet collapsing to 0.3993 mean-prediction. Titanic reached 0.841 CV after pruning the noisy Cabin Deck feature.",
    },
    honestTradeoffs: [
      "Lasso and ElasticNet collapsed to 0.3993 RMSLE under the initial alpha grid, over-shrinking coefficients straight to the mean log price. Keeping that failure visible was more useful than quietly deleting it.",
      "Cabin Deck looked intuitively helpful on Titanic, but adding it dropped 5-fold CV from 0.839 to 0.835 due to sparse missingness, so it was explicitly rejected.",
    ],
  },
  {
    slug: "ugm-systems",
    appId: "004",
    barColor: "mint",
    category: "FRONTEND & UGM",
    badge: "UGM & APIS",
    title: "UGM APIS & FRONTEND SYSTEMS",
    tagline:
      "Production campus platforms, layered Go/Gin starter APIs, GDGOC UGM services, and Flutter mobile clients built with real teams.",
    summary:
      "Covers go-gin-anime-api-assignment, gdgoc-ugm-api, and hris-emyx-mobileFE alongside frontend leadership at FindIT! UGM and KPU KMTETI elections.",
    proofLine: "FINDIT! UGM · KPU KMTETI · GDGOC · FLUTTER",
    bannerSrc: "/assets/pixel-pop/banner-ugm-systems.png",
    bannerAlt: "Pixel art illustration of UGM web platforms, Go APIs, and mobile screens",
    diagramSrc: "/assets/diagrams/ugm-systems.svg",
    diagramAlt: "Rain World D2 diagram of UGM APIs, mobile clients, and campus web platforms",
    relicId: "shelter-homelab",
    techStack: ["Next.js", "TypeScript", "Go", "Gin", "Flutter", "Tailwind CSS"],
    repoUrl: "https://github.com/foxsys1/go-gin-anime-api-assignment",
    repoLabel: "foxsys1/go-gin-anime-api-assignment",
    extraRepos: [
      {
        label: "foxsys1/gdgoc-ugm-api",
        url: "https://github.com/foxsys1/gdgoc-ugm-api",
        note: "TypeScript backend API for GDGOC UGM",
      },
      {
        label: "foxsys1/hris-emyx-mobileFE",
        url: "https://github.com/foxsys1/hris-emyx-mobileFE",
        note: "Flutter HRIS mobile frontend client",
      },
    ],
    metrics: [
      { label: "FindIT! UGM", value: "Frontend Lead", detail: "2025 - Present · architecture & PR reviews" },
      { label: "KPU KMTETI", value: "Head of FE", detail: "2024 - 2025 · faculty election web app" },
      { label: "GDGOC UGM", value: "API + Client", detail: "2025 - 2026 · TS API & hackathon apps" },
      { label: "DTETI Training", value: "Instructor", detail: "2024 · frontend fundamentals cohort" },
    ],
    sections: {
      problem:
        "Student engineering projects fail during handoffs and launch spikes: inconsistent API contracts stall mobile clients, and unreviewed PRs break registration or voting pages on day one.",
      architecture:
        "Standardized clean-layer Go/Gin assignment templates, typed TypeScript endpoints for GDGOC UGM, structured Flutter client screens (HRIS Emyx), and component-driven Next.js platforms for FindIT! UGM and KPU KMTETI.",
      verification:
        "Enforced strict TypeScript boundaries, predictable response envelopes, pre-merge build checks, and mobile-first QA before every election or event release.",
      outcome:
        "Shipped calm, reliable launches across student cohorts and competitions while giving junior contributors clear starter repos and review habits.",
    },
    honestTradeoffs: [
      "Campus election and competition portals get zero soft-launch grace period; strict PR review checklists slowed down early merges but kept launch weeks regression-free.",
      "Coordinating web and Flutter clients across student schedules meant locking API contracts early even when backend features stayed intentionally lean.",
    ],
    subModules: [
      {
        id: "go-gin-anime",
        title: "go-gin-anime-api-assignment",
        role: "Backend Architecture & Template",
        period: "2026",
        detail: "Layered Go + Gin + GORM CRUD API with middleware, Swagger docs, and clean JSON response envelopes.",
        repoUrl: "https://github.com/foxsys1/go-gin-anime-api-assignment",
      },
      {
        id: "gdgoc-ugm-api",
        title: "gdgoc-ugm-api",
        role: "TypeScript Backend API",
        period: "2025 - 2026",
        detail: "REST backend services built for GDGOC UGM study cases and hackathon web/mobile clients.",
        repoUrl: "https://github.com/foxsys1/gdgoc-ugm-api",
      },
      {
        id: "hris-emyx",
        title: "hris-emyx-mobileFE",
        role: "Flutter Mobile Client",
        period: "2025 - 2026",
        detail: "Mobile HRIS frontend screens wired against typed REST endpoints for student team workflows.",
        repoUrl: "https://github.com/foxsys1/hris-emyx-mobileFE",
      },
      {
        id: "campus-leads",
        title: "FindIT! UGM & KPU KMTETI",
        role: "Frontend & Team Lead / Head of FE",
        period: "2024 - Present",
        detail: "Led UI architecture, PR standards, and high-traffic launch weeks for UGM annual IT competition and faculty elections.",
      },
    ],
  },
];

export const MESH_PROVIDERS: MeshProvider[] = [
  { id: "github", name: "GitHub Models", models: 14, latencyMs: 420, lane: "reason-free", priority: 1 },
  { id: "nvidia", name: "NVIDIA NIM", models: 18, latencyMs: 560, lane: "tool-free", priority: 2 },
  { id: "gemini", name: "Gemini Free", models: 6, latencyMs: 390, lane: "fast-free", priority: 3 },
  { id: "groq", name: "Groq LPU", models: 11, latencyMs: 180, lane: "fast-free", priority: 4 },
  { id: "cerebras", name: "Cerebras", models: 5, latencyMs: 145, lane: "fast-free", priority: 5 },
  { id: "openrouter", name: "OpenRouter Free", models: 16, latencyMs: 740, lane: "fallback", priority: 6 },
  { id: "mistral", name: "Mistral Free", models: 7, latencyMs: 510, lane: "reason-free", priority: 7 },
  { id: "cloudflare", name: "Workers AI", models: 9, latencyMs: 330, lane: "edge-free", priority: 8 },
  { id: "sambanova", name: "SambaNova", models: 6, latencyMs: 260, lane: "fast-free", priority: 9 },
];

export const ML_EXPERIMENTS: MlExperiment[] = [
  {
    id: "chess",
    numeral: "01",
    shortLabel: "LICHESS · 0.7491",
    name: "Lichess Move-20 Outcome Predictor",
    dataset: "20 GB Apr 2017 PGN stream · 38,148 train / 3,799 chronological test",
    primaryMetric: "0.7491",
    primaryLabel: "CatBoost Hold-out",
    baselineMetric: "0.6337",
    baselineLabel: "Elo Rule (0-ML)",
    validationBadge: "CHRONOLOGICAL SPLIT · ZERO LEAKAGE",
    summary:
      "Streamed 20 GB of raw Lichess games with python-chess and evaluated move-20 positional geometry strictly forward in time.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    findings: [
      { label: "CatBoost (Engineered)", value: "0.7491 acc", pct: 95, note: "+11.54% lift over pure Elo math on dated hold-out" },
      { label: "Ensemble Variant", value: "0.7486 acc", pct: 94, note: "Within 0.0005 of standalone CatBoost" },
      { label: "Logistic Curve (38k)", value: "0.6676 acc", pct: 80, note: "Linear baseline on identical chronological split" },
      { label: "Elo Rating Rule (0-ML)", value: "0.6337 acc", pct: 72, note: "Deterministic rating-gap floor" },
      { label: "Majority White (0-ML)", value: "0.5135 acc", pct: 54, note: "Class-balance sanity floor" },
    ],
    takeaway:
      "Timestamped splitting prevented future Elo leakage and proved positional geometry adds real predictive power beyond rating gaps.",
  },
  {
    id: "ames",
    numeral: "02",
    shortLabel: "AMES · 0.1135",
    name: "Ames Housing Regression (8 Regressors)",
    dataset: "8 tuned models · identical engineered features · 5-fold CV",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge Baseline",
    validationBadge: "5-FOLD CV · FAILURE LOGGED",
    summary:
      "Benchmarked eight regressors on identical features with RandomizedSearchCV, keeping the broken Lasso run visible.",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      { label: "CatBoost Regressor", value: "0.1135 RMSLE", pct: 94, note: "Lowest 5-fold CV error across all 8 regressors" },
      { label: "Ridge (L2 Linear)", value: "0.1182 RMSLE", pct: 88, note: "Strong regularized linear anchor" },
      {
        label: "Lasso & ElasticNet (FAIL)",
        value: "0.3993 RMSLE",
        pct: 32,
        note: "Over-regularized to predicting the mean log price under initial alpha grid",
        isFailure: true,
      },
    ],
    takeaway:
      "Logging the 0.3993 collapse openly caught total coefficient shrinkage instead of cherry-picking only green bars.",
  },
  {
    id: "titanic",
    numeral: "03",
    shortLabel: "TITANIC · 0.841",
    name: "Titanic In-Fold Ablation Ladder",
    dataset: "891 rows · 5-fold CV · 6-step incremental feature ablation",
    primaryMetric: "0.841",
    primaryLabel: "CatBoost 5-Fold CV",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    validationBadge: "IN-FOLD ENCODING · ABLATED",
    summary:
      "Computed target-derived ticket survival rates strictly inside each CV fold and pruned features that hurt generalization.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    findings: [
      { label: "Full Pipeline (CatBoost)", value: "0.841 acc", pct: 92, note: "Smoothed in-fold ticket survival rates, zero leakage" },
      {
        label: "Cabin Deck Feature (REJECTED)",
        value: "0.835 acc",
        pct: 80,
        note: "Dropped CV from 0.839 to 0.835; pruned from final model",
        isFailure: true,
      },
      { label: "Gender + Class Rule (0-ML)", value: "0.773 acc", pct: 72, note: "Deterministic domain floor kept on every run" },
    ],
    takeaway:
      "In-fold encoding wiped out optimistic CV bias and caught sparse noisy features before shipping.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01",
    period: "2025 - PRESENT",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    context: "Yogyakarta",
    outcome:
      "Lead student services web architecture, typed component standards, and contributor PR reviews for UGM's annual IT competition.",
    color: "blue",
    current: true,
  },
  {
    index: "02",
    period: "2025 - 2026",
    org: "GDGOC UGM",
    role: "Backend API & Study Case Contributor",
    context: "Community",
    outcome:
      "Built TypeScript backend endpoints (gdgoc-ugm-api), checkout flows, and Flutter hackathon/HRIS clients.",
    color: "mint",
  },
  {
    index: "03",
    period: "2024 - 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    context: "Faculty",
    outcome:
      "Owned the faculty student election web app from layout spec through voter verification flows and launch week.",
    color: "coral",
  },
  {
    index: "04",
    period: "2024",
    org: "DTETI Training",
    role: "Frontend Instructor",
    context: "Teaching",
    outcome:
      "Taught web engineering fundamentals to a UGM student cohort and handed off the production starter repository.",
    color: "yellow",
  },
  {
    index: "05",
    period: "2023",
    org: "Pentas Tunggal",
    role: "Web & Visual Systems",
    context: "Campus Production",
    outcome:
      "Shipped the production website and visual identity for a campus stage production.",
    color: "pink",
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: "infra",
    title: "HOMELAB & INFRA",
    color: "blue",
    description:
      "Constrained Linux servers, multi-provider $0 LLM routing, vector/KG storage, and automated verification.",
    items: ["Linux", "Docker", "Tailscale", "PostgreSQL", "pgvector", "Redis", "goss", "Git", "GitHub"],
  },
  {
    id: "backend",
    title: "BACKEND & WEB",
    color: "pink",
    description:
      "Handwritten layered Go/Gin APIs, TypeScript services, responsive Next.js frontends, and Flutter clients.",
    items: ["Go", "Gin", "GORM", "JWT", "TypeScript", "Next.js", "Tailwind CSS", "Flutter", "REST APIs"],
  },
  {
    id: "ml",
    title: "MEASURED ML & DATA",
    color: "yellow",
    description:
      "Chronological hold-outs, in-fold target encoding, gradient boosting, and honest failure reporting.",
    items: ["Python", "CatBoost", "Scikit-Learn", "Pandas", "NumPy", "python-chess", "PyTorch", "Jupyter"],
  },
];

export const VOXEL_RELICS: VoxelRelic[] = [
  {
    id: "shelter-homelab",
    name: "SHELTER HOMELAB ARCH",
    subtitle: "DUAL-NODE $0 BGP MESH",
    glbSrc: "/assets/models/shelter-homelab.glb",
    posterSrc: "/assets/models/shelter-homelab.png",
    projectSlug: "alfred-homelab-mesh",
    accent: "cyan",
    lore: "Concrete shelter housing laptopold and oldlaptop over a glowing cyan Tailscale bridge with hanging moss vines and a golden Karma halo.",
    specs: ["2 NODES", "90+ FREE MODELS", "23 GOSS CHECKS"],
  },
  {
    id: "chess-knight-relic",
    name: "CHESS KNIGHT RELIC",
    subtitle: "LICHESS 20 GB PREDICTOR",
    glbSrc: "/assets/models/chess-knight-relic.glb",
    posterSrc: "/assets/models/chess-knight-relic.png",
    projectSlug: "chess-move-prediction",
    accent: "crimson",
    lore: "Basalt and bone carved knight standing on a checkered plinth lit with cyan move-path runes representing chronological move-20 geometry.",
    specs: ["0.7491 ACC", "3,799 HOLD-OUT", "ZERO LEAKAGE"],
  },
  {
    id: "dune-spice-rack",
    name: "DUNE SPICE RACK",
    subtitle: "HANDWRITTEN GO/GIN API",
    glbSrc: "/assets/models/dune-spice-rack.glb",
    posterSrc: "/assets/models/dune-spice-rack.png",
    projectSlug: "dune-api",
    accent: "violet",
    lore: "Terracotta dune pedestal supporting a layered Go/Gin server tower with glowing cyan status LEDs and a floating golden JWT key.",
    specs: ["GO + GIN", "GORM + PG", "HANDWRITTEN JWT"],
  },
  {
    id: "alfred-sentinel-3d",
    name: "ALFRED SENTINEL 3D",
    subtitle: "CRT AUTOMATON CORE",
    glbSrc: "/assets/models/alfred-sentinel-3d.glb",
    posterSrc: "/assets/models/alfred-sentinel-3d.png",
    projectSlug: "ml-benchmarks",
    accent: "gold",
    lore: "Rusted steel CRT-Automaton sentinel with a smiling cyan visor, crimson bowtie, and orbiting golden Karma pearl sculpted in Froxel.",
    specs: ["FROXEL VOXEL", "THREE.JS PASS", "PIXELATED 3D"],
  },
];

export const SHELTER_ROUTES: ShelterRoute[] = [
  { id: "/", href: "/", code: "SH-01", name: "OUTSKIRTS PROFILE" },
  { id: "/projects", href: "/projects", code: "SH-02", name: "RELIC CATALOG" },
  { id: "/lab", href: "/lab", code: "SH-03", name: "VOXEL FORGE LAB" },
  { id: "/journey", href: "/journey", code: "SH-04", name: "UGM SPIRE" },
  { id: "/contact", href: "/contact", code: "SH-05", name: "SIGNAL TOWER" },
];

export function getRelicById(id: VoxelRelicId): VoxelRelic {
  return VOXEL_RELICS.find((relic) => relic.id === id) ?? VOXEL_RELICS[0];
}
