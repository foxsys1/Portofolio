export interface Identity {
  fullName: string;
  shortName: string;
  positioningHeadline: string;
  narrationLead: string;
  affiliation: string;
  institution: string;
  degreeProgram: string;
  location: string;
  shortLocation: string;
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
  tone: "bronze" | "terracotta" | "laurel";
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
  findings: {
    label: string;
    value: string;
    pct: number;
    note: string;
    isFailure?: boolean;
  }[];
  takeaway: string;
  validationBadge: string;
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
  tone: "terracotta" | "bronze" | "laurel";
  items: { name: string; iconSlug?: string }[];
}

export const IDENTITY: Identity = {
  fullName: "Muhammad Arifudin Yazid Ata",
  shortName: "Yazid Ata",
  positioningHeadline: "Forging autonomous AI & measured ML systems.",
  narrationLead:
    "From Yogyakarta, I build self-hosted AI agent pipelines that swap providers cleanly when quotas run dry, and tabular ML models tested in chronological order so future data cannot leak backward.",
  affiliation: "Information Engineering @ UGM",
  institution: "Universitas Gadjah Mada (UGM)",
  degreeProgram: "Information Engineering",
  location: "Yogyakarta, Indonesia",
  shortLocation: "Yogyakarta, ID",
  timezone: "UTC+7",
  email: "simonandreas769@gmail.com",
  githubUrl: "https://github.com/foxsys1",
  githubHandle: "github.com/foxsys1",
  linkedinUrl: "https://linkedin.com/in/yazid-ata",
  linkedinHandle: "/in/yazid-ata",
  availability: "Available for freelance & paid internships",
};

export const HERO_PROOF_STATS: ProofStat[] = [
  {
    id: "chess-score",
    value: "0.7491",
    label: "Chess Hold-out Accuracy",
    detail: "CatBoost vs 0.6337 Elo rating rule",
  },
  {
    id: "lichess-games",
    value: "38,148",
    label: "Lichess Games Parsed",
    detail: "Plus 3,799 chronological test games",
  },
  {
    id: "campus-platforms",
    value: "3",
    label: "Campus Platforms Shipped",
    detail: "FindIT! UGM, KPU KMTETI, GDGOC",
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
      "Self-hosted multi-agent workshop that stays up when individual LLM providers hit quota limits.",
    narrationLead:
      "Most agent demos stall the minute an API key hits its rate ceiling. Running inside Docker over a private Tailscale network, this workshop takes triggers from Telegram and webhooks, runs stateful turns through n8n and Hermes Agent, swaps providers via 9Router, and ships checked code to GitHub and Vercel.",
    keyMetric: { label: "Resilience", value: "Multi-provider quota failover" },
    highlights: [
      { label: "Ingress", value: "Telegram + Webhooks over Tailscale" },
      { label: "Failover", value: "9Router automatic provider rotation" },
    ],
    tags: ["n8n", "Hermes Agent", "9Router", "Docker", "Tailscale", "TypeScript"],
    acts: {
      spark:
        "Long autonomous coding runs break easily when a single free or rate-limited LLM endpoint cuts out halfway through, leaving half-written edits behind.",
      anvil:
        "Rather than locking into one model vendor, I separated workflow orchestration (n8n and Hermes Agent) from inference routing (9Router). Containers talk over a private Tailscale mesh so task state holds steady across retries.",
      mechanism:
        "Telegram messages and webhooks hit n8n, hand stateful tool turns to Hermes Agent, and call models through 9Router. If a provider throws a quota limit, 9Router rotates to fallback routes and loops cleanly back to orchestration before running verified builds via Antigravity CLI, GitHub, and Vercel.",
      proof:
        "The workshop runs continuously on self-hosted hardware in Yogyakarta, handling research, build audits, and deploys without constant manual intervention.",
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
      "Showing board geometry outperforms pure rating math across 20 GB of streamed Lichess games.",
    narrationLead:
      "A random train-test split in chess quietly leaks future player ratings and opening fads backward in time. By streaming 20 GB of April 2017 Lichess games in chronological order at move 20, this study showed engineered board features beat a zero-ML Elo baseline by +11.5 percentage points.",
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
        "Chess prediction notebooks often lean on Elo rating gaps alone, or use random row splits that let games from overlapping future rating pools inflate test accuracy.",
      anvil:
        "I streamed the raw 20 GB Lichess April 2017 PGN dump using python-chess, pulling exact move-20 board snapshots across 38,148 training games and locking the final 3,799 games into a strict chronological hold-out.",
      mechanism:
        "Hand-crafted positional board features were tested head-to-head against deterministic baselines (Majority White win at 0.5135 and pure Elo rule at 0.6337) plus a logistic learning curve (0.6676).",
      proof:
        "CatBoost hit 0.7491 accuracy on the dated hold-out (with an ensemble variant right beside it at 0.7486), proving a clean +0.1154 lift over rating math alone.",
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
      "The origin chapter: shipping production web systems for UGM elections and annual IT events.",
    narrationLead:
      "Before building agent stacks or parsing gigabytes of chess games, I cut my teeth on campus launch weeks at UGM: owning code reviews, voter interfaces, and calm production deploys under real student traffic.",
    keyMetric: { label: "Ownership", value: "Frontend Lead & Head of Frontend" },
    highlights: [
      { label: "FindIT! UGM", value: "Frontend & Team Lead (2025 - Present)" },
      { label: "KPU KMTETI", value: "Head of Frontend (2024 - 2025)" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Code Review"],
    acts: {
      spark:
        "Student elections and campus IT portals do not get soft launches: heavy voting and registration traffic arrives at once while multiple teammates push commits in parallel.",
      anvil:
        "For KPU KMTETI, I built the election interface from layout wireframe through voter verification and launch. For FindIT! UGM, I stepped into team leadership, setting component rules and handling pull-request reviews.",
      mechanism:
        "Standardized typed Next.js layouts with clear component boundaries, predictable state paths, and strict pre-merge checks across contributors.",
      proof:
        "Shipping live student tools built the verification habits (strict checks, honest baselines, and clean boundaries) that carry into every AI pipeline and ML notebook today.",
    },
    subItems: [
      {
        id: "findit",
        title: "FindIT! UGM",
        roleOrScope: "Frontend & Team Lead",
        period: "2025 - Present",
        detail:
          "Production student services interface for UGM's annual IT event. Guided component structure and pull-request code review across contributors.",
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
          "Faculty student election tooling built from layout through voter flows and production launch.",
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
      "Pairing mobile Flutter screens and storefront flows with dedicated backend REST APIs.",
    narrationLead:
      "Clean interfaces break down without reliable API contracts behind them. Across KosCheck and GDGOC UGM study cases, I paired mobile and web clients with dedicated backend endpoints built for clear validation.",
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
        "Students hunting for boarding houses (kos) needed structured inspection criteria instead of messy chat threads, while GDGOC study cases required full client-to-backend integration.",
      anvil:
        "Agreed on clean REST payload schemas up front so both the KosCheck Flutter client and the GDGOC e-commerce storefront consumed consistent endpoints.",
      mechanism:
        "Engineered backend API routes alongside a Flutter mobile client for KosCheck and a full checkout storefront flow for GDGOC UGM.",
      proof:
        "Delivered clean client-server handoffs across mobile and web, laying practical API design groundwork for later FastAPI services and agent webhooks.",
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
          "Community study-case backend API paired with an e-commerce storefront built for clean checkout state.",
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
      "Commands and webhook payloads enter a private self-hosted gateway tucked behind Tailscale rather than exposed public ports.",
    tools: ["Telegram Bot", "Webhooks", "Tailscale"],
    tone: "bronze",
  },
  {
    id: "orchestration",
    step: "02",
    stageLabel: "Stage 02 · Orchestration",
    title: "n8n + Hermes Agent",
    narration:
      "Drives stateful workflow branches, schedules autonomous tool turns, trims bloated context, and tracks tasks across Docker containers.",
    tools: ["n8n", "Hermes Agent", "Docker"],
    tone: "terracotta",
  },
  {
    id: "failover",
    step: "03",
    stageLabel: "Stage 03 · Failover",
    title: "9Router Fallback",
    narration:
      "Distributes inference across free and paid providers. When one quota hits its cap, 9Router swaps models and loops straight back into orchestration.",
    tools: ["9Router", "Multi-Provider LLM", "Retry Queue"],
    tone: "laurel",
  },
  {
    id: "execution",
    step: "04",
    stageLabel: "Stage 04 · Execution",
    title: "Antigravity CLI / Vercel",
    narration:
      "Applies verified edits, runs typecheck and lint gates, commits cleanly to GitHub, and rolls live builds to production on Vercel.",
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
      "Parsed move-20 board states from a 20 GB Lichess PGN archive with python-chess. Benchmarked engineered board features on a dated hold-out split against pure Elo rating math, logistic learning curves (0.6610 to 0.6676), and majority class rules.",
    repoUrl: "https://github.com/foxsys1/chess_analysis",
    repoLabel: "foxsys1/chess_analysis",
    findings: [
      {
        label: "CatBoost (Engineered)",
        value: "0.7491 acc",
        pct: 95,
        note: "Beats non-ML Elo rule by +0.1154 on chronological hold-out",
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
        note: "Linear baseline trained on full chronological training split",
      },
      {
        label: "Elo & Majority Rules",
        value: "0.6337 / 0.5135",
        pct: 74,
        note: "Zero-ML benchmarks verify real positional feature lift",
      },
    ],
    takeaway:
      "Splitting by game timestamp instead of random shuffling kept rating pools separated across time and proved board geometry adds clear lift over Elo alone.",
    validationBadge: "Chronological Hold-out · Zero Future Leakage",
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
      "Tuned eight regressors via RandomizedSearchCV on identical engineered housing features under 5-fold CV, comparing CatBoost and Ridge against regularized linear collapse across 1,459 test predictions (median $156,565).",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      {
        label: "CatBoost Regressor",
        value: "0.1135 RMSLE",
        pct: 94,
        note: "Lowest 5-fold CV error across all 8 tuned regressors",
      },
      {
        label: "Ridge Baseline",
        value: "0.1182 RMSLE",
        pct: 89,
        note: "Strong L2 linear benchmark right behind tree boosting",
      },
      {
        label: "Lasso & ElasticNet (Failure Log)",
        value: "0.3993 RMSLE",
        pct: 32,
        note: "Over-regularized to log-target std dev by predicting the mean",
        isFailure: true,
      },
    ],
    takeaway:
      "Logging failures alongside winners matters: Lasso and ElasticNet stalling at 0.3993 exposed total shrinkage to the mean log price under the opening search grid.",
    validationBadge: "5-Fold Cross-Validation · Failure Logged",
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
      "Built a six-step ablation ladder computing target-derived features strictly inside each CV fold and comparing every addition against a deterministic Gender + Class rule.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    findings: [
      {
        label: "Full Pipeline (CatBoost)",
        value: "0.841 acc",
        pct: 92,
        note: "Smoothed in-fold ticket survival rates with zero leakage",
      },
      {
        label: "Deck Extraction (Rejected)",
        value: "0.835 acc",
        pct: 84,
        note: "Dropped CV score from 0.839 and was removed from the pipeline",
        isFailure: true,
      },
      {
        label: "Gender + Class Rule",
        value: "0.773 acc",
        pct: 74,
        note: "Transparent zero-ML floor kept visible on every run",
      },
    ],
    takeaway:
      "Computing ticket survival statistics strictly inside training folds avoided optimistic CV bias and caught noisy features like cabin deck before shipping.",
    validationBadge: "In-Fold Target Encoding · Ablation Verified",
  },
];

export const JOURNEY_ARCS: JourneyChapter[] = [
  {
    numeral: "Act I",
    title: "The Agora: Campus Engineering",
    subtitle: "Learning software discipline on real student deadlines",
    narrative:
      "The craft started with live UGM student platforms: building election systems for KPU KMTETI, leading frontend architecture for FindIT! UGM, and teaching cohort fundamentals at DTETI Training.",
  },
  {
    numeral: "Act II",
    title: "The Oracle's Scale: Audited ML",
    subtitle: "Never trusting a metric without a deterministic baseline",
    narrative:
      "Stepping into machine learning meant rejecting lucky validation splits. From streaming 20 GB of Lichess boards in date order to pruning noisy features in Titanic ablations, every claim faces a zero-ML baseline.",
  },
  {
    numeral: "Act III",
    title: "The Living Forge: Autonomous Agents",
    subtitle: "Systems engineered to finish work unattended",
    narrative:
      "Today I connect systems infrastructure with AI routing: running n8n, Hermes Agent, and 9Router failover across Docker and Tailscale so autonomous builds finish even when free quotas run out.",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    index: "01",
    period: "2025 - Present",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    context: "Yogyakarta",
    outcome: "Own the student services interface, component standards, and team PR reviews.",
    current: true,
  },
  {
    index: "02",
    period: "2025",
    org: "GDGOC UGM",
    role: "Study Case & API Contributor",
    context: "Community",
    outcome:
      "Engineered KosCheck mobile client flows and an e-commerce study-case backend API.",
  },
  {
    index: "03",
    period: "2024 - 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    context: "Faculty",
    outcome: "Built faculty election web tooling from initial wireframe to launch week.",
  },
  {
    index: "04",
    period: "2024",
    org: "DTETI Training",
    role: "Frontend Instructor",
    context: "Teaching",
    outcome:
      "Taught core web fundamentals to a student cohort and handed off the production repo.",
  },
  {
    index: "05",
    period: "2023",
    org: "Pentas Tunggal",
    role: "Stage & Web",
    context: "Project",
    outcome: "Shipped the production website and visual identity for a campus stage production.",
  },
];

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Tabular gradient boosting, chronological validation pipelines, and multi-provider LLM evaluation.",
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
      "Self-hosted agent runners, webhook orchestration, private Tailscale mesh, and production deploys.",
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
      "Typed web and mobile interfaces built cleanly over ML and automation backends.",
    tone: "laurel",
    items: [
      { name: "TypeScript", iconSlug: "typescript" },
      { name: "Next.js", iconSlug: "nextdotjs" },
      { name: "Tailwind CSS", iconSlug: "tailwindcss" },
      { name: "Flutter", iconSlug: "flutter" },
    ],
  },
];
