# AGENT.md — "The Forge of Hephaestus" (`foxsys1/Portofolio`) Redesign Contract

> **Authority:** This document is the single source of truth for every agent, designer, coder, and reviewer working on `foxsys1/Portofolio`. It **supersedes** the previous `DESIGN.md`, `DIRECTION_PICK.md`, `REDESIGN_BRIEF.md`, and `IMPLEMENTATION_PLAN.md` from commit `fad1bfb`.
>
> **Creative Direction:** **Ancient Greek Mythology — The Forge of Hephaestus**, rendered in a **TED-Ed 2D cut-paper / cardboard theater art style** with **live articulated animations**, **clear episode-style narration**, **multi-page pagination**, and **standardized UI engineering polish**.
>
> **Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Framer Motion 14, Lucide React.
> **Repo Path (`laptopold`):** `/home/jackson/ai-server/hermes-workspace/portfolio` (`origin`: `foxsys1/Portofolio`, `main`).

---

## 1. What We Keep vs. What We Fix From Commit `fad1bfb`

| Area | Keep (The Soul) | Fix (The Execution Failures of `fad1bfb`) |
|---|---|---|
| **Theme & World** | Ancient Greek Myth — **Forge of Hephaestus** (craftsmanship, automatons, measured strategy, oracle verification). | Stop reducing the theme to static square PNG blocks and noisy decorative borders. Make it feel like a living **TED-Ed cut-paper storybook**. |
| **Visual Assets** | Warm cardstock & Greek pottery color world (parchment, terracotta, Aegean teal, burnished bronze, obsidian forge). | Replace static image blocks with **animated 2.5D layered cut-paper dioramas** — articulated 2D cardboard/paper figurines (e.g., Hephaestus holding a hammer and hammering sparks onto an anvil, turning gears, sliding chess pieces). |
| **Storytelling** | Real engineering proof (self-hosted AI agents, 20 GB Lichess ML benchmarks, UGM campus leadership). | Add **clear TED-Ed-style narration** guiding visitors chapter-by-chapter through Yazid's story instead of dumping cold resume boxes. |
| **Site Structure** | All verified projects, ML benchmarks, and experience facts from `lib/data.ts`. | Break up the monolithic 10-band single-page scroll into **focused, paginated multi-page routes** (`/`, `/work`, `/work/[slug]`, `/lab`, `/journey`, `/contact`). |
| **Navigation** | Clean editorial brand identity (`Yazid Ata`). | **Kill all duplicate navigation.** Permanently delete `IndexRail` (sticky Roman-numeral bar), `UtilityMarquee` (ticker), `EdgeTab` (floating right tab), and `MeanderFrieze` strips. Keep **ONE decisive `TopNav`**. |
| **UI Polish & Fonts** | Warm editorial warmth. | Apply standardized UI design guidelines (**Material Design 3 + Apple HIG + IBM Carbon + Radix UI**) for clean spacing, tonal cardstock depth (not harsh `0px` strokes everywhere), cohesive non-generic typography (**ban monospace-everywhere**), and zero text overflow (`Multi-Provider LLM` bug fixed by construction). |

---

## 2. Standardized Design System Synthesis & Reference Mapping

Rather than locking visually to any single corporate brand, our UI chrome synthesizes the **universal engineering laws** of four industry-standard design systems while letting **TED-Ed Greek Cut-Paper Art** own 100% of the aesthetic personality:

### 2.1 Multi-Standard UI Design Guidelines (The Structural Frame)
| Standard Referenced | Principles Adopted in This Portfolio |
|---|---|
| **Material Design 3 (M3)** | **5-tier Tonal Surface Ladder** (separate cards by paper-tone shift instead of heavy borders), deliberate **Shape Scale** (`8px` / `12px` / `16px` / `24px` / `full`), strict **8dp baseline spacing grid**, and clear focus/hover state layers. |
| **Apple Human Interface Guidelines (HIG)** | **Spatial layering & depth** (translucent top bar on scroll, clear foreground/midground/background hierarchy matching 2.5D cut-paper depth), **>= 44px touch targets** on mobile, and clean optical tracking that tightens on display titles. |
| **IBM Carbon Design System** | **Expressive vs. Productive dual typography**: Expressive theatrical serif for chapter/story headlines paired with clean Productive sans-serif for navigation, controls, cards, and data tables; disciplined `2x` spacing scale (`8, 16, 24, 32, 48, 64px`). |
| **Radix UI Typography & Accessibility** | **Automatic line-height & tracking tightening** as font sizes increase, strict semantic HTML landmarks, keyboard-navigable interactive diagrams/tabs, and WCAG AA/AAA contrast across Light and Dark modes. |

### 2.2 Portfolio Architecture Reference: `https://www.oqexip.site/`
What we **adopt** from `oqexip.site` (structural & experiential strengths):
- **Multi-page App Router hub** where every page stays crisp (~1.2–2.2 viewports) instead of one marathon scroll.
- **Single decisive top navigation bar** with clear route pills, a Light/Dark theme switch, and a clean mobile slide-down menu.
- **Real pagination** on the project catalog (`Prev / 1 / 2 / Next` with page counter) so each card breathes.
- **Human personality & interactive delight** right on `/` so the site immediately feels crafted and alive.

What we **do NOT copy** from `oqexip.site`:
- Its neo-brutalist `0px` black-stroke comic aesthetic, pixel fonts, or monospace-heavy body copy. Our visual language is **TED-Ed Greek Cut-Paper Theater** framed by clean standardized UI ergonomics.

---

## 3. TED-Ed Greek Mythology Art Style & Animated Diorama Pipeline

### 3.1 Core Visual Language (Grounded in User's 4 TED-Ed Reference Frames)
Reference frames archived on `laptopold` at `/home/jackson/ai-server/hermes-workspace/portfolio-refs/ted-ed/` (`ref-1-athens-cutout.jpg`, `ref-2-icarus-night.jpg`, `ref-3-temple-hall.jpg`, `ref-4-talos-volcano.jpg`). Every diorama MUST match this exact visual grammar:
- **Bold Hand-Inked Cutout Figurines:** Stylized 2D characters filled with flat warm gouache pigments (burnished bronze, ochre gold, terracotta-copper, or espresso pottery-silhouette) outlined with expressive dark ink contours (deep umber, charcoal, or midnight indigo) so they read like scissor-cut painted cardstock puppets.
- **Naturally Segmented Geometric Anatomy (Talos & Craftsman Style):** Characters (like TED-Ed's chunky bronze Talos with wave-scroll shoulder plates and articulated gauntlets, or Hephaestus at the anvil) are built from clean geometric plates/limbs so joint pivots rotate naturally without distortion.
- **Painterly Atmospheric Backdrops (Multi-Plane 2.5D Depth):** Pair crisp foreground cutouts against evocative matte-textured theatrical stages — peach-apricot volcano sunset over shimmering dusk water, deep indigo gouache night framed in warm kraft paper, slate-teal architectural engraving, or olive-stone Ionic colonnades — separated by subtle physical cardstock drop-shadows (`filter: drop-shadow(0 6px 10px rgba(29, 22, 18, 0.22))`).
- **Restricted Greek Pottery & Forge Palettes:** Each diorama sticks to 3–4 harmonized pigments (burnished bronze, terracotta, ochre gold, indigo dusk, slate-teal, warm parchment) — never chaotic rainbows or neon SaaS gradients.

### 3.2 Animated Cut-Paper Asset Architecture (Replacing Static Image Blocks)
**Rule:** Hero and chapter visual stages MUST be **animated, multi-layer 2D cut-paper scenes**, never single static unmoving PNG boxes.

Every `<CutPaperDiorama>` component supports:
1. **Articulated Joint Hierarchy (Real Cut-Paper Puppet Rig):**
   - Characters and mechanisms are composed of separate overlapping paper pieces pinned at real pivot points (`transform-origin` at shoulder, elbow, wrist, head/neck, gear center).
   - **Anticipation & Impact Easing (Not Robotic Sine Waves):** Animations follow classic 2D animation timing — e.g., Hephaestus's hammer arm draws back slowly (anticipation), snaps downward onto the anvil (`cubic-bezier(0.22, 0.9, 0.3, 1)`), and triggers synchronized secondary motion!
2. **Synchronized Secondary Motion & Micro-Interaction:**
   - **Prologue Hero (`HephaestusForgeDiorama` on `/`):** Layered cut-paper Greek forge interior. Hephaestus (stylized 2D cardboard/paper craftsman figurine) holds a bronze hammer and **hammers glowing metal on a stone anvil** in a rhythmic cycle. On every strike impact: cut-paper gold/ember sparks burst upward, furnace glow pulses behind the bellows, and the anvil subtly recoils. Clicking/hovering the stage triggers an interactive extra **Forge Strike**!
   - **Autonomous Agent Stack (`TalosAutomatonDiorama` on `/work/autonomous-agent-stack` & `/lab`):** Cut-paper bronze automaton & interlocking verdigris gears rotating in counter-sync, with glowing golden Fates' threads pulsing between nodes.
   - **Chess Move Predictor (`AthenaBoardDiorama` on `/work/chess-move-predictor`):** Layered cut-paper marble board & Ionic column with obsidian/terracotta chess pieces sliding across move-20 trajectories along animated golden arcs.
   - **Oracle ML Lab (`OracleScaleDiorama` on `/lab`):** Cut-paper brass balance scales tipping dynamically when switching between Chess, Ames, and Titanic benchmarks (visually showing model lift vs. baseline!).
   - **Mouse/Scroll Multi-Plane Parallax:** Subtle 2.5D depth shift (`4px–14px` max across planes) on pointer move, automatically disabled when `prefers-reduced-motion: reduce` is enabled.

### 3.3 Asset Production Pipeline (LOCKED: Hybrid Cut-Paper Cutouts + Articulated Joint Rig)
To ensure studio-grade cartoon/paper craftsmanship without requiring any manual animation or `.riv` files from the user:
- **LOCKED Primary Pipeline (100% Automated End-to-End by Build Agents):**
  1. Generate richly textured TED-Ed cut-paper **background/scenery plates** (without baked-in characters) and **clean isolated character/prop part sheets** (torso, head, hammer arm, anvil, gears, chess pieces) on solid chroma backgrounds via `image-generator`.
  2. Run a deterministic Python (`Pillow` / alpha-keying / edge-feathering) script to slice clean transparent `.webp`/`.png` cardstock layers with crisp paper edges and bold ink contours matching the reference frames.
  3. Composite & rig the separated paper layers inside `<CutPaperDiorama>` components using Framer Motion bone-pivot hierarchies (`transform-origin` at joints), real CSS/SVG `drop-shadow` depth between planes, and vector spark/smoke/arc particles!
  4. Where crisp geometric precision works better (gears, scales, sparks, arcs, bellows), combine clean hand-crafted layered paper-cut SVGs with `<feTurbulence>` matte cardstock grain and `<feDropShadow>` layer shadows.
- **Optional Future Extension:** `<DioramaStage>` exposes a clean pluggable wrapper so external Lottie/Rive assets can still be swapped in later if ever desired, with zero layout rewrite.

---

## 4. TED-Ed Storytelling & Clear Narration System

Every page reads like a concise, engaging **TED-Ed episode chapter** — warm, human, curious, and crystal clear — never dry corporate bullet soup:

### 4.1 The Unifying Narrative Voice
- **Protagonist:** Yazid Ata — Information Engineering student at Universitas Gadjah Mada (UGM), Yogyakarta.
- **Core Story Arc (3 Chapters):**
  1. **The Agora (Origin):** Before forging AI systems, Yazid learned how real software survives real people — leading frontend teams for UGM's campus platforms (`FindIT! UGM`, `KPU KMTETI`, `GDGOC UGM`).
  2. **The Oracle's Scale (Measured ML):** Then came the discipline of proof — streaming 20 GB of Lichess games chronologically so no future data could leak, and logging honest failures (Lasso collapsing to the mean on Ames; rejecting Cabin Deck on Titanic when CV fell).
  3. **The Living Forge (Autonomous AI):** Today, he builds self-hosted autonomous agent stacks (`n8n` + `Hermes Agent` + `9Router` multi-provider failover on Docker & Tailscale) that keep working even when a provider's quota burns out.
- **Narration Format Rules:**
  - Each page opens with a crisp **Chapter Label** (clean proportional sans — *never* uppercase monospace!) + an expressive **Story Headline** + a **2–3 sentence TED-Ed narrator lead** that hooks the reader in plain, vivid English.
  - Every case study (`/work/[slug]`) follows a clear **4-Act Narrated Structure**:
    - **Act I · The Spark (Problem):** What broke or what question demanded an answer?
    - **Act II · At the Anvil (Key Engineering Decisions):** What tradeoffs were made, what failed first, and why this design won?
    - **Act III · The Mechanism (Live Visual / Evidence):** Animated diorama, overflow-proof pipeline visualizer, or interactive benchmark chart.
    - **Act IV · The Proof (Outcome & Lesson):** Verified numbers, GitHub link, and what carried forward into the next chapter.

---

## 5. Information Architecture, Single Navbar & Pagination

### 5.1 ONE Single Decisive Navigation Bar (`components/TopNav.tsx`)
Rendered once in `app/layout.tsx`. **Zero secondary navbars anywhere.**
- **Permanently Deleted Components:** `UtilityMarquee`, `IndexRail`, `EdgeTab`, `MeanderFrieze`.
- **Desktop (`>= 768px`, `64px` height, sticky with subtle backdrop blur on scroll):**
  - **Left:** Wordmark `Yazid Ata` (links to `/`, clean proportional type, small subtle anvil/spark mark).
  - **Center:** 5 clean chapter links with warm tonal active pill (`rounded-full`, Framer Motion `layoutId="active-chapter"`):
    1. `Forge` (`/`)
    2. `Work` (`/work` — active on `/work/[slug]`)
    3. `Lab` (`/lab`)
    4. `Journey` (`/journey`)
    5. `Contact` (`/contact`)
  - **Right:** Day/Forge-Night theme toggle (`40x40px` icon button, `rounded-full`) + quiet `Contact` pill button (only when not on `/contact`).
- **Mobile (`< 768px`):** Wordmark + Theme Toggle (`44px`) + Menu Button (`44px`) opening a clean M3/HIG slide-down sheet with `48px`-tall links.
- **Case Study Subpages (`/work/[slug]`):** Same single `TopNav` (`Work` active) + one quiet inline `← Back to Work` link inside the article header.

### 5.2 Multi-Page Route Map & Pagination Rules

| Route | Chapter Role | Pagination / Progressive Disclosure | Target Length (1440px) |
|---|---|---|---|
| **`/`** | **Prologue · The Forge of Hephaestus** — Interactive animated **Hephaestus Hammering Forge Diorama** alongside clear TED-Ed opening narration, 3 verified proof highlights (no noisy laurel SVG clutter), 2 curated featured story previews, and clear chapter entry into `/work` & `/lab`. | Zero dumping of full toolkit, full experience timeline, full pipeline, or full ML tables. | ~1.5 – 1.8 viewports |
| **`/work`** | **Chapter I · Forged Works** — Filter chips (`All`, `AI & Agents`, `ML Systems`, `Campus Platforms`) + spacious editorial story cards with miniature animated/layered cut-paper previews linking to `/work/[slug]`. | **URL-synced pagination (`?page=1&category=all`)**, **2 projects per page**, crisp bottom pagination bar: `Previous` · `1` · `2` · `Next` + `Page 1 of 2 · 4 works`. | ~1.3 – 1.6 viewports |
| **`/work/[slug]`** | **4-Act Narrated Case Studies:** `/work/autonomous-agent-stack`, `/work/chess-move-predictor`, `/work/findit-kpu-platforms`, `/work/koscheck-gdgoc`. | Bottom **Previous / Next Work** story-turner cards. | ~2.0 – 2.6 viewports |
| **`/lab`** | **Chapter II · Pipeline & Oracle Lab** — Two focused interactive workbenches:<br>1. **Autonomous Agent Pipeline** (overflow-proof HTML/CSS cards + glowing Fates' Thread flow + stage inspector).<br>2. **The Oracle's Scale (ML Benchmarks)** — Chess, Ames Housing, Titanic. | ML Benchmarks use a **segmented Experiment Switcher (`01 Chess` / `02 Ames` / `03 Titanic`) + `Prev / Next` stepper** — rendering only ONE complete benchmark ledger at a time! | ~1.6 – 2.0 viewports |
| **`/journey`** | **Chapter III · The Chronicle & Tools** — Clear narrated origin arc (Campus Leadership -> Audited ML -> Autonomous Agents), 5-entry chronological chronicle (`FindIT! UGM` to `Pentas Tunggal`), UGM Education card, and calm 3-group Toolkit with the 21 local monochrome SVGs in `public/icons/`. | Clean grouped visual cards; zero cramped tables. | ~1.8 – 2.2 viewports |
| **`/contact`** | **Epilogue · Commission the Forge** — Availability (`Available for freelance & paid internships · Yogyakarta UTC+7`), direct email with one-click copy + toast feedback, GitHub & LinkedIn cards, and concise inquiry launcher. | Fits cleanly in ~1 viewport. | ~1.0 – 1.2 viewports |

Every page ends with a **minimal Single-Row Footer** (identity, Yogyakarta UTC+7, links, and a quiet sequential `Next chapter: [Title] →` pagination link).

---

## 6. Color System, Surfaces, Shape & Typography (Greek Cardstock + Design-System Polish)

### 6.1 Color Tokens (Greek Pottery & Forge Palette, Mapped to Standardized Tonal Tiers)

#### Daylight Temple / Cardstock Mode (`:root`)
| Token | Hex | Role |
|---|---|---|
| `--surface-canvas` | `#F6F0E4` | Warm matte papyrus base canvas (never `#FFFFFF`) |
| `--surface-paper-high` | `#FCF9F2` | Elevated cut-paper cards & focal panels |
| `--surface-paper` | `#EFE7D8` | Resting tonal cards, inset panels, filter bar |
| `--surface-paper-deep` | `#E4D9C5` | Hover container tone, recessed wells, progress tracks |
| `--ink-primary` | `#1D1815` | Amphora charcoal — primary headlines & body ink (15:1 contrast) |
| `--ink-secondary` | `#534A42` | Warm stone — narration subcopy & metadata (>= 7:1 contrast) |
| `--ink-subtle` | `#7A6F64` | Quiet captions & dividers |
| `--accent-terracotta` | `#B83B32` | Red-figure terracotta — primary CTAs, active highlights, forge fire |
| `--accent-terracotta-soft` | `#F6DDD8` | Tonal terracotta pill/container fill (`ink: #4A120E`) |
| `--accent-aegean` | `#246057` | Aegean verdigris — verified ML proofs, active nav pill, live status |
| `--accent-aegean-soft` | `#D6EAE5` | Tonal Aegean active nav pill & selected chip (`ink: #10352F`) |
| `--accent-bronze` | `#A66814` | Burnished bronze — chapter accents, forge sparks, warm highlights |
| `--accent-bronze-soft` | `#F5E6CB` | Tonal bronze badge container (`ink: #3B2304`) |
| `--border-hairline` | `rgba(29, 24, 21, 0.10)` | Ultra-subtle hairline — used *sparingly* (only scrolled nav, inputs, active rings) |

#### Forge Night / Obsidian Mode (`.dark`)
| Token | Hex | Role |
|---|---|---|
| `--surface-canvas` | `#151210` | Volcanic obsidian forge base (never `#000000`) |
| `--surface-paper-high` | `#241F1B` | Elevated dark cardstock panels |
| `--surface-paper` | `#1D1916` | Resting cards & nav container |
| `--surface-paper-deep` | `#2E2823` | Hover container state & interactive wells |
| `--ink-primary` | `#F4EDE0` | Warm parchment ink |
| `--ink-secondary` | `#C2B8A9` | Secondary narration ink |
| `--ink-subtle` | `#8F8578` | Quiet metadata |
| `--accent-terracotta` | `#EE7B66` | Glowing ember CTA & primary dark-mode accent (`on-accent: #3F1009`) |
| `--accent-terracotta-soft` | `#5C2119` | Dark ember tonal container (`ink: #FCE0DA`) |
| `--accent-aegean` | `#69C5BA` | Patina teal — verified ML proof & failover thread (`on-accent: #0B332E`) |
| `--accent-aegean-soft` | `#1C443E` | Dark Aegean active nav pill (`ink: #D2EFEA`) |
| `--accent-bronze` | `#E8AF4A` | Molten gold sparks & highlights |
| `--accent-bronze-soft` | `#4D350C` | Dark bronze container (`ink: #FBE9C8`) |
| `--border-hairline` | `rgba(244, 237, 224, 0.11)` | Subtle dark divider (sparingly) |

### 6.2 Shape & Cardstock Depth (Eliminating Sharp `0px` Stroke Clutter)
- **Radii Scale:**
  - `8px` (`--radius-xs`): Compact badges, input fields, inline code.
  - `12px` (`--radius-sm`): Inset stat tiles, secondary buttons, icon frames.
  - `16px` (`--radius-md`): Project cards, pipeline stage cards, experience items.
  - `24px` (`--radius-lg`): Animated `<CutPaperDiorama>` theater stages, inspector panels.
  - `9999px` (`--radius-full`): Primary CTAs, nav pills, category chips, pagination buttons.
- **Tonal Depth First, Zero Stroke Spam:**
  - Separate UI cards from the canvas via tonal contrast (`--surface-paper-high` or `--surface-paper` on `--surface-canvas`) + soft cardstock shadows (`0 2px 8px rgba(29,24,21,0.06)` resting; `0 8px 20px rgba(29,24,21,0.10)` with `-2px` lift on hover).
  - **Ban** `0px` boxy stele borders, `SteleCorner` brackets, double frames, and decorative stroke grids around every table row.

### 6.3 Typography System (Expressive TED-Ed Editorial + Anti-Monospace-Slop Law)
- **Display & Chapter Headlines (Expressive Voice):** **`Fraunces`** (Google Font variable optical serif, weights `500`, `600`, `700` + `italic` for warm storytelling emphasis). Tactile, carved yet playful — fits TED-Ed Greek myth narration without feeling stiff or generic.
- **Narration, UI, Nav, Cards, Chips & Metrics (Productive Voice — 98% of site):** **`Plus Jakarta Sans`** (weights `400`, `500`, `600`, `700`, `font-variant-numeric: tabular-nums` on all numbers/scores). Warm, crisp, ultra-readable at every size from `12px` to `20px`.
- **Code Only (`<= 2%` of site):** `JetBrains Mono` strictly inside literal `<code>` / `<pre>` snippets or CLI commands.
- **HARD BANS:**
  - **NEVER** use monospace (`font-mono` / `JetBrains Mono`) on nav links, section eyebrows, card kickers, buttons, tags, dates, metrics, or pipeline stage labels.
  - **NEVER** spam `uppercase tracking-[0.15em]` micro-labels. Eyebrows use clean Title Case or Sentence Case `Plus Jakarta Sans` (`13px`, weight `600`, colored with `--accent-terracotta` or `--accent-aegean`).
  - **NEVER** render any text smaller than `12px` in HTML or SVG.

| Role | Font & Weight | Size | Line Height | Tracking |
|---|---|---|---|---|
| Hero Story Title (`H1`) | `Fraunces` 600 | `clamp(2.5rem, 4.8vw, 3.85rem)` | `1.06` | `-0.025em` |
| Chapter / Page Title (`H1/H2`) | `Fraunces` 600 | `clamp(1.85rem, 3.1vw, 2.65rem)` | `1.12` | `-0.02em` |
| Card / Case-Study Title (`H3`) | `Plus Jakarta Sans` 700 | `clamp(1.2rem, 1.7vw, 1.45rem)` | `1.28` | `-0.015em` |
| Narration Lead | `Plus Jakarta Sans` 400 | `clamp(1.0625rem, 1.3vw, 1.1875rem)` | `1.62` | `0` |
| Body Prose | `Plus Jakarta Sans` 400 | `1rem` (16px) | `1.65` | `0` |
| Nav / Buttons / Tabs | `Plus Jakarta Sans` 600 | `0.875rem` (14px) | `1.25` | `0` |
| Eyebrows / Chips / Metadata | `Plus Jakarta Sans` 600 | `0.8125rem` (13px) | `1.35` | `0.01em` |
| Captions / Footnotes | `Plus Jakarta Sans` 500 | `0.75rem` (12px floor) | `1.4` | `0.01em` |

---

## 7. Overflow-Proof Pipeline Visualizer (`components/PipelineVisualizer.tsx`)

Permanently fixes the `Multi-Provider LLM` overflow and `ORCHESTRATION•` dot-collision defects:
1. **ZERO SVG text-in-boxes.** All 4 stages (`Ingress`, `Orchestration`, `Failover`, `Execution`) are semantic HTML `<button>` cards inside a responsive CSS Grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`).
2. **Collision-Proof Card Anatomy:**
   - Top row: `flex items-center justify-between gap-2` — `Stage 01 · Ingress` (`Plus Jakarta Sans` 600, `13px`) on the left, `h-2.5 w-2.5 shrink-0 rounded-full` status dot on the right.
   - Stage title: `text-base font-bold text-left leading-snug` (wraps naturally).
   - Tools list: `flex flex-wrap gap-1.5 mt-3` rendering `9Router`, `Multi-Provider LLM`, and `Retry Queue` as individual soft tonal pills (`rounded-full px-2.5 py-1 text-xs font-medium`). Zero truncation, zero overflow at any viewport!
   - Active ring: `ring-2 ring-[var(--accent-terracotta)]` + subtle tonal fill shift.
3. **Golden Fates' Thread Connector:** Clean animated SVG/CSS flow indicator between stages + a dedicated **Failover Return Track** directly below the grid (*"Quota hit at Stage 03? Automatic failover loops straight back to Stage 02 Orchestration."*).
4. **Stage Inspector Panel:** Warm cardstock panel (`rounded-3xl p-6 sm:p-8`) beneath the grid showing full stage narration and stack tools with smooth `AnimatePresence` transitions.

---

## 8. Verified Factual Inventory (Zero Fabrication Rule)

All narrative copy, metrics, and links MUST stay strictly grounded in verified facts from `lib/data.ts`:
- **Identity:** Muhammad Arifudin Yazid Ata (`Yazid Ata`), Information Engineering @ Universitas Gadjah Mada (UGM), Yogyakarta, Indonesia (`UTC+7`). `simonandreas769@gmail.com` · `github.com/foxsys1` · `linkedin.com/in/yazid-ata` · `Available for freelance & paid internships`.
- **Work 01 (`autonomous-agent-stack`):** Self-hosted multi-agent stack on Docker + Tailscale connecting Telegram & webhooks -> `n8n` + `Hermes Agent` -> `9Router` multi-provider LLM quota failover -> `Antigravity CLI` / GitHub / Vercel.
- **Work 02 (`chess-move-predictor`):** Streamed 20 GB Lichess April 2017 archive via `python-chess` at move 20. Chronological split (`38,148` train / `3,799` test). Scores: CatBoost `0.7491`, Ensemble `0.7486`, Logistic Curve `0.6676`, Elo Rule `0.6337`, Majority `0.5135`. Repo: `foxsys1/chess_analysis`.
- **Work 03 (`findit-kpu-platforms`):** Campus platforms origin — `FindIT! UGM` (Frontend & Team Lead, 2025–Present) & `KPU KMTETI` (Head of Frontend, 2024–2025).
- **Work 04 (`koscheck-gdgoc`):** `KosCheck` (Flutter + REST API) & `GDGOC UGM Study Case` (Backend API + E-Commerce Storefront, 2025).
- **ML Lab Additional Benchmarks (`/lab`):**
  - **Ames Housing (`foxsys1/ames_housing_dataset`):** 8 regressors, 5-fold CV, 1,459 predictions (median `$156,565`). CatBoost `0.1135` RMSLE vs Ridge `0.1182`; honest failure: Lasso & ElasticNet collapsed to `0.3993` RMSLE.
  - **Titanic (`foxsys1/titanic_dataset`):** 891 rows, 5-fold CV, 6-step ablation. CatBoost `0.841` vs Gender+Class rule `0.773`; honest rejection: Deck extraction dropped `0.839 -> 0.835` and was cut.
- **Experience Chronicle (`/journey`):** `2025–Present` FindIT! UGM (Frontend & Team Lead) · `2025` GDGOC UGM (Study Case & API Contributor) · `2024–2025` KPU KMTETI (Head of Frontend) · `2024` DTETI Training (Frontend Instructor) · `2023` Pentas Tunggal (Stage & Web).

---

## 9. Mandatory Automated QA & Visual Gate (Zero-Defect Contract)

No implementation pass is complete until ALL checks pass with concrete evidence:
1. **Build Gates:** `npx tsc --noEmit`, `npm run lint`, and `npm run build` all exit `0` across all routes (`/`, `/work`, `/work/[slug]`, `/lab`, `/journey`, `/contact`).
2. **Playwright Multi-Viewport DOM Audit (`390x844`, `768x1024`, `1440x900` in both Daylight & Forge Night themes on EVERY route):**
   - Zero horizontal scroll (`scrollWidth <= clientWidth`).
   - Zero element/text overflow (`el.scrollWidth <= el.clientWidth + 1` and `child.right <= parent.right + 1` on all cards, pills, and pipeline stages).
   - Exactly **1** `<nav>` primary bar in DOM; zero sticky chapter rails, marquees, or floating edge tabs.
   - Zero `font-mono` / `JetBrains` computed on `nav`, headings, buttons, eyebrows, chips, or diagram labels.
   - Zero rendered text smaller than `12px`.
   - Interactive assertions: `/work` pagination switches `?page=1` <-> `?page=2`; `/lab` pipeline clicks update inspector with zero overflow; `/lab` ML stepper switches Chess/Ames/Titanic; Diorama animations run smoothly and honor `prefers-reduced-motion`.
3. **Visual Inspection:** Capture and visually review screenshots of every route (including animated diorama mid-motion checks) before declaring completion.

---

## 10. Phased Implementation Roadmap (Phase 2 — After User Approval)

1. **Phase 2.1 — Cut-Paper Asset & Puppet Rig Creation:** Build the animated TED-Ed cut-paper dioramas (starting with the hero `HephaestusForgeDiorama` hammering anvil + sparks, plus `TalosAutomatonDiorama`, `AthenaBoardDiorama`, and `OracleScaleDiorama`) using layered transparent cut-paper assets / sculpted layered paper-cut SVGs + Framer Motion joint rigs.
2. **Phase 2.2 — Design System Foundation & Single Shell:** Configure `Fraunces` + `Plus Jakarta Sans` in `app/layout.tsx`, write Daylight/Forge-Night cardstock tokens in `app/globals.css`, implement anti-FOUC theme switching, and build the single `TopNav` + `Footer`.
3. **Phase 2.3 — Multi-Page Routes, Narration & Pagination:** Implement `/`, `/work` (URL-paginated), `/work/[slug]` (4-Act TED-Ed narrated case studies), `/lab` (overflow-proof `PipelineVisualizer` + Oracle ML stepper), `/journey`, and `/contact`.
4. **Phase 2.4 — Legacy Cleanup & Full Playwright Audit:** Delete all legacy one-pager/duplicate-chrome files (`UtilityMarquee`, `IndexRail`, `EdgeTab`, `MeanderFrieze`, `FatesPipelineDiagram`, `SteleCorner`, etc.), run full static + Playwright multi-viewport geometry & visual checks, and ship only at `defectCount === 0`.

