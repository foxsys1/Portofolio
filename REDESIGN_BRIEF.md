# REDESIGN_BRIEF.md — Obsidian Kinetic Systems

## 1. Visual Direction & Palette
- **Theme:** Dark-first **Obsidian Kinetic Systems** (Linear / Vercel / Raycast technical polish). Completely replace the previous cream Risograph textbook aesthetic.
- **Colors:**
  - Canvas background: `#09090B` (deep obsidian)
  - Elevated surface cards: `#111115` and `#16161C`
  - Hairline borders: `1px solid rgba(255, 255, 255, 0.08)` (hover: `rgba(245, 158, 11, 0.35)`)
  - Primary Accent: `#F59E0B` (warm amber / gold)
  - Live Status Accent: `#10B981` (emerald availability dot)
  - Primary Text: `#FAFAFA` | Secondary Text: `#A1A1AA` | Muted Text: `#71717A`
- **Typography (`next/font/google`):**
  - Display & Headings: `Space_Grotesk` (`--font-display`) with tight tracking (`-0.03em`)
  - Body Copy: `Plus_Jakarta_Sans` (`--font-sans`)
  - Metrics, Badges, Code & Terminal: `JetBrains_Mono` (`--font-mono`)
- **Generated Assets Already Present (`public/assets/`):**
  - `/assets/hero-systems.png` (Hero visual backdrop / accent panel)
  - `/assets/agent-stack.png` (Featured AI Agent & Automation Infrastructure card visual)
  - `/assets/chess-board.png` (Chess Move Predictor ML card visual)
  - `/assets/emblem.svg` (Brand mark in navbar/footer)

## 2. Banned AI Slop Rules
- NO cream Risograph paper, NO static printed plates, NO `Fig. 0` captions.
- NO generic purple-to-blue gradients or glowing blur blobs behind centered text.
- NO generic Inter/Roboto-only typography and NO static identical 3-column icon cards.
- NO invented fake projects, fake client logos, fake testimonials, or fabricated metrics. Use ONLY the verified details below.

## 3. Verified Identity & Links
- **Name:** Muhammad Arifudin Yazid Ata (display short: `Yazid Ata`)
- **Headline / Role:** Full-Stack & AI Automation Engineer
- **Affiliation & Location:** Information Engineering @ Universitas Gadjah Mada (UGM) · Yogyakarta, Indonesia (UTC+7)
- **Email:** `simonandreas769@gmail.com`
- **GitHub:** `https://github.com/foxsys1`
- **LinkedIn:** `https://linkedin.com/in/yazid-ata`

## 4. Exact Section Architecture

### A. Sticky Minimal Glass Navbar
- Left: `/assets/emblem.svg` + `yazid.ata` wordmark in mono/display.
- Center/Right nav links: `Work`, `Experience`, `ML Lab`, `Contact`.
- Right CTA: `Hire Me` pill (`#F59E0B`) + green `Available` dot.

### B. Split Interactive Hero (Above the Fold)
- **Left Column (Pitch + Conversion):**
  - Status Pill: pulsing emerald dot + `Available for Freelance & Paid Internships`
  - Headline (`Space_Grotesk`, crisp bold): `Building resilient web systems & autonomous AI workflows.`
  - Sub-headline: `Information Engineering @ UGM. I ship production Next.js interfaces, multi-agent automation pipelines, and data-backed ML systems—ready to move fast from Yogyakarta (UTC+7).`
  - Action CTAs: `Start a Project` (scrolls to `#contact`), `View Flagship Work` (scrolls to `#work`), `GitHub ↗` (`https://github.com/foxsys1`).
  - Compact proof metrics bar: `0.7491` Chess Hold-out (`vs 0.6337 Elo rule`), `38,148` Parsed Lichess Games, `3` Production Campus Platforms (`FindIT!`, `KPU`, `GDGOC`).
- **Right Column (Interactive Systems Terminal / Playground Widget + `/assets/hero-systems.png` subtle ambient frame):**
  - Sleek dark terminal window (`zsh — yazid-systems`) with clickable preset command tabs using `framer-motion` `AnimatePresence`:
    1. `$ ai-agents` → shows live architecture summary (`n8n` + `9Router` + `Hermes Agent` + `Antigravity CLI` Telegram/WhatsApp pipeline, fallback routing, zero-downtime automation).
    2. `$ frontend` → shows `FindIT! UGM` (Team Lead), `KPU KMTETI` (Head of Frontend), `Next.js 16 / TypeScript / Tailwind`.
    3. `$ chess-ml` → shows 20 GB Lichess stream, `python-chess`, `38,148` train / `3,799` chronological hold-out, CatBoost `0.7491`.
    4. `$ hire` → shows availability (`Freelance automation, full-stack web apps, paid internships`), turnaround, and quick mailto/copy action.

### C. Flagship Work — Interactive Filterable Bento Grid (`#work`)
- Filter tabs using `framer-motion` `layoutId` active pill: `All`, `AI & Automation`, `Frontend & Web`, `ML Systems`.
- Cards:
  1. **Autonomous AI Agent & Automation Stack** *(Featured 2-column card, category: `AI & Automation`)*:
     - Uses `/assets/agent-stack.png`.
     - Interactive toggle inside card: `Overview` vs `Architecture` (renders clean node flow: `Telegram / Webhooks → n8n + Hermes Agent → 9Router Fallback → Antigravity CLI / GitHub / Vercel`).
     - Tags: `n8n`, `Python`, `TypeScript`, `9Router`, `Docker`, `Tailscale`.
  2. **FindIT! UGM & KPU KMTETI Platforms** *(category: `Frontend & Web`)*:
     - Production student services interface (Frontend & Team Lead at FindIT! UGM) and faculty election tooling (Head of Frontend at KPU KMTETI — layout to deploy).
     - Interactive highlight metrics + tech stack (`Next.js`, `TypeScript`, `Tailwind`).
  3. **Chess Move Predictor (`https://github.com/foxsys1/chess_analysis`)** *(category: `ML Systems`)*:
     - Uses `/assets/chess-board.png`.
     - Streamed 20 GB Lichess April 2017 archive via `python-chess` (move 20 positions), `38,148` training games + `3,799` chronological hold-out.
     - Animated horizontal comparison bars: CatBoost (`0.7491`) vs Ensemble (`0.7486`) vs Elo Rating Rule (`0.6337`) vs Majority (`0.5135`).
  4. **KosCheck & GDGOC UGM API** *(category: `Frontend & Web`)*:
     - Boarding-house checker for students (Flutter + backend API) & GDGOC UGM study-case API + e-commerce storefront (`https://github.com/foxsys1`).

### D. Experience & Leadership Timeline (`#experience`)
Clean interactive list with subtle hover reveal and tags:
- `2025 – Present` · **FindIT! UGM** — Frontend & Team Lead *(Yogyakarta)*: Ship the student services interface, own frontend code review.
- `2025` · **GDGOC UGM** — Study Case & API Contributor *(Community)*: Built KosCheck and e-commerce study case backend/frontend.
- `2024 – 2025` · **KPU KMTETI** — Head of Frontend *(Faculty)*: Election tooling for the faculty, from layout to deploy.
- `2024` · **DTETI Training** — Frontend Instructor *(Teaching)*: Taught a cohort frontend fundamentals and handed off the production repo.
- `2023` · **Pentas Tunggal** — Stage & Web *(Project)*: Production site and visual identity for a campus performance.

### E. Compact ML Lab & Experiments Archive (`#ml-lab`)
Compact, expandable or cleanly structured technical table (supports without overshadowing flagship engineering):
- **Ames Housing Regression (`https://github.com/foxsys1/ames_housing_dataset`):** Eight regressors on identical features, 5-fold CV — CatBoost `0.1135` RMSLE vs Ridge `0.1182` (and why Lasso/ElasticNet collapsed to `0.3993`).
- **Titanic Survival Baseline:** 5-fold `0.841` vs gender+class rule `0.773` (demonstrating disciplined baseline comparison).

### F. Conversion-Focused Contact CTA (`#contact`) & Footer
- Clear offer: **Available for freelance AI/automation bots, Next.js web builds, and paid engineering internships.**
- One-click **Copy Email** button (`simonandreas769@gmail.com`) with copied confirmation state, `Send Email ↗` (`mailto:simonandreas769@gmail.com`), GitHub (`github.com/foxsys1`), LinkedIn (`linkedin.com/in/yazid-ata`).
- Clean minimal footer with `/assets/emblem.svg`, `Yogyakarta, Indonesia (UTC+7)`, and copyright.
