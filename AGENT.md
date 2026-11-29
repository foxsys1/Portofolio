# AGENT.md: The Forge of Hephaestus v2 (foxsys1/Portofolio)

> **Authority:** Single source of truth for every agent, designer, coder, and reviewer working on `foxsys1/Portofolio`. Supersedes v1 `AGENT.md` (`commit 2749996`), `DESIGN.md`, `DIRECTION_PICK.md`, `REDESIGN_BRIEF.md`, and `IMPLEMENTATION_PLAN.md`.
>
> **Aesthetic Soul:** **Ancient Greece (Papyrus Paper, Olive/Cedar Tree Bark, Sun-Bleached Palace Limestone, Mineral Terracotta & Burnished Bronze)** crafted in authentic **TED-Ed 2.5D Cut-Paper Cardboard Theater** style, paired with **human editorial storytelling**, **strict equal-height architectural grids**, and **zero AI-slop tropes**.
>
> **Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Framer Motion 14, Lucide React, local studio `.woff2` fonts (`next/font/local`).
> **Repo Path (`laptopold`):** `/home/jackson/ai-server/hermes-workspace/portfolio` (`origin`: `foxsys1/Portofolio`, `main`, live at `https://portfolio-one-peach-fhtkox8dkr.vercel.app`).

---

## 1. Forensic Diagnosis of v1 (`commit 2749996`) & Mandatory Fixes

Measured via live `/browser` visual + DOM bounding-box audit at `1440x900` (Light & Dark) and `laptopold` Hermes `audit-layout`:

| Audit Area | Measured v1 Failure | v2 Mandatory Contract |
|---|---|---|
| **Color Theory & Vibe** | Dark Mode (`#151210` charcoal + `#EE7B66` SaaS coral + `#69C5BA` neon mint) reads as a generic dark SaaS template. Light Mode has flat untextured fills, pastel SaaS pills, and a near-black forge rectangle punching a harsh hole on `/`. | **Light-First Ancient Greece Material Triad** (60% Papyrus/Parchment, 30% Olive/Cedar Tree Bark & Palace Travertine, 10% Mineral Terracotta/Bronze/Laurel) + **Rebuilt Kiln & Cedar Bark Dark Mode** (warm walnut/bark surfaces, parchment ink, kiln terracotta & ochre bronze; ZERO neon mint/coral). |
| **Animated Dioramas (All 6)** | Only `HephaestusForgeDiorama` had charm (and its foreground SVG was still blocky thick-stroked primitives). `Talos` (boxy orange blocks + cyan dot), `Athena` (flat skewed trapezoid), and `OracleScale` (no backdrop at all, flat wireframe scale) looked crude. `/work` Page 2 (`FindIT!/KPU` & `KosCheck/GDGOC`) had **zero artwork** (empty boxes with 120px dead air). | **Cohesive 2.5D Cut-Paper Sprite Pipeline for ALL 6 scenes**: generated TED-Ed gouache backdrops + isolated character/prop sprites sliced cleanly via Python `PIL` on `laptopold` into transparent `.webp`/`.png` layers with physical paper shadows and Framer Motion joint rigs. |
| **Equal-Height Card Alignment** | Live DOM measurements proved severe dead vertical voids under shorter cards: **`299.26px` void** under UGM `Academic Home` on `/journey`; **`148.78px` void** under `Oracle's Lesson` on `/lab` (Chess); **`147.87px` void** under left column on `/contact`; 45% empty bottom inside `Languages & Interfaces` on `/journey`; `linkedin.com/in/yazid-ata` broke mid-slug. | **Strict Equal-Height Grid Law**: every side-by-side card/column pair MUST stretch (`items-stretch`, `h-full`, `flex flex-col`, `flex-1` content well or intentional bottom anchor) so sibling bottom edges align within `<= 6px`. Automatically gated by upgraded `audit-layout`. |
| **Anti-AI-Slop & Standing Rules** | Hero had `<Sparkles />` pill badge ("Prologue..."). `audit-layout` failed `/work` (`emDashCount: 1`) and `/journey` (`emDashCount: 5`, `heroFoldDesktop: false`). Double-wrapped nested rounded boxes on `/lab` & `/contact`. Generic pill clouds on `/journey`. `TopNav` jumped on `/contact` when `Let's talk` hid. | **Zero AI-Slop Mandate**: remove `<Sparkles />` hero pill, kill all em dashes (`emDashCount === 0` across every route), kill nested card-in-card clutter, replace `/journey` pill clouds with a balanced architectural Workshop Ledger, keep `TopNav` right-slot width constant across all routes, and pass all copy through `humanizer`. |
| **Human Personality** | No personal photo; felt distant despite narration. | Add Yazid's **stylized TED-Ed cut-paper portrait** on `/journey` (and a subtle craftsman medallion on `/contact`), keeping animated Hephaestus as the hero centerpiece on `/`. |

---

## 2. Standing Rules (Inherited From `studio-web-builder` & `humanizer`)

1. **Frame by direction:** Lead with **AI/ML & Autonomous Systems Engineering** (Information Engineering @ UGM). Frontend is origin story only.
2. **ZERO em dashes (`\u2014`)** anywhere in UI copy, metadata, alt text, SVGs, READMEs, `AGENT.md`, or commit messages. Use colons, commas, parentheses, or full stops.
3. **Zero fabrication:** Every project, metric, date, repo link, and role must stay 100% grounded in verified facts in `lib/data.ts`.
4. **Humanized voice:** Pass all narrative prose through `/opt/data/skills/creative/humanizer/SKILL.md` so it reads like a real engineer and TED-Ed narrator, not LLM boilerplate.
5. **Honest 3-tier asset craft:** Never paste crude boxy SVG rectangles over painterly backdrops or ship empty placeholder boxes. Combine generated matte gouache backdrops + `PIL`-sliced cut-paper sprites + crisp vector motion overlays + local Iconify SVGs (`public/icons/`).
6. **Memory-safe build on 3 GB box:** Kill any leftover `next-server` / `next start` before running `NODE_OPTIONS=--max-old-space-size=1500 /usr/local/bin/npm run build`.

---

## 3. Ancient Greece Color Theory System (60-30-10 Material Ratio)

### 3.1 Daylight Realm (Default `:root`): Sunlit Papyrus, Palace Limestone & Cedar Bark
| Material Role | Token | Hex | Usage & Contrast |
|---|---|---|---|
| **60% Papyrus Canvas** | `--surface-canvas` | `#F1E6D2` | Raw papyrus base with subtle `<feTurbulence>` grain (3.5% opacity). Never `#FFFFFF`. |
| **Palace Limestone Plaque** | `--surface-plaque` | `#FAF4E8` | Elevated travertine/marble cards & editorial panels. |
| **Aged Vellum Well** | `--surface-vellum` | `#E6D8BE` | Recessed containers, secondary panels, filter rails. |
| **Kraft Mat / Bark Well** | `--surface-kraft` | `#D7C3A3` | Physical kraft-paper mat framing every 2.5D diorama (eliminates black-box contrast holes), progress tracks, hover wells. |
| **30% Espresso Tree Bark** | `--ink-primary` | `#241A13` | Charred olive/cedar bark headlines & primary text (13.4:1 on papyrus). |
| **Roasted Cedar Bark** | `--ink-secondary` | `#544132` | Warm bark prose & subcopy (7.4:1 on papyrus). |
| **Weathered Stone** | `--ink-subtle` | `#7A6653` | Quiet captions, dates, numerals (4.7:1 on plaque). |
| **Bark Hairline Rule** | `--border-bark` | `rgba(58, 40, 26, 0.16)` | Architectural 1px stone/ink dividers. |
| **Bark Structural Frame** | `--border-bark-strong` | `rgba(58, 40, 26, 0.30)` | Active stage ring, kraft mat bevel, focus accents. |
| **10% Attic Terracotta** | `--accent-terracotta` | `#A43828` | Primary CTAs, active forge accents (`--on-terracotta: #FAF4E8`, 5.9:1). |
| **Terracotta Wash** | `--accent-terracotta-soft` | `#EED4CA` | Soft clay highlight wash (`--on-terracotta-soft: #4F1810`). |
| **Burnished Ochre Bronze** | `--accent-bronze` | `#9E6818` | Chapter numerals, sparks, warm highlights (`--on-bronze: #FAF4E8`). |
| **Ochre Papyrus Wash** | `--accent-bronze-soft` | `#EFE0BE` | Warm parchment-gold wash (`--on-bronze-soft: #4A2E07`). |
| **Laurel Olive / Patina** | `--accent-laurel` | `#355446` | Verified ML proofs, live availability (`--on-laurel: #FAF4E8`, 7.6:1). |
| **Laurel Limestone Wash** | `--accent-laurel-soft` | `#D5E0D6` | Muted sage-stone tag wash (`--on-laurel-soft: #1B3328`). No neon/pastel mint. |

### 3.2 Night Realm (`.dark`): Candlelit Cedar Bark, Kiln Clay & Parchment Ink
Replaces dark SaaS charcoal/coral/neon-mint with smoked cedar bark, walnut timber, and fired clay:
| Material Role | Token | Hex | Usage & Contrast |
|---|---|---|---|
| **Smoked Cedar Bark Base** | `--surface-canvas` | `#1C1510` | Deep warm cedar-bark night ground with faint organic grain. |
| **Carved Walnut Plaque** | `--surface-plaque` | `#271E17` | Elevated dark timber/clay card plaques. |
| **Dark Olive-Stone Well** | `--surface-vellum` | `#32261D` | Recessed panels & secondary containers. |
| **Hearth Kraft Mat** | `--surface-kraft` | `#3F3024` | Diorama kraft mats, hover states, progress tracks. |
| **Warm Papyrus Ink** | `--ink-primary` | `#F1E6D2` | Warm parchment headlines & body (13.6:1). |
| **Aged Parchment Subcopy** | `--ink-secondary` | `#C7B79F` | Warm sand prose (8.4:1). |
| **Muted Bark Stone** | `--ink-subtle` | `#998772` | Quiet metadata (4.8:1). |
| **Warm Timber Rule** | `--border-bark` | `rgba(241, 230, 210, 0.13)` | Subtle architectural hairline. |
| **Lit Bronze Rule** | `--border-bark-strong` | `rgba(214, 154, 72, 0.34)` | Active focus/selected stage framing. |
| **Kiln Terracotta** | `--accent-terracotta` | `#CC5A43` | Fired kiln clay CTA (`--on-terracotta: #1E110C`, 5.3:1). |
| **Kiln Clay Wash** | `--accent-terracotta-soft` | `#4A221A` | Deep hearth container (`--on-terracotta-soft: #F3CFC6`). |
| **Molten Ochre Bronze** | `--accent-bronze` | `#D69A48` | Hammered bronze gold (`--on-bronze: #211508`). |
| **Bronze Shadow Wash** | `--accent-bronze-soft` | `#443117` | Dark ochre wash (`--on-bronze-soft: #F3DEC0`). |
| **Patina Olive-Laurel** | `--accent-laurel` | `#7BA38D` | Muted mineral olive for ML proof (`--on-laurel: #132219`, 6.2:1). |
| **Patina Wash** | `--accent-laurel-soft` | `#24382D` | Deep olive-slate wash (`--on-laurel-soft: #D3E4D9`). |

---

## 4. Typography & Anti-AI-Slop Surface Craft
- **Display & Chapter Titles:** `Zodiak` (local `.woff2` via `next/font/local` from `public/fonts/zodiak/`).
- **Body, Narration, Nav, UI, Chips & Tabular Metrics:** `Satoshi` (local `.woff2` from `public/fonts/satoshi/`, `tabular-nums` on all metrics).
- **Code Only (`<= 2%`):** `JetBrains Mono` (`public/fonts/jetbrains-mono/`) strictly inside `<code>`/`<pre>`.
- **Architectural Radii:** `6px` tags, `10px` wells/buttons, `16px` plaques, `18px` diorama kraft mats.
- **Hard Bans:**
  - ZERO `<Sparkles />` or "Introducing..." pill badges.
  - ZERO monospace outside `<code>`/`<pre>`.
  - ZERO nested rounded cards-inside-cards (use clean 1px `--border-bark` hairline rows inside one well-framed plaque).
  - ZERO lopsided tech-stack pill clouds.
  - Every diorama sits inside a `.kraft-mat` frame (`padding: 10-12px`, `bg-[var(--surface-kraft)]`, `1px solid var(--border-bark)`).

---

## 5. Cohesive 2.5D Cut-Paper Sprite Pipeline (All 6 Animated Stages + User Portrait)

Pipeline: Generate painterly TED-Ed gouache backdrops + isolated character/prop sprites sequentially via `image-generator` (with `laptopold` `generate-asset` backup), alpha-slice sprites cleanly with `scripts/cutout_sprite.py` (Python `PIL` border flood-fill + subtle cut-paper rim), then animate joint pivots, arcs, sparks, and 2.5D pointer parallax in Framer Motion (respecting `prefers-reduced-motion`).

| # | Route | Component | Layer 0 Backdrop | Layer 1-2 Cut-Paper Sprites & Articulated Motion |
|---|---|---|---|---|
| **1** | `/` | `HephaestusForgeDiorama` | Warmer sunlit-umber vaulted Greek stone forge with terracotta hearth (`forge-backdrop-v2.jpg`) | Paintery cut-paper Hephaestus torso/head + shoulder-pivoted bronze hammer arm + sculpted stone/bronze anvil; anticipation-and-strike hammering, recoil, hearth glow, click-to-strike spark burst |
| **2** | `/work` (01) & `/work/autonomous-agent-stack` | `TalosAutomatonDiorama` | Cretan volcanic dusk bay & travertine pier (`talos-backdrop-v2.jpg`) | Sculpted bronze Talos figure + Ionic marble pedestal & red-figure amphora + counter-rotating bronze gears + flowing golden Fates threads |
| **3** | `/work` (02) & `/work/chess-move-predictor` | `AthenaBoardDiorama` | Sun-dappled olive-stone Ionic temple colonnade (`athena-backdrop-v2.jpg`) | Perspective travertine/obsidian chess plinth + sculpted terracotta knight & obsidian king; knight leaps along golden dotted move-20 arc with landing bounce |
| **4** | `/work` (03) & `/work/findit-kpu-platforms` | `AgoraForumDiorama` | Sunlit Ancient Greek Agora stoa & marble colonnade (`agora-backdrop.jpg`) | Carved marble ballot urn (`KPU KMTETI`) + swaying illuminated papyrus herald scroll (`FindIT! UGM`) + drifting golden sunbeams |
| **5** | `/work` (04) & `/work/koscheck-gdgoc` | `MerchantWorkshopDiorama` | Sun-baked terracotta hillside courtyard & artisan stall (`workshop-backdrop.jpg`) | Architectural house-blueprint tablet (`KosCheck`) + clay amphorae & gently rocking brass merchant compass (`GDGOC`) |
| **6** | `/lab` (Part 2) | `OracleScaleDiorama` | Delphic marble temple sanctuary arch with golden light rays (`oracle-backdrop.jpg`) | Sculpted hammered-bronze fulcrum pillar + spring-pivoted brass crossbar & hanging marble/terracotta pans tipping dynamically across Chess (`0.7491` vs `0.6337`), Ames (`0.1135` vs `0.1182`), and Titanic (`0.841` vs `0.773`) |

### User Portrait (`components/CraftsmanPortrait.tsx`)
- **Placement:** `/journey` (inside the left Academic Home & Craftsman Profile plaque) + `/contact` (subtle 56px kraft-matted circular medallion beside greeting). Hephaestus remains the sole hero centerpiece on `/`.
- **Processing:** `scripts/cutout_sprite.py --mode portrait` converts Yazid's photo into a warm TED-Ed parchment/ink-contour cut-paper cutout (`public/assets/yazid-portrait.webp` and `public/assets/yazid-medallion.webp`).

---

## 6. Strict Equal-Height Grid Alignment Contract

Every multi-column row carrying cards or paired columns MUST declare `items-stretch` + `data-equal-row="<id>"` and every child card/column MUST use `h-full flex flex-col` so sibling top AND bottom edges align within `<= 6px` at desktop (`1440x900`):
- `/`: Unified 3-bay Carved Travertine Proof Ledger Strip; featured 2-card grid uses `data-equal-row="home-featured"` with aligned CTA baselines.
- `/work`: All 4 projects use full 16:10 kraft-matted dioramas; `data-equal-row="work-grid"` pins tags + "Read 4-Act Case Study" flush at the bottom of both cards.
- `/lab`: Pipeline 4-stage grid uses `data-equal-row="lab-stages"`. `MlBenchmarkBench` uses `lg:items-stretch` + `data-equal-row="lab-benchmark"`; right column stretches `Oracle's Lesson` (`flex-1 flex flex-col justify-between` + verified dataset/method footnote) to eliminate any dead void.
- `/journey`: 3 Act plaques use `data-equal-row="journey-acts"`. Academic Home & Craftsman Portrait (`lg:col-span-5`) + Experience Chronicle (`lg:col-span-7`) use `data-equal-row="journey-chronicle"` with both inner plaques `h-full flex flex-col justify-between`. Workshop Toolkit uses a balanced 3-Band Horizontal Workshop Ledger using all 21 local SVGs in `public/icons/`.
- `/contact`: Outer grid uses `data-equal-row="contact-grid"` (`items-stretch`); left column (`flex flex-col gap-5 h-full`) gives the main email plaque `flex-1` so the bottom 3 cards lock flush with the right Commission Brief plaque. All 3 bottom-left cards share identical `.plaque` styling and crisp non-breaking labels (`Yogyakarta, ID` | `github.com/foxsys1` | `/in/yazid-ata`).
- `TopNav`: ONE single sticky navbar with constant right-slot width across all 5 routes.

---

## 7. Verified Factual Inventory (Zero Fabrication Rule)

- **Identity:** Muhammad Arifudin Yazid Ata (`Yazid Ata`), Information Engineering @ Universitas Gadjah Mada (UGM), Yogyakarta, Indonesia (`UTC+7`). `simonandreas769@gmail.com`, `github.com/foxsys1`, `linkedin.com/in/yazid-ata`, `Available for freelance & paid internships`.
- **Work 01 (`autonomous-agent-stack`):** Self-hosted multi-agent stack on Docker + Tailscale connecting Telegram & webhooks -> `n8n` + `Hermes Agent` -> `9Router` multi-provider LLM quota failover -> `Antigravity CLI` / GitHub / Vercel.
- **Work 02 (`chess-move-predictor`):** Streamed `20 GB` Lichess April 2017 archive via `python-chess` at move 20. Chronological split (`38,148` train / `3,799` test). CatBoost `0.7491`, Ensemble `0.7486`, Logistic Curve `0.6676`, Elo Rule `0.6337`, Majority `0.5135`. Repo: `foxsys1/chess_analysis`.
- **Work 03 (`findit-kpu-platforms`):** Campus platforms origin: `FindIT! UGM` (Frontend & Team Lead, `2025-Present`) & `KPU KMTETI` (Head of Frontend, `2024-2025`).
- **Work 04 (`koscheck-gdgoc`):** `KosCheck` (Flutter + REST API) & `GDGOC UGM Study Case` (Backend API + E-Commerce Storefront, `2025`).
- **ML Lab Additional Benchmarks (`/lab`):**
  - **Ames Housing (`foxsys1/ames_housing_dataset`):** 8 regressors, 5-fold CV, 1,459 predictions (median `$156,565`). CatBoost `0.1135` RMSLE vs Ridge `0.1182`; honest failure: Lasso & ElasticNet collapsed to `0.3993` RMSLE.
  - **Titanic (`foxsys1/titanic_dataset`):** 891 rows, 5-fold CV, 6-step ablation. CatBoost `0.841` vs Gender+Class rule `0.773`; honest rejection: Deck extraction dropped `0.839` to `0.835` and was cut.
- **Experience Chronicle (`/journey`):** `2025-Present` FindIT! UGM (Frontend & Team Lead), `2025` GDGOC UGM (Study Case & API Contributor), `2024-2025` KPU KMTETI (Head of Frontend), `2024` DTETI Training (Frontend Instructor), `2023` Pentas Tunggal (Stage & Web).

---

## 8. Mandatory Automated QA & Visual Gate (Zero-Defect Contract)

1. Kill stale `next-server` processes on `laptopold`, then `npx tsc --noEmit`, `npm run lint`, and `NODE_OPTIONS=--max-old-space-size=1500 npm run build` all exit `0`.
2. Upgraded `/opt/data/.local/bin/audit-layout --theme both` passes with `defectCount: 0`, `emDashCount: 0`, `cardHeightMismatches: []`, `slopTells: []` across `/`, `/work`, `/work?page=2`, `/work/autonomous-agent-stack`, `/lab`, `/journey`, and `/contact`.
3. Live deploy verified via `curl` + independent `/browser` visual inspection in both Sunlit Papyrus (Light) and Kiln Cedar Bark (Dark) modes.
