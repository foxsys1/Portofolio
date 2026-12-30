export interface Identity {
  fullName: string;
  shortName: string;
  roleTitle: string;
  headline: string;
  lead: string;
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

export interface ProofStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export type WorkCategory = "All" | "AI & Systems" | "ML Benchmarks" | "Backend & Web";

export interface CaseStudySections {
  problem: string;
  architecture: string;
  verification: string;
  outcome: string;
}

export interface WorkProject {
  slug: string;
  numeral: string;
  questCode: string;
  statusBadge: "LIVE" | "VERIFIED" | "SHIPPED" | "ACTIVE";
  title: string;
  category: Exclude<WorkCategory, "All">;
  spriteSrc: string;
  spriteAlt: string;
  featured?: boolean;
  tagline: string;
  summary: string;
  keyMetric: { label: string; value: string };
  highlights: { label: string; value: string }[];
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  diagramBase?: string;
  sections: CaseStudySections;
  chessBars?: { name: string; score: string; pct: number; best?: boolean }[];
  subItems?: {
    id: string;
    title: string;
    role: string;
    period?: string;
    detail: string;
    repoUrl?: string;
  }[];
}

export interface MeshStage {
  id: string;
  step: string;
  node: string;
  title: string;
  detail: string;
  tools: string[];
  command: string;
  normalLog: string;
  failoverLog: string;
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
  summary: string;
  repoUrl: string;
  repoLabel: string;
  validationBadge: string;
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
  current?: boolean;
}

export interface ToolkitGroup {
  id: "systems" | "ai-ml" | "backend-web";
  title: string;
  description: string;
  items: { name: string; iconSlug?: string }[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  shortName: "Yazid Ata",
  roleTitle: "AI Systems & Backend Engineer",
  headline: "I build self-hosted AI systems & leak-free ML.",
  lead:
    "Information Engineering student at UGM, Yogyakarta. I engineer resilient multi-node agent infrastructure on constrained Linux hardware, Go & TypeScript APIs, and tabular ML pipelines audited against zero-ML baselines.",
  affiliation: "Information Engineering @ UGM",
  institution: "Universitas Gadjah Mada (UGM)",
  location: "Yogyakarta, Indonesia",
  timezone: "UTC+7 (WIB)",
  email: "simonandreas769@gmail.com",
  githubUrl: "https://github.com/foxsys1",
  githubHandle: "github.com/foxsys1",
  linkedinUrl: "https://linkedin.com/in/yazid-ata",
  linkedinHandle: "/in/yazid-ata",
  availability: "Open for freelance & paid internships",
};

export const HERO_STATS: ProofStat[] = [
  {
    id: "mesh-routes",
    value: "90+",
    label: "Free LLM Routes",
    detail: "9 providers · $0 BGP mesh failover",
  },
  {
    id: "chess-acc",
    value: "0.7491",
    label: "Chess Hold-out Acc",
    detail: "CatBoost vs 0.6337 Elo baseline (+11.5%)",
  },
  {
    id: "lichess-stream",
    value: "38,148",
    label: "Lichess Games Parsed",
    detail: "20 GB PGN stream · 3,799 chronological test",
  },
  {
    id: "ugm-shipped",
    value: "3",
    label: "UGM Platforms Led",
    detail: "FindIT! UGM · KPU KMTETI · GDGOC",
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "alfred-ai-homelab",
    numeral: "01",
    questCode: "Q-01",
    statusBadge: "LIVE",
    title: "Alfred: Dual-Node AI Homelab & BGP LLM Mesh",
    category: "AI & Systems",
    spriteSrc: "/pixel/emblem-alfred.png",
    spriteAlt: "Pixel art server rack emblem for Alfred AI Homelab",
    featured: true,
    tagline:
      "Self-hosted autonomous agent infrastructure running on two 3.2 GiB Linux laptops with a $0 9-provider failover router and self-healing SRE doctor.",
    summary:
      "Engineered across two low-RAM Linux servers connected via Tailscale. Combines a custom BGP-style LLM mesh router across 90 free models (9 providers), a Postgres pgvector + BM25 knowledge graph, lossless context compaction, and a 4-tier Drain3/CBR self-healing SRE doctor.",
    keyMetric: { label: "Routing Floor", value: "$0 default · 90 free models" },
    highlights: [
      { label: "Hardware Budget", value: "3.2 GiB + 3.3 GiB RAM (Docker)" },
      { label: "Memory Layer", value: "Postgres pgvector HNSW + BM25 RRF" },
      { label: "SRE Verification", value: "goss (23 checks) + 7/7 chaos tests" },
    ],
    tags: ["Linux", "Docker", "Tailscale", "PostgreSQL", "pgvector", "Python", "n8n"],
    diagramBase: "alfred-architecture",
    sections: {
      problem:
        "Autonomous AI agents break quickly on free-tier APIs: single endpoints hit rate limits (429), long sessions blow context windows, and silent service failures cause hallucinated status reports.",
      architecture:
        "Split control and worker planes across two constrained Linux nodes over Tailscale. Node 1 runs Hermes Agent (lossless context compaction + reversibility guard hook) and a custom 96 MiB BGP-style LLM mesh router scoring 90 free routes across 9 providers with 24h dead-model tombstoning. Node 2 runs PostgreSQL (pgvector HNSW + BM25 hybrid knowledge graph), Redis queues, Browserless Chromium, SearXNG, and n8n.",
      verification:
        "Enforced a Hypothesis-Zero DevOps harness: 23 static goss infrastructure and negative-auth assertions, a 7-fault chaos benchmark suite, an anti-hallucination output verifier, and a 4-tier autonomous SRE doctor backed by Drain3 log distillation and pgvector case-based reasoning.",
      outcome:
        "Runs unattended 24/7 in Yogyakarta at $0 default inference spend while orchestrating research, code edits, design assets (including the pixel art and D2 diagrams on this portfolio), and audited deployments.",
    },
  },
  {
    slug: "chess-move-predictor",
    numeral: "02",
    questCode: "Q-02",
    statusBadge: "VERIFIED",
    title: "Lichess 20 GB Chess Move Predictor",
    category: "ML Benchmarks",
    spriteSrc: "/pixel/emblem-chess.png",
    spriteAlt: "Pixel art chess knight and evaluation bar emblem",
    featured: true,
    tagline:
      "Chronological hold-out study proving engineered move-20 board geometry beats pure Elo rating math by +11.54% across 20 GB of streamed games.",
    summary:
      "Streamed the 20 GB April 2017 Lichess PGN archive with python-chess, extracting move-20 positional features across 38,148 training games and locking the last 3,799 games into a strict timestamped hold-out to prevent future rating leakage.",
    keyMetric: { label: "CatBoost Hold-out", value: "0.7491 vs 0.6337 Elo" },
    highlights: [
      { label: "Corpus Streamed", value: "20 GB Lichess PGN Archive" },
      { label: "Split Discipline", value: "38,148 train / 3,799 dated test" },
      { label: "Lift Over Elo", value: "+0.1154 accuracy on hold-out" },
    ],
    tags: ["Python", "CatBoost", "python-chess", "Scikit-Learn", "Streaming ETL"],
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    diagramBase: "ml-pipeline",
    sections: {
      problem:
        "Random train-test splits on chess archives quietly leak future player Elo trajectories and opening meta backward in time, inflating apparent model performance.",
      architecture:
        "Built a memory-safe streaming PGN parser using python-chess to extract move-20 board geometry, material balance, king safety, and activity features directly from the 20 GB archive without loading it into RAM.",
      verification:
        "Locked the final 3,799 games strictly by timestamp and evaluated every model against transparent zero-ML floors: Majority White (0.5135), deterministic Elo Rating Rule (0.6337), and a Logistic learning curve (0.6676).",
      outcome:
        "CatBoost reached 0.7491 accuracy (with an ensemble right beside it at 0.7486), proving +11.54 percentage points of real positional lift over rating math alone.",
    },
    chessBars: [
      { name: "CatBoost (Engineered)", score: "0.7491", pct: 95, best: true },
      { name: "Ensemble Variant", score: "0.7486", pct: 94.5 },
      { name: "Logistic Curve (38k)", score: "0.6676", pct: 81 },
      { name: "Elo Rating Rule (0-ML)", score: "0.6337", pct: 74 },
      { name: "Majority White (0-ML)", score: "0.5135", pct: 54 },
    ],
  },
  {
    slug: "go-gin-and-campus-apis",
    numeral: "03",
    questCode: "Q-03",
    statusBadge: "SHIPPED",
    title: "Go/Gin REST Architecture & Full-Stack APIs",
    category: "Backend & Web",
    spriteSrc: "/pixel/emblem-api.png",
    spriteAlt: "Pixel art terminal REST API emblem",
    featured: true,
    tagline:
      "Clean-architecture Go/Gin CRUD APIs, GDGOC UGM backend services, and Flutter mobile clients built around explicit contracts.",
    summary:
      "Designed layered backend architectures separating handlers, services, repositories, middleware, and Swagger specs in Go/Gin, alongside TypeScript REST APIs and Flutter clients for GDGOC UGM and KosCheck.",
    keyMetric: { label: "Stack Span", value: "Go / Gin · TypeScript · Flutter" },
    highlights: [
      { label: "Go Backend", value: "Gin + GORM + Middleware + Swagger" },
      { label: "GDGOC UGM", value: "TypeScript API + Hackathon Flutter FE" },
      { label: "Mobile Client", value: "KosCheck & HRIS Flutter Interfaces" },
    ],
    tags: ["Go", "Gin", "TypeScript", "Next.js", "Flutter", "REST API"],
    repoUrl: "https://github.com/foxsys1/go-gin-anime-api-assignment",
    repoLabel: "foxsys1/go-gin-anime-api-assignment",
    sections: {
      problem:
        "Student backend projects frequently mix HTTP handlers, database queries, and ad-hoc JSON responses into one brittle file, making frontend/mobile integration painful.",
      architecture:
        "Structured clean-layer REST backends (`cmd/`, `internal/handlers`, `service`, `repository`, `middleware`, `pkg/response`) with OpenAPI/Swagger documentation in Go/Gin, and typed TypeScript endpoints for GDGOC UGM web and Flutter mobile consumers.",
      verification:
        "Standardized response envelopes, input validation, Makefile test/build targets, and live Vercel API deployments so client apps consume deterministic contracts.",
      outcome:
        "Delivered reusable backend templates for cohort assignments and production API-backed student apps across Flutter and Next.js.",
    },
    subItems: [
      {
        id: "go-gin",
        title: "Go / Gin Anime CRUD API",
        role: "Backend Architecture & Template",
        period: "2026",
        detail: "Clean layered Go + Gin + GORM + Swagger starter with auth/CORS/logging middleware and standardized JSON envelopes.",
        repoUrl: "https://github.com/foxsys1/go-gin-anime-api-assignment",
      },
      {
        id: "gdgoc-api",
        title: "GDGOC UGM API & Hackathon Client",
        role: "Backend API & Mobile/Web FE",
        period: "2025 - 2026",
        detail: "Deployed TypeScript backend endpoints paired with Flutter storefront and hackathon frontend workflows.",
        repoUrl: "https://github.com/foxsys1/gdgoc-ugm-api",
      },
      {
        id: "koscheck",
        title: "KosCheck & HRIS Mobile FE",
        role: "Flutter Client + REST Contract",
        period: "2025 - 2026",
        detail: "Structured student boarding-house inspection app and mobile HRIS screens backed by typed REST endpoints.",
        repoUrl: "https://github.com/foxsys1/hris-emyx-mobileFE",
      },
    ],
  },
  {
    slug: "ugm-campus-platforms",
    numeral: "04",
    questCode: "Q-04",
    statusBadge: "ACTIVE",
    title: "FindIT! UGM & KPU KMTETI Production Platforms",
    category: "Backend & Web",
    spriteSrc: "/pixel/emblem-campus.png",
    spriteAlt: "Pixel art monitor grid emblem for UGM campus platforms",
    featured: true,
    tagline:
      "Leading frontend engineering, PR standards, and high-traffic launch weeks for UGM faculty elections and annual IT events.",
    summary:
      "Owned frontend architecture and code reviews for FindIT! UGM (Frontend & Team Lead) and shipped the KPU KMTETI faculty election platform end-to-end as Head of Frontend under real student traffic spikes.",
    keyMetric: { label: "Leadership", value: "Frontend Lead & Head of FE" },
    highlights: [
      { label: "FindIT! UGM", value: "Frontend & Team Lead (2025 - Present)" },
      { label: "KPU KMTETI", value: "Head of Frontend (2024 - 2025)" },
      { label: "DTETI Training", value: "Frontend Instructor (2024)" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PR Review", "Team Lead"],
    sections: {
      problem:
        "Campus elections and national IT competition portals get zero soft-launch grace period: registration and voting surges hit immediately while multiple student contributors merge PRs in parallel.",
      architecture:
        "Established strict TypeScript component boundaries, predictable state management, responsive mobile-first flows, and structured pull-request review checklists across contributors.",
      verification:
        "Ran pre-merge typecheck, build verification, and end-to-end voter/registration flow audits ahead of every launch window.",
      outcome:
        "Delivered calm, zero-drama launches for UGM student elections and annual IT events, forging the verification discipline I apply to distributed systems and ML today.",
    },
    subItems: [
      {
        id: "findit",
        title: "FindIT! UGM",
        role: "Frontend & Team Lead",
        period: "2025 - Present",
        detail: "Student services web platform for UGM's annual IT competition. Own component architecture and contributor code reviews.",
      },
      {
        id: "kpu",
        title: "KPU KMTETI",
        role: "Head of Frontend",
        period: "2024 - 2025",
        detail: "Faculty student election platform built from wireframe through voter verification flows and launch week.",
      },
    ],
  },
];

export const MESH_STAGES: MeshStage[] = [
  {
    id: "ingress",
    step: "01",
    node: "Tailscale Mesh",
    title: "Telegram & HMAC Webhooks",
    detail:
      "Commands, cron jobs, and Beszel/n8n alerts enter through authenticated Tailscale endpoints with zero raw ports exposed to the public internet.",
    tools: ["Telegram Bot", "HMAC Webhooks", "Tailscale Funnel"],
    command: "$ curl -s http://100.92.45.117:20129/health/mesh",
    normalLog: "200 OK · mesh=healthy · healthy_free=90/90 · paid_gate=LOCKED ($0)",
    failoverLog: "200 OK · ingress queued · alert dispatched to Telegram (/mesh status)",
  },
  {
    id: "hermes",
    step: "02",
    node: "laptopold (3.2 GiB)",
    title: "Hermes Agent + Lossless Context",
    detail:
      "Executes multi-turn tool chains with LCM lossless compaction, AST codebase indexing, and a fail-closed reversibility guard hook.",
    tools: ["Hermes v1.0.8", "hermes-lcm", "reversibility-guard"],
    command: "$ alfred-eval --fast && hermes hooks doctor",
    normalLog: "5/5 PASSED (0.03s) · MEMORY.md=1182/2200B · hooks=healthy",
    failoverLog: "repair_guard: attempt #1 locked -> preflight verified -> resuming turn",
  },
  {
    id: "mesh",
    step: "03",
    node: "laptopold :20129",
    title: "BGP-Style $0 LLM Mesh Router",
    detail:
      "Scores 90 free candidates across 9 providers via EWMA latency and success rate, separating fast chat from deep tool-calling lanes.",
    tools: ["9Router", "EWMA Scoring", "24h Tombstones"],
    command: "$ router.select(lane='reason-free', sticky_ttl='30m')",
    normalLog: "route=gh/gpt-4.1 · ttft=1.42s · finish_reason=stop · cost=$0.00",
    failoverLog: "429 on gemini -> tombstoned 15m -> rotated to nvidia/nemotron-ultra · 200 OK ($0.00)",
  },
  {
    id: "oldlaptop",
    step: "04",
    node: "oldlaptop (3.3 GiB)",
    title: "Postgres pgvector KG & SRE Doctor",
    detail:
      "Hybrid HNSW + BM25 memory recall, Drain3 log clustering, and 4-tier deterministic self-healing with automatic git rollback.",
    tools: ["pgvector HNSW", "Drain3 CBR", "goss (23 checks)"],
    command: "$ alfred-tool-bench --smoke && alfred-doctor status",
    normalLog: "goss=23/23 PASS · pgvector=UP (384d) · chaos=7/7 caught · RAM=1.4GiB free",
    failoverLog: "doctor Tier-1: quarantined dead provider -> reloaded mesh -> goss 23/23 GREEN",
  },
];

export const ML_EXPERIMENTS: MlExperiment[] = [
  {
    id: "chess",
    numeral: "01",
    shortLabel: "Chess · 0.7491",
    name: "Lichess Move-20 Outcome Predictor",
    dataset: "20 GB Apr 2017 PGN stream · 38,148 train / 3,799 chronological test",
    primaryMetric: "0.7491",
    primaryLabel: "CatBoost Hold-out",
    baselineMetric: "0.6337",
    baselineLabel: "Elo Rating Rule (0-ML)",
    summary:
      "Streamed 20 GB of raw Lichess games with python-chess and evaluated engineered move-20 board geometry strictly forward in time against deterministic zero-ML baselines.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    validationBadge: "Chronological Split · Zero Leakage",
    findings: [
      { label: "CatBoost (Engineered)", value: "0.7491 acc", pct: 95, note: "+0.1154 lift over pure Elo math on dated hold-out" },
      { label: "Ensemble Variant", value: "0.7486 acc", pct: 94, note: "Within 0.0005 of standalone CatBoost" },
      { label: "Logistic Curve (38k)", value: "0.6676 acc", pct: 80, note: "Linear baseline on identical chronological split" },
      { label: "Elo Rating Rule (0-ML)", value: "0.6337 acc", pct: 72, note: "Deterministic rating-gap floor" },
      { label: "Majority White (0-ML)", value: "0.5135 acc", pct: 54, note: "Class-balance floor" },
    ],
    takeaway:
      "Timestamped splitting prevented future player-rating leakage and proved positional geometry adds genuine signal beyond Elo.",
  },
  {
    id: "ames",
    numeral: "02",
    shortLabel: "Ames · 0.1135",
    name: "Ames Housing Regression (8 Regressors)",
    dataset: "8 tuned models · identical engineered features · 5-fold CV · 1,459 test rows",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge Baseline",
    summary:
      "Benchmarked eight regressors via RandomizedSearchCV on identical features under 5-fold CV, logging failure modes openly alongside winning models.",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    validationBadge: "5-Fold CV · Failure Logged",
    findings: [
      { label: "CatBoost Regressor", value: "0.1135 RMSLE", pct: 94, note: "Lowest 5-fold CV error across all 8 regressors" },
      { label: "Ridge (L2 Linear)", value: "0.1182 RMSLE", pct: 88, note: "Clean regularized linear benchmark" },
      { label: "Lasso & ElasticNet (Failure)", value: "0.3993 RMSLE", pct: 32, note: "Over-regularized to predicting the mean log price", isFailure: true },
    ],
    takeaway:
      "Keeping failed runs visible caught total coefficient shrinkage at 0.3993 RMSLE under the initial alpha grid instead of cherry-picking.",
  },
  {
    id: "titanic",
    numeral: "03",
    shortLabel: "Titanic · 0.841",
    name: "Titanic In-Fold Ablation Ladder",
    dataset: "891 rows · 5-fold CV · 6-step incremental feature ablation",
    primaryMetric: "0.841",
    primaryLabel: "CatBoost 5-Fold CV",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    summary:
      "Built a 6-step ablation ladder computing target-derived ticket survival rates strictly inside each CV fold and pruning features that hurt generalization.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    validationBadge: "In-Fold Encoding · Ablated",
    findings: [
      { label: "Full Pipeline (CatBoost)", value: "0.841 acc", pct: 92, note: "Smoothed in-fold ticket survival rates, zero leakage" },
      { label: "Cabin Deck Feature (Rejected)", value: "0.835 acc", pct: 82, note: "Dropped CV from 0.839; pruned from final model", isFailure: true },
      { label: "Gender + Class Rule (0-ML)", value: "0.773 acc", pct: 74, note: "Deterministic domain floor kept on every experiment" },
    ],
    takeaway:
      "Computing target encodings strictly inside folds eliminated optimistic CV bias and caught noisy features before shipping.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01",
    period: "2025 – Present",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    context: "Yogyakarta",
    outcome: "Lead student services web architecture, typed component standards, and contributor PR reviews.",
    current: true,
  },
  {
    index: "02",
    period: "2025 – 2026",
    org: "GDGOC UGM",
    role: "Backend API & Study Case Contributor",
    context: "Community",
    outcome: "Built deployed TypeScript APIs, storefront checkout flows, and Flutter hackathon/KosCheck clients.",
  },
  {
    index: "03",
    period: "2024 – 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    context: "Faculty",
    outcome: "Owned the faculty student election web app from layout spec through voter flows and launch week.",
  },
  {
    index: "04",
    period: "2024",
    org: "DTETI Training",
    role: "Frontend Instructor",
    context: "Teaching",
    outcome: "Taught web engineering fundamentals to a UGM student cohort and handed off the production starter repo.",
  },
  {
    index: "05",
    period: "2023",
    org: "Pentas Tunggal",
    role: "Web & Visual Systems",
    context: "Project",
    outcome: "Shipped the production website and visual identity for a campus stage production.",
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: "systems",
    title: "AI Systems & Infrastructure",
    description: "Self-hosted Linux servers, multi-provider LLM failover, vector/KG memory, and zero-downtime ops.",
    items: [
      { name: "Linux", iconSlug: "linux" },
      { name: "Docker", iconSlug: "docker" },
      { name: "Tailscale", iconSlug: "tailscale" },
      { name: "PostgreSQL", iconSlug: "postgresql" },
      { name: "n8n", iconSlug: "n8n" },
      { name: "FastAPI", iconSlug: "fastapi" },
      { name: "Git", iconSlug: "git" },
      { name: "GitHub", iconSlug: "github" },
      { name: "Vercel", iconSlug: "vercel" },
      { name: "pgvector / Redis" },
    ],
  },
  {
    id: "ai-ml",
    title: "Measured Machine Learning",
    description: "Chronological splits, in-fold target encoding, gradient boosting, and honest failure logging.",
    items: [
      { name: "Python", iconSlug: "python" },
      { name: "PyTorch", iconSlug: "pytorch" },
      { name: "Scikit-Learn", iconSlug: "scikitlearn" },
      { name: "Pandas", iconSlug: "pandas" },
      { name: "NumPy", iconSlug: "numpy" },
      { name: "Jupyter", iconSlug: "jupyter" },
      { name: "Kaggle", iconSlug: "kaggle" },
      { name: "CatBoost" },
      { name: "python-chess" },
    ],
  },
  {
    id: "backend-web",
    title: "Backend APIs & Interfaces",
    description: "Layered Go & TypeScript APIs paired with sharp, responsive web and Flutter clients.",
    items: [
      { name: "Go / Gin" },
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Next.js", iconSlug: "nextdotjs" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
      { name: "Flutter", iconSlug: "flutter" },
      { name: "Swagger / OpenAPI" },
    ],
  },
];
