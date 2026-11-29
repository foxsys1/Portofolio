export interface Identity {
  fullName: string;
  shortName: string;
  wordmark: string;
  positioningHeadline: string;
  positioningSubline: string;
  affiliation: string;
  institution: string;
  degreeProgram: string;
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
  laurelFramed: boolean;
}

export interface ChapterItem {
  numeral: string;
  label: string;
  href: string;
  sectionId: string;
}

export type WorkCategory =
  | "All"
  | "AI & Automation"
  | "ML Systems"
  | "Origin Platforms";

export interface WorkProject {
  id: string;
  numeral: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  featured?: boolean;
  summary: string;
  image?: {
    src: string;
    alt: string;
    plateLabel: string;
    caption: string;
  };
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
  roman: string;
  stage: string;
  title: string;
  shortTitle: string;
  summary: string;
  tools: string[];
  tone: "terracotta" | "aegean" | "bronze";
}

export interface MlExperiment {
  id: string;
  numeral: string;
  name: string;
  dataset: string;
  primaryMetric: string;
  primaryLabel: string;
  baselineMetric: string;
  baselineLabel: string;
  summary: string;
  repoUrl: string;
  repoLabel: string;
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
  iconSlug?: string;
}

export interface ToolkitGroup {
  id: "ai-ml" | "systems" | "languages-web";
  roman: string;
  label: string;
  description: string;
  pillTone: "terra" | "bronze" | "teal";
  items: ToolkitItem[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  shortName: "Yazid Ata",
  wordmark: "yazid.ata",
  positioningHeadline: "Autonomous AI agents & measured ML craft.",
  positioningSubline:
    "Self-hosted multi-agent automation, leak-free tabular benchmarks, and reliable engineering systems built from Yogyakarta.",
  affiliation: "Information Engineering @ UGM",
  institution: "Universitas Gadjah Mada (UGM)",
  degreeProgram: "Information Engineering",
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
    "AI/ML + AUTONOMOUS SYSTEMS ENGINEER",
    "INFORMATION ENGINEERING @ UGM YOGYAKARTA UTC+7",
    "CHESS CATBOOST 0.7491 VS 0.6337 ELO RULE",
    "SELF-HOSTED N8N + HERMES AGENT + 9ROUTER",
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
    laurelFramed: true,
  },
  {
    id: "lichess-games",
    value: "38,148",
    label: "Parsed Lichess Games",
    detail: "+ 3,799 chronological test",
    laurelFramed: true,
  },
  {
    id: "campus-platforms",
    value: "3",
    label: "Campus Platforms",
    detail: "FindIT!, KPU KMTETI, GDGOC",
    laurelFramed: false,
  },
];

export const CHAPTER_SECTIONS: ChapterItem[] = [
  { numeral: "I", label: "Work", href: "#work", sectionId: "work" },
  { numeral: "II", label: "Pipeline", href: "#pipeline", sectionId: "pipeline" },
  { numeral: "III", label: "ML Lab", href: "#ml-lab", sectionId: "ml-lab" },
  {
    numeral: "IV",
    label: "Experience",
    href: "#experience",
    sectionId: "experience",
  },
  { numeral: "V", label: "Toolkit", href: "#toolkit", sectionId: "toolkit" },
  { numeral: "VI", label: "Contact", href: "#contact", sectionId: "contact" },
];

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "ingress",
    step: "01",
    roman: "I",
    stage: "INGRESS",
    title: "Telegram / Webhooks",
    shortTitle: "Telegram / Webhooks",
    summary:
      "Receives messaging triggers, Telegram commands, and external webhook payloads into a private self-hosted entry point.",
    tools: ["Telegram Bot", "Webhooks", "Tailscale"],
    tone: "bronze",
  },
  {
    id: "orchestration",
    step: "02",
    roman: "II",
    stage: "ORCHESTRATION",
    title: "n8n + Hermes Agent",
    shortTitle: "n8n + Hermes Agent",
    summary:
      "Coordinates stateful workflow branches, schedules autonomous agent turns, and manages tool context across long-running tasks.",
    tools: ["n8n", "Hermes Agent", "Docker"],
    tone: "terracotta",
  },
  {
    id: "failover",
    step: "03",
    roman: "III",
    stage: "FAILOVER",
    title: "9Router Fallback",
    shortTitle: "9Router Fallback",
    summary:
      "Routes model calls across multiple providers with automatic quota failover and retry loops returning directly into orchestration.",
    tools: ["9Router", "Multi-Provider LLM", "Retry Queue"],
    tone: "aegean",
  },
  {
    id: "execution",
    step: "04",
    roman: "IV",
    stage: "EXECUTION",
    title: "Antigravity CLI / GitHub / Vercel",
    shortTitle: "Antigravity CLI",
    summary:
      "Executes verified code changes, runs typecheck and lint builds, pushes commits to GitHub, and ships production deployments on Vercel.",
    tools: ["Antigravity CLI", "GitHub", "Vercel"],
    tone: "bronze",
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "agent-stack",
    numeral: "01",
    title: "Autonomous AI Agent & Automation Stack",
    category: "AI & Automation",
    featured: true,
    summary:
      "Self-hosted multi-agent infrastructure connecting Telegram and webhook triggers through n8n, Hermes Agent, and 9Router quota failover directly into Antigravity CLI, GitHub, and Vercel.",
    image: {
      src: "/assets/greek-talos-agents.png",
      alt: "Cut-paper Greek archway illustration of interlocking verdigris gears, bronze signal threads, and terracotta stonework representing the autonomous AI agent stack",
      plateLabel: "PLATE I · TALOS AUTOMATON STACK",
      caption: "Hermes Agent + n8n orchestration with 9Router quota failover on Docker and Tailscale.",
    },
    highlights: [
      { label: "Resilience", value: "9Router Multi-Provider Failover" },
      { label: "Mesh Infra", value: "Docker + Tailscale Private Mesh" },
    ],
    tags: ["n8n", "Python", "TypeScript", "9Router", "Docker", "Tailscale"],
  },
  {
    id: "chess-predictor",
    numeral: "02",
    title: "Chess Move Predictor",
    category: "ML Systems",
    summary:
      "Streamed the 20 GB Lichess April 2017 archive via python-chess at move 20 positions. Evaluated on 38,148 training games and a 3,799 chronological hold-out split so no future rating pools leak into training.",
    image: {
      src: "/assets/greek-athena-chess.png",
      alt: "Cut-paper Greek editorial illustration of obsidian and terracotta chess pieces on a marble pedestal beside an Ionic column, olive sprig, and golden move arcs",
      plateLabel: "PLATE II · ATHENA POSITIONAL STUDY",
      caption: "Move-20 Lichess board features scored chronologically against Elo and majority rules.",
    },
    highlights: [
      { label: "CatBoost Hold-out", value: "0.7491 Accuracy" },
      { label: "Elo Baseline", value: "0.6337 No-ML Rule" },
    ],
    chessBars: [
      { name: "CatBoost (Engineered)", score: "0.7491", pct: 95, best: true },
      { name: "Ensemble", score: "0.7486", pct: 94.5 },
      { name: "Logistic Curve (38k)", score: "0.6676", pct: 81 },
      { name: "Elo Rating Rule", score: "0.6337", pct: 74 },
      { name: "Majority (White)", score: "0.5135", pct: 54 },
    ],
    tags: ["Python", "CatBoost", "python-chess", "20 GB Stream"],
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
  },
  {
    id: "campus-platforms",
    numeral: "03",
    title: "FindIT! UGM & KPU KMTETI Platforms",
    category: "Origin Platforms",
    summary:
      "Campus web systems formed the engineering origin story behind my AI and autonomous pipeline work: shipping real student infrastructure with PR review rigor and calm deployments.",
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
          "Production student services interface for UGM's annual IT event. Owned component architecture decisions, UI consistency, and code review across the team.",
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
          "Faculty student election tooling engineered end-to-end, from initial layout architecture and voter flows through production deployment.",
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
    numeral: "04",
    title: "KosCheck & GDGOC UGM API",
    category: "Origin Platforms",
    summary:
      "Earlier community engineering projects shipped through GDGOC UGM study cases, pairing client applications with dedicated REST backend APIs.",
    highlights: [
      { label: "KosCheck", value: "Flutter + Backend API" },
      { label: "GDGOC UGM", value: "API + E-Commerce Study Case" },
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
    numeral: "01",
    name: "Chess Move Predictor",
    dataset: "20 GB Lichess Apr 2017 stream · 38,148 train / 3,799 chronological test",
    primaryMetric: "0.7491",
    primaryLabel: "CatBoost Hold-out",
    baselineMetric: "0.6337",
    baselineLabel: "Elo Rating Rule",
    summary:
      "Parsed move 20 board states from a 20 GB Lichess PGN archive using python-chess. Benchmarked engineered positional features on a strict chronological hold-out split against Elo, logistic learning curves (0.6610 to 0.6676), and majority baselines.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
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
        note: "Zero-ML rules verify genuine positional feature lift",
      },
    ],
    takeaway:
      "Evaluating chronologically rather than randomly prevented temporal leakage across rating pools and proved positional features add substantial lift over Elo alone.",
  },
  {
    id: "ames",
    numeral: "02",
    name: "Ames Housing Regression",
    dataset: "8 regressors · identical engineered features · 5-fold CV · 1,459 predictions",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge RMSLE",
    summary:
      "Eight regression models tuned with RandomizedSearchCV on identical engineered features using 5-fold cross-validation, contrasting CatBoost and Ridge against regularized linear collapse across 1,459 predictions (median $156,565).",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      {
        label: "CatBoost Regressor",
        value: "0.1135 RMSLE",
        note: "Lowest 5-fold CV error across 8 tuned regressors",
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
    numeral: "03",
    name: "Titanic Survival Baseline",
    dataset: "891 rows · 5-fold CV · 6-step incremental ablation ladder",
    primaryMetric: "0.841",
    primaryLabel: "CatBoost 5-Fold CV",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    summary:
      "Disciplined six-variant ablation measuring engineered feature blocks strictly inside each CV fold against a transparent zero-ML rule so every point of gain is verified.",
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
        note: "Deterministic zero-ML baseline kept visible in the ledger",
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
    id: "ai-ml",
    roman: "I",
    label: "AI & Machine Learning",
    description:
      "Tabular modeling, feature pipelines, LLM routing, and leak-free experiment notebooks.",
    pillTone: "terra",
    items: [
      { name: "Python", iconSlug: "python" },
      { name: "PyTorch", iconSlug: "pytorch" },
      { name: "Scikit-Learn", iconSlug: "scikitlearn" },
      { name: "Pandas", iconSlug: "pandas" },
      { name: "NumPy", iconSlug: "numpy" },
      { name: "Jupyter", iconSlug: "jupyter" },
      { name: "Kaggle", iconSlug: "kaggle" },
      { name: "OpenAI API", iconSlug: "openai" },
      { name: "CatBoost" },
      { name: "python-chess" },
    ],
  },
  {
    id: "systems",
    roman: "II",
    label: "Systems & Automation Infra",
    description:
      "Self-hosted agent orchestration, private mesh networking, APIs, containers, and shipping.",
    pillTone: "bronze",
    items: [
      { name: "n8n", iconSlug: "n8n" },
      { name: "FastAPI", iconSlug: "fastapi" },
      { name: "Docker", iconSlug: "docker" },
      { name: "Tailscale", iconSlug: "tailscale" },
      { name: "PostgreSQL", iconSlug: "postgresql" },
      { name: "Linux", iconSlug: "linux" },
      { name: "Git", iconSlug: "git" },
      { name: "GitHub", iconSlug: "github" },
      { name: "Vercel", iconSlug: "vercel" },
    ],
  },
  {
    id: "languages-web",
    roman: "III",
    label: "Languages & Interfaces",
    description:
      "Typed application code and production client surfaces built on top of ML and automation backends.",
    pillTone: "teal",
    items: [
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Next.js", iconSlug: "nextdotjs" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
      { name: "Flutter", iconSlug: "flutter" },
    ],
  },
];
