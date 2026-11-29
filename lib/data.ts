export interface Identity {
  fullName: string;
  shortName: string;
  positioningHeadline: string;
  narrationLead: string;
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
}

export interface ProofStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export type WorkCategory =
  | "All"
  | "AI & Agents"
  | "ML Systems"
  | "Campus Platforms";

export interface CaseStudyActs {
  spark: string;
  anvil: string;
  mechanism: string;
  proof: string;
}

export interface WorkProject {
  slug: string;
  numeral: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  dioramaKey: "talos" | "athena" | "agora" | "community";
  featured?: boolean;
  tagline: string;
  narrationLead: string;
  keyMetric: { label: string; value: string };
  highlights: { label: string; value: string }[];
  tags: string[];
  repoUrl?: string;
  repoLabel?: string;
  acts: CaseStudyActs;
  chessBars?: {
    name: string;
    score: string;
    pct: number;
    best?: boolean;
  }[];
  subItems?: {
    id: string;
    title: string;
    roleOrScope: string;
    period?: string;
    detail: string;
    metrics?: { k: string; v: string }[];
  }[];
}

export interface PipelineNode {
  id: string;
  step: string;
  stageLabel: string;
  title: string;
  narration: string;
  tools: string[];
  tone: "bronze" | "terracotta" | "aegean";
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
  scaleTiltDeg: number;
  summary: string;
  repoUrl: string;
  repoLabel: string;
  findings: { label: string; value: string; pct: number; note: string; isFailure?: boolean }[];
  takeaway: string;
}

export interface JourneyChapter {
  numeral: string;
  title: string;
  subtitle: string;
  narrative: string;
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
  id: "ai-ml" | "systems" | "languages-web";
  title: string;
  description: string;
  tone: "terracotta" | "bronze" | "aegean";
  items: { name: string; iconSlug?: string }[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  shortName: "Yazid Ata",
  positioningHeadline: "Forging autonomous AI & measured ML systems.",
  narrationLead:
    "In Yogyakarta, I build self-hosted multi-agent pipelines that recover cleanly when model quotas burn out, and tabular ML models tested chronologically so no future data leaks into the score.",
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
  availability: "Available for freelance & paid internships",
};

export const HERO_PROOF_STATS: ProofStat[] = [
  {
    id: "chess-score",
    value: "0.7491",
    label: "Chess Hold-out Accuracy",
    detail: "CatBoost vs 0.6337 Elo rule",
  },
  {
    id: "lichess-games",
    value: "38,148",
    label: "Lichess Games Parsed",
    detail: "+ 3,799 chronological test",
  },
  {
    id: "campus-platforms",
    value: "3",
    label: "Campus Platforms Shipped",
    detail: "FindIT!, KPU KMTETI, GDGOC",
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "autonomous-agent-stack",
    numeral: "01",
    title: "Autonomous AI Agent & Automation Stack",
    category: "AI & Agents",
    dioramaKey: "talos",
    featured: true,
    tagline:
      "Self-hosted multi-agent workshop that stays online when single LLM providers hit rate limits.",
    narrationLead:
      "Most agent demos collapse the moment an API key hits a quota wall. Built on Docker and a private Tailscale mesh, this stack routes triggers from Telegram and webhooks through n8n, Hermes Agent, and 9Router multi-provider failover straight into verified code builds.",
    keyMetric: { label: "Resilience", value: "Multi-provider quota failover" },
    highlights: [
      { label: "Ingress", value: "Telegram + Webhooks over Tailscale" },
      { label: "Failover", value: "9Router automatic provider rotation" },
    ],
    tags: ["n8n", "Hermes Agent", "9Router", "Docker", "Tailscale", "TypeScript"],
    acts: {
      spark:
        "Autonomous coding and operations workflows routinely stall on long runs: free or rate-limited LLM endpoints exhaust quotas mid-task, leaving background jobs half-finished without clear state recovery.",
      anvil:
        "Instead of hardcoding a single model vendor, I decoupled orchestration (n8n + Hermes Agent) from inference routing (9Router). Each stage sits inside isolated containers connected over a private Tailscale mesh so state persists across retries.",
      mechanism:
        "Incoming Telegram commands and webhooks enter n8n workflows, delegate stateful tool turns to Hermes Agent, and pass model calls through 9Router. Whenever a primary provider returns quota exhaustion, 9Router rotates fallback providers and loops back into orchestration before shipping verified builds through Antigravity CLI, GitHub, and Vercel.",
      proof:
        "The workshop runs continuously on self-hosted hardware in Yogyakarta, sustaining multi-step research, build verification, and deployment loops without manual babysitting.",
    },
  },
  {
    slug: "chess-move-predictor",
    numeral: "02",
    title: "Chess Move Predictor",
    category: "ML Systems",
    dioramaKey: "athena",
    featured: true,
    tagline:
      "Proving board structure beats rating math on 20 GB of streamed Lichess games without temporal leakage.",
    narrationLead:
      "A random train-test split in chess quietly leaks future player ratings and opening trends backward in time. By streaming 20 GB of Lichess April 2017 games chronologically at move 20, this study proved engineered positional features beat pure Elo math by +11.5 percentage points.",
    keyMetric: { label: "CatBoost Hold-out", value: "0.7491 vs 0.6337 Elo" },
    highlights: [
      { label: "Corpus Streamed", value: "20 GB Lichess PGN Archive" },
      { label: "Split Discipline", value: "38,148 train / 3,799 chronological test" },
    ],
    tags: ["Python", "CatBoost", "python-chess", "20 GB Stream"],
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    acts: {
      spark:
        "Predicting chess outcomes often relies heavily on player Elo differences, or inadvertently inflates accuracy through random splits that mix future games from the same rating pools into training.",
      anvil:
        "I streamed the raw 20 GB Lichess April 2017 PGN archive with python-chess, isolating exact move-20 board snapshots across 38,148 training games and reserving the final 3,799 games as a strict chronological hold-out.",
      mechanism:
        "Engineered positional board features were evaluated head-to-head against deterministic zero-ML baselines (Majority White win at 0.5135 and pure Elo Rating Rule at 0.6337) and a logistic learning curve (0.6676).",
      proof:
        "CatBoost reached 0.7491 accuracy on the chronological hold-out (with an ensemble variant tracking closely at 0.7486), confirming +0.1154 genuine positional lift over Elo alone.",
    },
    chessBars: [
      { name: "CatBoost (Engineered)", score: "0.7491", pct: 95, best: true },
      { name: "Ensemble", score: "0.7486", pct: 94.5 },
      { name: "Logistic Curve (38k)", score: "0.6676", pct: 81 },
      { name: "Elo Rating Rule", score: "0.6337", pct: 74 },
      { name: "Majority (White)", score: "0.5135", pct: 54 },
    ],
  },
  {
    slug: "findit-kpu-platforms",
    numeral: "03",
    title: "FindIT! UGM & KPU KMTETI Platforms",
    category: "Campus Platforms",
    dioramaKey: "agora",
    tagline:
      "Where the craft began: leading production web platforms for UGM student elections and annual IT events.",
    narrationLead:
      "Before building autonomous agents or streaming gigabytes of chess boards, I learned production engineering inside real campus deadlines: owning PR reviews, voter flows, and calm deployments for hundreds of students.",
    keyMetric: { label: "Leadership", value: "Frontend Lead & Head of Frontend" },
    highlights: [
      { label: "FindIT! UGM", value: "Frontend & Team Lead (2025–Present)" },
      { label: "KPU KMTETI", value: "Head of Frontend (2024–2025)" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Code Review"],
    acts: {
      spark:
        "Student-run campus events and faculty elections cannot afford broken interfaces on launch week — traffic spikes arrive all at once, and multiple student contributors ship code concurrently.",
      anvil:
        "For KPU KMTETI, I owned the frontend architecture from initial layout through voter flow verification and deployment. At FindIT! UGM, I stepped into team leadership, establishing component standards and reviewing pull requests across contributors.",
      mechanism:
        "Structured typed Next.js interfaces with predictable state transitions, modular UI components, and disciplined review gates before merging to production.",
      proof:
        "Shipping reliable student infrastructure built the engineering habits — strict verification, zero-surprise deploys, and clear modular boundaries — that now anchor my AI agent and ML systems.",
    },
    subItems: [
      {
        id: "findit",
        title: "FindIT! UGM",
        roleOrScope: "Frontend & Team Lead",
        period: "2025 – Present",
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
        period: "2024 – 2025",
        detail:
          "Faculty student election tooling engineered end-to-end, from initial layout architecture and voter flows through production deployment.",
        metrics: [
          { k: "Scope", v: "Faculty Election Web" },
          { k: "Delivery", v: "Layout to Deploy" },
        ],
      },
    ],
  },
  {
    slug: "koscheck-gdgoc",
    numeral: "04",
    title: "KosCheck & GDGOC UGM API",
    category: "Campus Platforms",
    dioramaKey: "community",
    tagline:
      "Pairing mobile Flutter clients and storefront flows with dedicated backend REST APIs.",
    narrationLead:
      "Good interfaces fall flat without clean data contracts underneath. Through GDGOC UGM study cases and student housing tooling, I paired client apps with dedicated backend APIs designed for predictable state.",
    keyMetric: { label: "Stack Span", value: "Flutter + REST API + Storefront" },
    highlights: [
      { label: "KosCheck", value: "Flutter Client + Dedicated API" },
      { label: "GDGOC UGM", value: "Backend API + Storefront Study Case" },
    ],
    tags: ["Flutter", "REST API", "TypeScript", "E-Commerce"],
    repoUrl: "https://github.com/foxsys1",
    repoLabel: "github.com/foxsys1",
    acts: {
      spark:
        "University students hunting for boarding houses (kos) needed structured checks rather than scattered chat threads, while GDGOC study cases demanded full client-to-API integration.",
      anvil:
        "Designed clear REST API endpoints first so both the KosCheck Flutter mobile client and the GDGOC e-commerce storefront consumed clean, validated payloads.",
      mechanism:
        "Built dedicated backend API routes alongside a Flutter client for KosCheck and an end-to-end checkout storefront flow for the GDGOC UGM community study case.",
      proof:
        "Completed full-stack client-server handoffs across mobile and web, laying the foundation for later FastAPI and webhook-driven agent services.",
    },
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
        period: "2025",
        detail:
          "Community study-case backend API paired with an e-commerce storefront engineered for clean state and checkout flows.",
      },
    ],
  },
];

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "ingress",
    step: "01",
    stageLabel: "Stage 01 · Ingress",
    title: "Telegram / Webhooks",
    narration:
      "Every run begins here: Telegram commands and external webhook payloads enter a private self-hosted gateway protected behind Tailscale rather than exposed public ports.",
    tools: ["Telegram Bot", "Webhooks", "Tailscale"],
    tone: "bronze",
  },
  {
    id: "orchestration",
    step: "02",
    stageLabel: "Stage 02 · Orchestration",
    title: "n8n + Hermes Agent",
    narration:
      "Coordinates stateful workflow branches, schedules autonomous agent turns, compresses context cleanly, and keeps long-running tasks on track across containers.",
    tools: ["n8n", "Hermes Agent", "Docker"],
    tone: "terracotta",
  },
  {
    id: "failover",
    step: "03",
    stageLabel: "Stage 03 · Failover",
    title: "9Router Fallback",
    narration:
      "Routes model calls across multiple providers. When a free or primary provider hits quota exhaustion, 9Router rotates fallback providers and loops back into orchestration.",
    tools: ["9Router", "Multi-Provider LLM", "Retry Queue"],
    tone: "aegean",
  },
  {
    id: "execution",
    step: "04",
    stageLabel: "Stage 04 · Execution",
    title: "Antigravity CLI / Vercel",
    narration:
      "Executes verified code edits, runs typecheck and lint gates, commits cleanly to GitHub, and promotes verified builds to production on Vercel.",
    tools: ["Antigravity CLI", "GitHub", "Vercel"],
    tone: "bronze",
  },
];

export const ML_EXPERIMENTS: MlExperiment[] = [
  {
    id: "chess",
    numeral: "01",
    shortLabel: "01 · Chess",
    name: "Chess Move Predictor",
    dataset: "20 GB Lichess Apr 2017 stream · 38,148 train / 3,799 chronological test",
    primaryMetric: "0.7491",
    primaryLabel: "CatBoost Hold-out",
    baselineMetric: "0.6337",
    baselineLabel: "Elo Rating Rule",
    scaleTiltDeg: -11,
    summary:
      "Parsed move-20 board states from a 20 GB Lichess PGN archive using python-chess. Benchmarked engineered positional features on a strict chronological hold-out split against Elo, logistic learning curves (0.6610 to 0.6676), and majority baselines.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    findings: [
      {
        label: "CatBoost (Engineered)",
        value: "0.7491 acc",
        pct: 95,
        note: "Outperforms non-ML Elo rule by +0.1154 on dated hold-out",
      },
      {
        label: "Ensemble Variant",
        value: "0.7486 acc",
        pct: 94.5,
        note: "Tracks within 0.0005 of standalone CatBoost",
      },
      {
        label: "Logistic Curve (38k)",
        value: "0.6676 acc",
        pct: 81,
        note: "Linear baseline across full chronological training set",
      },
      {
        label: "Elo & Majority Rules",
        value: "0.6337 / 0.5135",
        pct: 74,
        note: "Zero-ML rules verify genuine positional feature lift",
      },
    ],
    takeaway:
      "Evaluating chronologically rather than randomly prevented temporal leakage across rating pools and proved positional features add substantial lift over Elo alone.",
  },
  {
    id: "ames",
    numeral: "02",
    shortLabel: "02 · Ames Housing",
    name: "Ames Housing Regression",
    dataset: "8 regressors · identical engineered features · 5-fold CV · 1,459 predictions",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge RMSLE",
    scaleTiltDeg: -6,
    summary:
      "Eight regression models tuned with RandomizedSearchCV on identical engineered features using 5-fold cross-validation, contrasting CatBoost and Ridge against regularized linear collapse across 1,459 predictions (median $156,565).",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      {
        label: "CatBoost Regressor",
        value: "0.1135 RMSLE",
        pct: 94,
        note: "Lowest 5-fold CV error across 8 tuned regressors",
      },
      {
        label: "Ridge Baseline",
        value: "0.1182 RMSLE",
        pct: 89,
        note: "Strong regularized linear benchmark close behind",
      },
      {
        label: "Lasso & ElasticNet (Failure Log)",
        value: "0.3993 RMSLE",
        pct: 32,
        note: "Collapsed to log-target std dev by predicting the mean under initial grid",
        isFailure: true,
      },
    ],
    takeaway:
      "Recording failure cases matters: Lasso and ElasticNet hitting 0.3993 revealed full shrinkage to the mean log price under the initial search grid.",
  },
  {
    id: "titanic",
    numeral: "03",
    shortLabel: "03 · Titanic",
    name: "Titanic Survival Baseline",
    dataset: "891 rows · 5-fold CV · 6-step incremental ablation ladder",
    primaryMetric: "0.841",
    primaryLabel: "CatBoost 5-Fold CV",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    scaleTiltDeg: -9,
    summary:
      "Disciplined six-variant ablation measuring engineered feature blocks strictly inside each CV fold against a transparent zero-ML rule so every point of gain is verified.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    findings: [
      {
        label: "Full Pipeline (CatBoost)",
        value: "0.841 acc",
        pct: 92,
        note: "Uses smoothed in-fold ticket survival rate with zero leakage",
      },
      {
        label: "Deck Extraction (Rejected)",
        value: "0.835 acc",
        pct: 84,
        note: "Dropped from 0.839 and was cut after honest ablation",
        isFailure: true,
      },
      {
        label: "Gender + Class Rule",
        value: "0.773 acc",
        pct: 74,
        note: "Deterministic zero-ML baseline kept visible in the ledger",
      },
    ],
    takeaway:
      "Fitting target-derived ticket survival features strictly inside each fold prevented validation leakage while showing when to drop noisy features like cabin deck.",
  },
];

export const JOURNEY_ARCS: JourneyChapter[] = [
  {
    numeral: "Act I",
    title: "The Agora — Campus Engineering",
    subtitle: "Learning software discipline on real student deadlines",
    narrative:
      "It started with campus systems at Universitas Gadjah Mada: building election tooling for KPU KMTETI, leading frontend engineering for FindIT! UGM, and teaching cohort fundamentals at DTETI Training.",
  },
  {
    numeral: "Act II",
    title: "The Oracle's Scale — Audited ML",
    subtitle: "Never trusting a metric without a deterministic baseline",
    narrative:
      "Moving into machine learning meant rejecting lucky splits. From streaming 20 GB of Lichess games chronologically to cutting noisy features in Titanic ablations, every score is measured against zero-ML rules.",
  },
  {
    numeral: "Act III",
    title: "The Living Forge — Autonomous Agents",
    subtitle: "Engineering pipelines that run unattended",
    narrative:
      "Today I combine systems engineering and AI routing — orchestrating n8n, Hermes Agent, and 9Router quota failover on Docker and Tailscale so autonomous tasks finish reliably.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01",
    period: "2025 – Present",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    context: "Yogyakarta",
    outcome: "Ship the student services interface and own frontend code review.",
    current: true,
  },
  {
    index: "02",
    period: "2025",
    org: "GDGOC UGM",
    role: "Study Case & API Contributor",
    context: "Community",
    outcome:
      "Built KosCheck and e-commerce study case backend API and storefront.",
  },
  {
    index: "03",
    period: "2024 – 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    context: "Faculty",
    outcome: "Election tooling for the faculty, engineered from layout to deploy.",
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
    title: "AI & Machine Learning",
    description:
      "Tabular modeling, feature pipelines, LLM routing, and leak-free experiment notebooks.",
    tone: "terracotta",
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
    title: "Systems & Automation Infra",
    description:
      "Self-hosted agent orchestration, private mesh networking, APIs, containers, and shipping.",
    tone: "bronze",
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
    title: "Languages & Interfaces",
    description:
      "Typed application code and production client surfaces built on top of ML and automation backends.",
    tone: "aegean",
    items: [
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Next.js", iconSlug: "nextdotjs" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
      { name: "Flutter", iconSlug: "flutter" },
    ],
  },
];
