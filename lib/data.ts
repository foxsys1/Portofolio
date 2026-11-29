export interface Identity {
  fullName: string;
  shortName: string;
  wordmark: string;
  positioningHeadline: string;
  positioningSubline: string;
  affiliation: string;
  location: string;
  timezone: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  availability: string;
  marqueeItems: string[];
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  circled: boolean; // true ONLY for "0.7491" and "38,148"
}

export interface IndexSection {
  num: string;
  label: string;
  href: string;
  sectionId: string;
}

export type WorkCategory =
  | "All"
  | "AI & Automation"
  | "ML Systems"
  | "Web Platforms";

export interface WorkProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  featured?: boolean;
  summary: string;
  image?: { src: string; alt: string };
  highlights: { label: string; value: string }[];
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  subItems?: {
    id: string;
    title: string;
    roleOrScope: string;
    detail: string;
    period?: string;
    metrics?: { k: string; v: string }[];
  }[];
  chessBars?: {
    name: string;
    score: string;
    pct: number;
    best?: boolean;
  }[];
}

export interface PipelineNode {
  id: string;
  step: string;
  stage: string;
  title: string;
  shortTitle: string;
  summary: string;
  tools: string[];
  tone: "terracotta" | "teal" | "cream";
}

export interface MlExperiment {
  id: string;
  index: string;
  name: string;
  dataset: string;
  primaryMetric: string;
  primaryLabel: string;
  baselineMetric: string;
  baselineLabel: string;
  summary: string;
  repoUrl: string;
  repoLabel: string;
  bars?: { name: string; score: string; pct: number; best?: boolean }[];
  findings: { label: string; value: string; note: string }[];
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

export interface ToolkitItem {
  name: string;
  iconSlug?: string; // maps to public/icons/<slug>.svg
  badge?: string;
}

export interface ToolkitGroup {
  id: "languages" | "ml" | "infra";
  label: string;
  description: string;
  pillTone: "terra" | "amber" | "teal";
  items: ToolkitItem[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  shortName: "Yazid Ata",
  wordmark: "yazid.ata",
  positioningHeadline: "AI pipelines & measured ML systems.",
  positioningSubline:
    "Self-hosted agent automation, leak-free tabular benchmarks, and production interfaces engineered from Yogyakarta.",
  affiliation: "Information Engineering @ UGM",
  location: "Yogyakarta, Indonesia",
  timezone: "UTC+7",
  email: "simonandreas769@gmail.com",
  githubUrl: "https://github.com/foxsys1",
  githubHandle: "github.com/foxsys1",
  linkedinUrl: "https://linkedin.com/in/yazid-ata",
  linkedinHandle: "linkedin.com/in/yazid-ata",
  availability: "Available for freelance + paid internships",
  marqueeItems: [
    "AVAILABLE FOR FREELANCE + PAID INTERNSHIPS",
    "AI/ML + AUTOMATION ENGINEER",
    "UGM YOGYAKARTA UTC+7",
    "CHESS CATBOOST 0.7491 VS 0.6337 ELO",
    "SELF-HOSTED N8N + HERMES + 9ROUTER",
  ],
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "ML Lab", href: "#ml-lab" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_METRICS: HeroMetric[] = [
  {
    id: "chess-score",
    value: "0.7491",
    label: "Chess Hold-out",
    detail: "CatBoost vs 0.6337 Elo rule",
    circled: true,
  },
  {
    id: "lichess-games",
    value: "38,148",
    label: "Parsed Lichess Games",
    detail: "+ 3,799 chronological test",
    circled: true,
  },
  {
    id: "campus-platforms",
    value: "3",
    label: "Campus Platforms",
    detail: "FindIT!, KPU KMTETI, GDGOC",
    circled: false,
  },
];

export const INDEX_SECTIONS: IndexSection[] = [
  { num: "00", label: "Intro", href: "#intro", sectionId: "intro" },
  { num: "01", label: "Work", href: "#work", sectionId: "work" },
  { num: "02", label: "ML Lab", href: "#ml-lab", sectionId: "ml-lab" },
  {
    num: "03",
    label: "Experience",
    href: "#experience",
    sectionId: "experience",
  },
  { num: "04", label: "Toolkit", href: "#toolkit", sectionId: "toolkit" },
  { num: "05", label: "Contact", href: "#contact", sectionId: "contact" },
];

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "ingress",
    step: "01",
    stage: "INGRESS",
    title: "Telegram / Webhooks",
    shortTitle: "Telegram / Webhooks",
    summary:
      "Receives messaging triggers, Telegram commands, and external webhook payloads into a private self-hosted entry point.",
    tools: ["Telegram Bot", "Webhooks", "Tailscale"],
    tone: "cream",
  },
  {
    id: "orchestration",
    step: "02",
    stage: "ORCHESTRATION",
    title: "n8n + Hermes Agent",
    shortTitle: "n8n + Hermes Agent",
    summary:
      "Coordinates stateful workflow branches, schedules autonomous agent turns, and manages tool context across tasks.",
    tools: ["n8n", "Hermes Agent", "Docker"],
    tone: "terracotta",
  },
  {
    id: "failover",
    step: "03",
    stage: "FAILOVER",
    title: "9Router Fallback",
    shortTitle: "9Router Fallback",
    summary:
      "Routes model calls across multiple providers with automatic quota failover and retry loops back into orchestration.",
    tools: ["9Router", "Multi-Provider LLM", "Retry Queue"],
    tone: "teal",
  },
  {
    id: "execution",
    step: "04",
    stage: "EXECUTION",
    title: "Antigravity CLI / GitHub / Vercel",
    shortTitle: "Antigravity / GitHub / Vercel",
    summary:
      "Executes code edits, runs verification builds, pushes commits to GitHub, and ships production deployments on Vercel.",
    tools: ["Antigravity CLI", "GitHub", "Vercel"],
    tone: "cream",
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "agent-stack",
    index: "01",
    title: "Autonomous AI Agent & Automation Stack",
    category: "AI & Automation",
    featured: true,
    summary:
      "Self-hosted multi-agent infrastructure connecting Telegram and webhook triggers through n8n, Hermes Agent, and 9Router failover directly into Antigravity CLI, GitHub, and Vercel.",
    image: {
      src: "/assets/agent-stack.png",
      alt: "Hardware routing module representing the self-hosted AI agent and automation stack",
    },
    highlights: [
      { label: "Resilience", value: "9Router Multi-Provider Failover" },
      { label: "Mesh Infra", value: "Docker + Tailscale Private Mesh" },
    ],
    tags: ["n8n", "Python", "TypeScript", "9Router", "Docker", "Tailscale"],
  },
  {
    id: "chess-predictor",
    index: "02",
    title: "Chess Move Predictor",
    category: "ML Systems",
    summary:
      "Streamed the 20 GB Lichess April 2017 archive via python-chess at move 20 positions. Evaluated on 38,148 training games and a 3,799 chronological hold-out split.",
    image: {
      src: "/assets/chess-board.png",
      alt: "Chess king piece framed in warm studio lighting for the move prediction study",
    },
    highlights: [
      { label: "CatBoost", value: "0.7491 Hold-out" },
      { label: "Elo Baseline", value: "0.6337 No-ML Rule" },
    ],
    chessBars: [
      { name: "CatBoost (Engineered)", score: "0.7491", pct: 95, best: true },
      { name: "Ensemble", score: "0.7486", pct: 94.5 },
      { name: "Elo Rating Rule", score: "0.6337", pct: 74 },
      { name: "Majority (White)", score: "0.5135", pct: 54 },
    ],
    tags: ["Python", "CatBoost", "python-chess", "20 GB Stream"],
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
  },
  {
    id: "campus-platforms",
    index: "03",
    title: "FindIT! UGM & KPU KMTETI Platforms",
    category: "Web Platforms",
    summary:
      "Frontend engineering is the origin story behind my systems work: shipping student-facing campus infrastructure with clean interfaces, PR review discipline, and zero-drama deploys.",
    highlights: [
      { label: "FindIT! UGM", value: "Frontend & Team Lead" },
      { label: "KPU KMTETI", value: "Head of Frontend" },
    ],
    subItems: [
      {
        id: "findit",
        title: "FindIT! UGM",
        roleOrScope: "Frontend & Team Lead",
        period: "2025 - Present",
        detail:
          "Production student services interface for UGM's annual IT event. Own architecture decisions, UI consistency, and frontend code review.",
        metrics: [
          { k: "Scope", v: "Student Services UI" },
          { k: "Ownership", v: "PR & Code Review" },
        ],
      },
      {
        id: "kpu",
        title: "KPU KMTETI",
        roleOrScope: "Head of Frontend",
        period: "2024 - 2025",
        detail:
          "Faculty student election tooling engineered end-to-end, from initial layout systems and voter flows through production deployment.",
        metrics: [
          { k: "Scope", v: "Faculty Election Web" },
          { k: "Delivery", v: "Layout to Deploy" },
        ],
      },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "koscheck-gdgoc",
    index: "04",
    title: "KosCheck & GDGOC UGM API",
    category: "Web Platforms",
    summary:
      "Community-built student tools and backend services shipped through GDGOC UGM study cases, pairing client applications with dedicated REST APIs.",
    highlights: [
      { label: "KosCheck", value: "Flutter + Backend API" },
      { label: "GDGOC UGM", value: "API + E-Commerce Storefront" },
    ],
    subItems: [
      {
        id: "koscheck",
        title: "KosCheck",
        roleOrScope: "Flutter + Backend API",
        detail:
          "Boarding-house checker built for university students with a Flutter client backed by a dedicated REST API.",
      },
      {
        id: "gdgoc",
        title: "GDGOC UGM Study Case",
        roleOrScope: "Backend API & Storefront",
        detail:
          "Community study-case backend API paired with an e-commerce storefront engineered for clean state and checkout flows.",
      },
    ],
    tags: ["Flutter", "REST API", "TypeScript", "E-Commerce"],
    repoUrl: "https://github.com/foxsys1",
    repoLabel: "github.com/foxsys1",
  },
];

export const ML_EXPERIMENTS: MlExperiment[] = [
  {
    id: "chess",
    index: "01",
    name: "Chess Move Predictor",
    dataset: "20 GB Lichess Apr 2017 stream · 38,148 train / 3,799 chronological test",
    primaryMetric: "0.7491",
    primaryLabel: "CatBoost Hold-out",
    baselineMetric: "0.6337",
    baselineLabel: "Elo Rating Rule",
    summary:
      "Parsed move 20 board states from a 20 GB Lichess PGN stream using python-chess. Benchmarked engineered positional features on a strict chronological hold-out split against Elo and majority baselines.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    bars: [
      { name: "CatBoost (Engineered)", score: "0.7491", pct: 95, best: true },
      { name: "Ensemble", score: "0.7486", pct: 94.5 },
      { name: "Elo Rating Rule", score: "0.6337", pct: 74 },
      { name: "Majority (White)", score: "0.5135", pct: 54 },
    ],
    findings: [
      {
        label: "CatBoost (Engineered)",
        value: "0.7491 acc",
        note: "Outperforms non-ML Elo rule by +0.1154 on dated hold-out",
      },
      {
        label: "Ensemble Variant",
        value: "0.7486 acc",
        note: "Tracks within 0.0005 of standalone CatBoost",
      },
      {
        label: "Elo & Majority Rules",
        value: "0.6337 / 0.5135",
        note: "Honest rule baselines establish real positional signal",
      },
    ],
    takeaway:
      "Evaluating chronologically rather than randomly prevented temporal leakage across rating pools and confirmed positional features add substantial lift over Elo alone.",
  },
  {
    id: "ames",
    index: "02",
    name: "Ames Housing Regression",
    dataset: "8 regressors · identical engineered features · 5-fold CV",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge RMSLE",
    summary:
      "Eight regression models benchmarked on identical engineered features using 5-fold cross-validation, contrasting CatBoost and Ridge against regularized linear collapse.",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      {
        label: "CatBoost Regressor",
        value: "0.1135 RMSLE",
        note: "Lowest 5-fold CV error across 8 tuned models",
      },
      {
        label: "Ridge Baseline",
        value: "0.1182 RMSLE",
        note: "Strong regularized linear benchmark close behind",
      },
      {
        label: "Lasso & ElasticNet",
        value: "0.3993 RMSLE",
        note: "Collapsed to log-target std dev by predicting the mean",
      },
    ],
    takeaway:
      "Recording failure cases matters: Lasso and ElasticNet hitting 0.3993 revealed full shrinkage to the mean log price under the initial search grid.",
  },
  {
    id: "titanic",
    index: "03",
    name: "Titanic Survival Baseline",
    dataset: "891 rows · 5-fold CV · incremental ablation ladder",
    primaryMetric: "0.841",
    primaryLabel: "CatBoost 5-Fold CV",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    summary:
      "Disciplined incremental ablation measuring engineered feature blocks inside each CV fold against a transparent zero-ML rule so every point of gain is verified.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    findings: [
      {
        label: "Full Pipeline (CatBoost)",
        value: "0.841 acc",
        note: "Uses smoothed in-fold ticket survival rate with zero leakage",
      },
      {
        label: "Deck Extraction Variant",
        value: "0.835 acc",
        note: "Dropped from 0.839 and was rejected after ablation",
      },
      {
        label: "Gender + Class Rule",
        value: "0.773 acc",
        note: "Simple deterministic baseline without ML",
      },
    ],
    takeaway:
      "Fitting target-derived ticket survival features strictly inside each fold prevented validation leakage while showing when to drop noisy features like cabin deck.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01",
    period: "2025 - Present",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    context: "Yogyakarta",
    outcome: "Ship the student services interface, own frontend code review.",
    current: true,
  },
  {
    index: "02",
    period: "2025",
    org: "GDGOC UGM",
    role: "Study Case & API Contributor",
    context: "Community",
    outcome:
      "Built KosCheck and e-commerce study case backend and frontend.",
  },
  {
    index: "03",
    period: "2024 - 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    context: "Faculty",
    outcome: "Election tooling for the faculty, from layout to deploy.",
  },
  {
    index: "04",
    period: "2024",
    org: "DTETI Training",
    role: "Frontend Instructor",
    context: "Teaching",
    outcome:
      "Taught a cohort frontend fundamentals and handed off the production repo.",
  },
  {
    index: "05",
    period: "2023",
    org: "Pentas Tunggal",
    role: "Stage & Web",
    context: "Project",
    outcome: "Production site and visual identity for a campus performance.",
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Core application languages and UI frameworks.",
    pillTone: "terra",
    items: [
      { name: "Python", iconSlug: "python" },
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Next.js", iconSlug: "nextdotjs" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
    ],
  },
  {
    id: "ml",
    label: "ML",
    description: "Modeling, feature pipelines, and experiment tooling.",
    pillTone: "amber",
    items: [
      { name: "PyTorch", iconSlug: "pytorch" },
      { name: "CatBoost" },
      { name: "python-chess" },
    ],
  },
  {
    id: "infra",
    label: "Infra",
    description: "Self-hosted automation, APIs, containers, and deployment.",
    pillTone: "teal",
    items: [
      { name: "n8n", iconSlug: "n8n" },
      { name: "FastAPI", iconSlug: "fastapi" },
      { name: "Docker", iconSlug: "docker" },
      { name: "PostgreSQL", iconSlug: "postgresql" },
      { name: "Git", iconSlug: "git" },
      { name: "Linux", iconSlug: "linux" },
      { name: "Vercel", iconSlug: "vercel" },
    ],
  },
];
