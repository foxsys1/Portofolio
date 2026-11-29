# Implementation Plan: "Warm Systems Editorial" Portfolio Rebuild

**Target Workspace:** `/workspace/portfolio` (Next.js 16.1.6, App Router, React 19, Tailwind CSS v4, TypeScript 5, Framer Motion 14)  
**Approved Direction:** Direction D's organic SVG and illustration asset system layered on Direction B's editorial spine and Direction A's stripped technical proof layer (`DIRECTION_PICK.md`, 2026-11-29).  
**Positioning Constraint:** Warm and editorial at first glance, technical on second read. Not too techy, not too bland, not too bright. Zero em dashes anywhere in UI copy, metadata, alt text, or commits.

---

## User Review Required

> [!IMPORTANT]
> **Two small specification reconciliations to confirm before execution:**
> 1. **Utility marquee text size (`11px` vs `10px`):** `DIRECTION_PICK.md` Section 3 notes "mono 10px uppercase" for the 30px utility marquee, while Section 8's hard slop gate requires "Display type renders >= 11px everywhere, mobile included". This plan locks the marquee font size to **`11px`** (`text-[11px]`) inside the `30px` strip so it stays razor-compact while strictly passing the `>= 11px` automated gate.
> 2. **Hero focal art vectorization (`vtracer` fallback):** `vtracer` is not installed as a standalone binary in PATH, though `generate-asset` exposes `--type svg --svg-preset illustration`. Execution will generate the warm desk illustration as PNG first (`/assets/hero-desk-lab.png`), attempt SVG vectorization via `generate-asset --type svg --svg-preset illustration` (`/assets/hero-desk-lab.svg`), visually inspect both, and keep the sharper asset with PNG fallback.
> 3. **Existing `public/assets/hero-systems.png`:** The old dark-theme hero image will no longer be referenced. Existing `/assets/agent-stack.png` and `/assets/chess-board.png` remain active in Flagship Work. Confirm if you want `hero-systems.png` deleted or left archived on disk.

---

## 1. Architecture Overview & File-by-File Plan

### Page Section Flow (Exact 10-Band Order from Brief)

```mermaid
flowchart TD
    G["Global Fixed GrainOverlay (1 feTurbulence filter, 4.5% opacity)"]
    ET["Fixed EdgeTab ('OPEN TO WORK', lg+ right edge)"]

    S1["1. UtilityMarquee (30px, #EAE3D6, terracotta 11px mono)"]
    S2["2. Header (borderless: yazid.ata + 4 links + teal status dot)"]
    S3["3. Hero (#intro, asymmetric 42/58 split: display + circled metrics + dashed 26px card + 14-row arc + rotating stamp)"]
    W0["WaveDivider (Hero horizon seam -> #F4EFE6)"]
    S4["4. IndexRail (sticky desktop rail / mobile scroll chips: 00..05)"]
    S5["5. WorkSection (#work, 01: 2-col 0px-radius bento on #FBF7F0 + registration marks + margin dashes)"]
    W1["WaveDivider (Light #F4EFE6 -> #EAE3D6 -> Dark #17140F)"]
    S6["6. PipelineBand (#pipeline, ONLY dark band above footer: #17140F + animated node-edge SVG)"]
    W2["WaveDivider (Dark #17140F -> #EAE3D6 -> Light #F4EFE6)"]
    S7["7. MlLabSection (#ml-lab, 02: Chess, Ames, Titanic rows + deep teal proof + margin dashes)"]
    S8["8. ExperienceSection (#experience, 03: B-style numbered list, Sentient orgs, mono dates, margin dashes)"]
    S9["9. ToolkitSection (#toolkit, 04: D-style warm pastel pills + Iconify simple-icons, Languages/ML/Infra)"]
    W3["WaveDivider (Light #F4EFE6 -> #EAE3D6 -> Dark #17140F)"]
    S10["10. ContactFooter (#contact, 05: dark #17140F contact + copy-email + integrated footer)"]

    S1 --> S2 --> S3 --> W0 --> S4 --> S5 --> W1 --> S6 --> W2 --> S7 --> S8 --> S9 --> W3 --> S10
```

### Exact File Manifest (`[NEW]`, `[MODIFY]`, `[DELETE]`)

#### Core App, Config & Documentation
| Action | Path | Purpose |
|---|---|---|
| `[MODIFY]` | `DESIGN.md` | Replace obsolete "Obsidian Kinetic Systems" contract with the complete "Warm Systems Editorial" design contract (Section 2 below). |
| `[MODIFY]` | `app/layout.tsx` | Wire self-hosted `Cabinet Grotesk`, `Sentient`, and `JetBrains Mono` via `next/font/local`. Remove `next/font/google` and `dark` class. Set `themeColor: "#F4EFE6"`, `colorScheme: "light"`, warm bone body classes, and clean metadata with zero em dashes. Wrap children in `<MotionConfig reducedMotion="user">` via a tiny client provider. |
| `[MODIFY]` | `app/globals.css` | Replace all Obsidian tokens/classes with Tailwind v4 `@theme inline` Warm Systems Editorial tokens, fluid display typography helpers, marquee/stamp/dash-draw keyframes, dashed hero card double-shadow utility, and `@media (prefers-reduced-motion: reduce)` overrides. |
| `[MODIFY]` | `app/page.tsx` | Compose the exact 10 bands, 4 `WaveDivider` seams, single global `GrainOverlay`, and `EdgeTab`. Pure Server Component orchestrating lean interactive islands. |
| `[NEW]` | `components/MotionProvider.tsx` | Tiny `"use client"` wrapper around Framer Motion `<MotionConfig reducedMotion="user">` so reduced-motion propagates globally without turning `layout.tsx` into a client component. |
| `[NEW]` | `components/Reveal.tsx` | Reusable scroll-reveal wrapper using the single motion curve (`0.42s cubic-bezier(0.22, 1, 0.36, 1)`), `12px` lift + opacity fade, `viewport={{ once: true, amount: 0.2 }}`, bypassing offset when `useReducedMotion()` is true. |
| `[NEW]` | `lib/data.ts` | Single source of truth for all verified identity, metrics, work projects, pipeline nodes, ML Lab experiments, experience history, and toolkit items (Section 4 below). |

#### Layout & Page Band Components
| Action | Path | Purpose |
|---|---|---|
| `[NEW]` | `components/UtilityMarquee.tsx` | Band 1: Full-bleed `30px` ticker (`#EAE3D6` bg, `#A85C33` 11px uppercase `JetBrains Mono`, `+` and `·` separators, seamless duplicated track, CSS keyframe loop paused on hover and disabled on reduced motion). |
| `[NEW]` | `components/Header.tsx` | Band 2: Borderless warm header (`#F4EFE6`). Left: `yazid.ata` wordmark (`Cabinet Grotesk` 600, terracotta period). Center/Right: 4 plain editorial text links (`Work`, `ML Lab`, `Experience`, `Contact`), zero pill buttons. Right: subtle `#17625B` live status dot + `YOGYAKARTA UTC+7`. Mobile hamburger drawer on `< md`. |
| `[MODIFY]` | `components/Hero.tsx` | Band 3 (`#intro`): Asymmetric 12-col grid (left 5 cols / ~42% max `620px`, right 7 cols). Left: amber 11px eyebrow, `Cabinet Grotesk` display H1, `Sentient` 400 italic sub-line, two pill CTAs + status pill, 3-metric proof strip with `CircledEmphasis` on `0.7491` and `38,148` + two `CalloutArrow` connectors + 1 `MarginDash`. Right: clipped `DashedRainbowArc` bleeding off right edge behind a `26px`-radius `#FBF7F0` dashed-border card (`3px` ink dashes + soft double shadow) framing the desk illustration, anchored with `RotatingStamp`. |
| `[NEW]` | `components/IndexRail.tsx` | Band 4: Numbered index rail (`00 Intro` through `05 Contact`) using `Sentient` italic numerals + `JetBrains Mono` labels. `sticky top-0 z-30` on desktop (`#F4EFE6/95` with 1px ink hairline top/bottom, `IntersectionObserver` scroll-spy highlighting active section in `#A85C33`). Horizontally scrollable chip strip on mobile (`overflow-x-auto`). |
| `[NEW]` | `components/WorkSection.tsx` | Band 5 (`#work`, `01`): Editorial header with `01` serif numeral, flat editorial category filter tabs (`All`, `AI & Automation`, `ML Systems`, `Web Platforms`), and 2-column asymmetric bento grid of **0px-radius** tiles on `#FBF7F0` with `1px` ink hairline (`rgba(25,22,19,0.16)`), corner `RegistrationMark` crosshairs, and left `MarginDash` markers (4 dashes). Featured span-2 tile showcases `/assets/agent-stack.png` with Overview/Architecture toggle; Chess tile showcases `/assets/chess-board.png` + accuracy bars. |
| `[NEW]` | `components/PipelineBand.tsx` | Band 6 (`#pipeline`): Full-bleed dark instrument band (`#17140F`, `#EDE6D8` cream ink). Only dark band above the footer. Houses the interactive `PipelineDiagram` SVG (`Telegram / Webhooks` -> `n8n + Hermes Agent` -> `9Router Fallback` -> `Antigravity CLI / GitHub / Vercel`), clickable node detail strip in `JetBrains Mono`, and Docker + Tailscale self-hosted note. |
| `[NEW]` | `components/MlLabSection.tsx` | Band 7 (`#ml-lab`, `02`): Editorial case-study rows for Chess Move Predictor, Ames Housing Regression, and Titanic Survival Baseline. Each row prefixed by a `MarginDash` (3 dashes), displaying primary score vs rule/linear baseline in deep teal `#17625B` badges, expandable ablation/failure-mode breakdown, and direct GitHub repo link. |
| `[NEW]` | `components/ExperienceSection.tsx` | Band 8 (`#experience`, `03`): B-style vertical numbered list (`01` to `05`) with left `MarginDash` markers (5 dashes), `Sentient` 500 organization names, role title, `JetBrains Mono` date + context column, and smooth one-line outcome reveal on hover/focus (always visible on touch/mobile). |
| `[NEW]` | `components/ToolkitSection.tsx` | Band 9 (`#toolkit`, `04`): D-style pastel pill grid grouped into **Languages**, **ML**, and **Infra**. Each pill renders a self-hosted monochrome Iconify `simple-icons` SVG (`public/icons/*.svg`) tinted to `#191613` inside a warm tinted surface (`#F3E2D8`, `#F5EBD4`, or `#DCEBE9`) with 1px ink/12 border. |
| `[NEW]` | `components/ContactFooter.tsx` | Band 10 (`#contact`, `05`): Dark `#17140F` instrument contact + integrated footer. Headline, offer summary, terracotta primary `Send Email` button, outlined `Copy Email` button (`simonandreas769@gmail.com`) with `Copied` feedback + clipboard fallback, GitHub & LinkedIn links, corner `RegistrationMark` crosshairs, and bottom colophon (`Muhammad Arifudin Yazid Ata`, `Yogyakarta, Indonesia (UTC+7)`, nav links, `2026`). |
| `[NEW]` | `components/EdgeTab.tsx` | Fixed vertical right-edge tab (`OPEN TO WORK`, `writing-mode: vertical-rl`) on `lg+` screens (`hidden lg:flex`), flush to right edge, `#17140F` fill with `#EDE6D8` 11px mono label, 1px `#EDE6D8/20` border (visible over both light and dark bands), and terracotta dot; links to `#contact`. |

#### Obsolete Components to Delete
| Action | Path | Reason |
|---|---|---|
| `[DELETE]` | `components/Navbar.tsx` | Replaced by `components/Header.tsx` (removes glass dark navbar and pill CTA). |
| `[DELETE]` | `components/WorkBento.tsx` | Replaced by `components/WorkSection.tsx` (removes obsidian 2xl-radius cards). |
| `[DELETE]` | `components/MlArchive.tsx` | Replaced by `components/MlLabSection.tsx`. |
| `[DELETE]` | `components/Experience.tsx` | Replaced by `components/ExperienceSection.tsx`. |
| `[DELETE]` | `components/Contact.tsx` | Replaced by `components/ContactFooter.tsx`. |
| `[DELETE]` | `components/Footer.tsx` | Merged into `components/ContactFooter.tsx` dark instrument footer band. |

#### Hand-Authored SVG Asset Components (`components/svg/`)
| Action | Path | Asset |
|---|---|---|
| `[NEW]` | `components/svg/WaveDivider.tsx` | 3-layer irregular cubic Bezier wave seam divider. |
| `[NEW]` | `components/svg/MarginDash.tsx` | `36x12` organic hand-drawn terracotta margin dash (placed 13 times). |
| `[NEW]` | `components/svg/CircledEmphasis.tsx` | Irregular 2-path offset oval rotated `-3deg` (placed ONLY on `0.7491` and `38,148`). |
| `[NEW]` | `components/svg/CalloutArrow.tsx` | Single-stroke curved callout arrow with `8px` head (2 instances in Hero). |
| `[NEW]` | `components/svg/DashedRainbowArc.tsx` | 14-row concentric warm dashed arc (terracotta -> amber -> teal). |
| `[NEW]` | `components/svg/RotatingStamp.tsx` | Circular `<textPath>` badge rotating `24s` linear infinite. |
| `[NEW]` | `components/svg/RegistrationMark.tsx` | Precision `+` corner registration crosshair at 30% ink. |
| `[NEW]` | `components/svg/GrainOverlay.tsx` | Single fixed full-page `<feTurbulence>` grain overlay at `4.5%` opacity. |
| `[NEW]` | `components/svg/PipelineDiagram.tsx` | Animated node-edge schematic SVG for the `#17140F` instrument band. |

#### Self-Hosted Fonts, Iconify SVGs & Focal Art (`public/`)
| Action | Path | Source |
|---|---|---|
| `[NEW]` | `public/fonts/cabinet-grotesk/*.woff2` | `fetch-fonts --fontshare cabinet-grotesk --weights 400,500,600,700` |
| `[NEW]` | `public/fonts/sentient/*.woff2` | `fetch-fonts --fontshare sentient --weights 400,500` (includes 400 italic + 500 regular) |
| `[NEW]` | `public/fonts/jetbrains-mono/*.woff2` | `fetch-fonts --google "JetBrains Mono" --weights 400,500` |
| `[NEW]` | `public/icons/{n8n,python,nextdotjs,typescript,pytorch,docker,postgresql,tailwindcss,git,linux,vercel}.svg` | `fetch-web-asset --iconify simple-icons:<slug> --color currentColor` |
| `[NEW]` | `public/assets/hero-desk-lab.png` (+ `.svg` if clean) | `generate-asset` warm flat-spot-ink desk scene (terracotta/teal/amber on cream paper) |
| `[KEEP]` | `public/assets/agent-stack.png` | Used in featured Work bento tile. |
| `[KEEP]` | `public/assets/chess-board.png` | Used in Chess Move Predictor Work bento tile. |

---

## 2. DESIGN.md Contract ("Warm Systems Editorial")

During execution, `/workspace/portfolio/DESIGN.md` will be overwritten with this exact design system specification.

### 2.1 Color System & Contrast Budget
Target visual balance: **~72% warm neutral paper/ink, ~28% chromatic accent & focal artwork**. Single primary accent hue (`#A85C33`) with one technical proof hue (`#17625B`) and one 11px eyebrow micro-accent (`#C08A2E`).

| Token | Hex | Surface / Role | Contrast Check |
|---|---|---|---|
| `--color-paper` | `#F4EFE6` | Page canvas (warm bone, NEVER `#FFFFFF`) | Base light field |
| `--color-paper-raised` | `#FBF7F0` | Bento tiles, dashed hero card | Subtle lift over `#F4EFE6` |
| `--color-paper-recessed` | `#EAE3D6` | Utility marquee strip, wave back layer, recessed metric blocks | Subtle recess under `#F4EFE6` |
| `--color-ink` | `#191613` | Primary headings, hairline rules (`rgba(25,22,19,0.16)`), hero dashed border | `15.5:1` on `#F4EFE6` |
| `--color-body` | `#433C34` | Long-form editorial paragraphs | `9.5:1` on `#F4EFE6` |
| `--color-muted` | `#7A7065` | Secondary captions, timestamps, inactive controls | `4.52:1` on `#FBF7F0` (use `#6B6257` for small 11px text on `#EAE3D6` to hold `>= 4.6:1`) |
| `--color-terracotta` | `#A85C33` | **Primary accent:** links, CTA fill, circled emphasis, index numerals, margin dashes (45% op) | `4.65:1` on `#FBF7F0`; `#FBF7F0` text on `#A85C33` is `4.65:1` (AA) |
| `--color-terracotta-dark` | `#8F4B26` | Hover state for primary terracotta CTA & inline text links | `5.8:1` on `#F4EFE6` |
| `--color-teal` | `#17625B` | **Secondary proof hue (technical sections only):** ML Lab metric proof badges, live status dot, pipeline secondary nodes | `6.5:1` on `#F4EFE6` |
| `--color-amber` | `#C08A2E` | **Micro-accent (11px eyebrows & arc mid-ramp only):** eyebrow markers, arc rows 6 to 9 | Decorative / large / dark-surface eyebrow |
| `--color-instrument` | `#17140F` | **Dark instrument band & contact/footer:** warm charcoal-espresso, NEVER `#000000` | Base dark field |
| `--color-instrument-raised` | `#211D16` | Pipeline node cards, dark contact panels | Lift over `#17140F` |
| `--color-cream` | `#EDE6D8` | Primary ink on `#17140F` dark bands | `14.8:1` on `#17140F` |
| `--color-cream-muted` | `#A69D8E` | Secondary ink on `#17140F` dark bands | `6.8:1` on `#17140F` |
| `--color-pill-terra` | `#F1E0D6` | Toolkit pastel pill fill (Languages) | `#191613` ink `13.4:1` |
| `--color-pill-amber` | `#F3E8D0` | Toolkit pastel pill fill (ML) | `#191613` ink `14.2:1` |
| `--color-pill-teal` | `#D8E8E5` | Toolkit pastel pill fill (Infra) | `#191613` ink `13.8:1` |

### 2.2 Local Studio Fonts (`next/font/local`)

Fonts are downloaded locally into `public/fonts/` before build (zero runtime Google Fonts or Fontshare CDN requests).

**Acquisition commands (executed during build phase):**
```bash
fetch-fonts --fontshare cabinet-grotesk --weights 400,500,600,700 --out /workspace/portfolio/public/fonts/cabinet-grotesk
fetch-fonts --fontshare sentient --weights 400,500 --out /workspace/portfolio/public/fonts/sentient
fetch-fonts --google "JetBrains Mono" --weights 400,500 --out /workspace/portfolio/public/fonts/jetbrains-mono
```
*(Verify the exact `.woff2` filenames generated in each folder, especially `Sentient` italic vs regular, before finalizing the `src` array in `app/layout.tsx`.)*

**Exact `app/layout.tsx` wiring pattern:**
```ts
import localFont from "next/font/local";

const cabinetGrotesk = localFont({
  src: [
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/cabinet-grotesk/cabinet-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cabinet",
  display: "swap",
});

const sentient = localFont({
  src: [
    { path: "../public/fonts/sentient/sentient-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/sentient/sentient-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-sentient",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../public/fonts/jetbrains-mono/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/jetbrains-mono/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});
```

**Tailwind v4 `@theme inline` tokens in `app/globals.css`:**
```css
@import "tailwindcss";

@theme inline {
  --font-display: var(--font-cabinet), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-cabinet), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-sentient), Georgia, "Times New Roman", serif;
  --font-mono: var(--font-jetbrains), ui-monospace, SFMono-Regular, monospace;

  --color-paper: #f4efe6;
  --color-paper-raised: #fbf7f0;
  --color-paper-recessed: #eae3d6;
  --color-ink: #191613;
  --color-body: #433c34;
  --color-muted: #6e6459;
  --color-terracotta: #a85c33;
  --color-terracotta-dark: #8f4b26;
  --color-teal: #17625b;
  --color-amber: #c08a2e;
  --color-instrument: #17140f;
  --color-instrument-raised: #211d16;
  --color-cream: #ede6d8;
  --color-cream-muted: #a69d8e;
}
```

### 2.3 Type Scale & Editorial Hierarchy
Target H1-to-body ratio: **~4x** (scales cleanly from `3.1x` at 390px to `4.5x–5.7x` on wide desktop, sitting squarely between Direction A's `2.3x` and Direction B's `6.8x`). Hierarchy comes from scale and sans/serif contrast, never weight shouting.

| Role | Family & Weight | Size | Line Height | Tracking | Measure / Rules |
|---|---|---|---|---|---|
| Display H1 | `Cabinet Grotesk` 700 (500 accent spans) | `clamp(52px, 7.2vw, 116px)` | `0.9` | `-0.035em` | Left-aligned, max 3 lines |
| Section H2 | `Cabinet Grotesk` 700 | `clamp(34px, 4.2vw, 58px)` | `0.98` | `-0.03em` | Left-aligned, paired with `Sentient` index numeral |
| Project / Card H3 | `Sentient` 500 or `Cabinet Grotesk` 700 | `clamp(22px, 2vw, 28px)` | `1.15` | `-0.02em` | Serif for editorial orgs/titles, sans for technical titles |
| Editorial Pull Quote / Sub-line | `Sentient` 400 italic | `clamp(20px, 1.8vw, 26px)` | `1.42` | `-0.01em` | Max `48ch`, left-aligned |
| Body Copy | `Cabinet Grotesk` 400 | `17px` mobile / `18px` desktop | `1.62` | `0em` | Max `62ch`, strictly left-aligned |
| Mono Label / Eyebrow / Metric | `JetBrains Mono` 400/500 | `11px`–`12px` (NEVER `< 11px`) | `1.4` | `+0.14em` (uppercase labels) | Tabular numerals (`tabular-nums`) for scores |

### 2.4 Spacing Rhythm & Radius Contract
- **Max container width:** `1280px` (`max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10`).
- **Editorial section padding:** `py-20 sm:py-28 lg:py-32` (`80px` to `128px`). Hero top padding `pt-10 sm:pt-14 lg:pt-16` so waves, arc, dashed card, and circled metrics sit cleanly above the fold at `1440x900`.
- **Radius rules (strictly quantized):**
  - `0px` (sharp editorial): Flagship Work bento tiles, ML Lab list rows, Experience list rows, Index Rail, Edge Tab, hairline dividers.
  - `26px`: Signature Direction D hero dashed card **only** (`rounded-[26px] border-[3px] border-dashed border-[#191613] shadow-[0_8px_0_rgba(25,22,19,0.06),0_22px_40px_-18px_rgba(25,22,19,0.18)]`).
  - `9999px` (pill): Hero primary/secondary CTA pills (2 max), live availability status pill, Toolkit pastel pills, mobile Index Rail chips.
  - `4px`: Internal schematic nodes inside the `#17140F` Pipeline SVG only.
- **Single Motion Curve:** `0.42s cubic-bezier(0.22, 1, 0.36, 1)` across scroll reveals, hover states, expandable panels, and SVG dash-draw transitions.

### 2.5 Banned Slop Rules (Hard Build Gate)
1. **Zero** centered paragraphs (`text-center` forbidden except single-line button/pill labels).
2. **Zero** pure white (`#FFFFFF`) or pure black (`#000000`) section backgrounds.
3. **Zero** purple-to-blue gradients, neon mint on black, gradient hero blobs, or heavy glassmorphism.
4. **Zero** generic 3-column icon cards and **zero** "Introducing..." eyebrow pills.
5. **Zero** em dashes (`—`) anywhere in copy, alt text, metadata, or commits.
6. **Zero** invented projects, fabricated metrics, fake client logos, or testimonials.
7. **Every** section must contain either a focal visual or a hand-drawn SVG mark.
8. **Every** rendered text element (including SVG captions and mobile `390x844` labels) must be `>= 11px`.
9. **Every** decorative SVG must carry `aria-hidden="true"` and `pointer-events-none`. Dots/halftones must use `<pattern>`, never one `<circle>` per dot.

---

## 3. Hand-Authored Organic SVG & 3-Layer Asset Plan

### 3.1 Layer 1: Hand-Built Inline SVG Components (`components/svg/`)

#### 1. `components/svg/WaveDivider.tsx`
- **Purpose:** Full-bleed 3-layer organic wave horizon separating light and dark bands (plus hero bottom horizon).
- **Dimensions:** `viewBox="0 0 1440 260"`, `preserveAspectRatio="none"`, `className="block w-full h-[96px] sm:h-[140px] lg:h-[190px] pointer-events-none select-none"`, `aria-hidden="true"`.
- **Geometry:** 3 stacked filled `<path>` layers, each with 5 irregular cubic Bezier humps (`C ...`) of varying width and amplitude (`70px`–`170px`, asymmetric crests, zero repeated sine periods) closing cleanly to `L 1440 260 L 0 260 Z`:
  - Back layer: `fill={backColor}` (default `#EAE3D6`, peaks around `y=48..145`).
  - Mid layer: `fill={midColor}` (default `#F4EFE6` or `#D9CFC0` depending on polarity, shifted phase, peaks around `y=95..185`).
  - Front layer: `fill={frontColor}` (matches the exact background color of the following band: `#F4EFE6` or `#17140F`, peaks around `y=135..220`).
- **Props:** `variant: "hero-horizon" | "light-to-dark" | "dark-to-light"`, optional `flip?: boolean`.
- **Exact Placements (4 seams):**
  1. Bottom of Hero (`#EAE3D6` tint -> `#FBF7F0` mid -> `#F4EFE6` front) so organic waves are visibly grounded above/near the fold.
  2. Top of `PipelineBand` (`#EAE3D6` back -> `#D9CFC0` mid -> `#17140F` front, over `#F4EFE6`).
  3. Bottom of `PipelineBand` (`#26211A` back -> `#EAE3D6` mid -> `#F4EFE6` front, over `#17140F`).
  4. Top of `ContactFooter` (`#EAE3D6` back -> `#D9CFC0` mid -> `#17140F` front, over `#F4EFE6`).

#### 2. `components/svg/MarginDash.tsx`
- **Purpose:** Direction D's signature left-margin row accent (matching Josh Comeau's 13 margin accents).
- **Dimensions:** `width={36}`, `height={12}`, `viewBox="0 0 36 12"`, `aria-hidden="true"`, `pointer-events-none`.
- **Geometry & Stroke:** 3 slightly organic, hand-skewed horizontal stroke segments (`M2 6.5 C9 5.2 15 6.8 21 5.9`, `M25 6.1 C28 5.6 31 6.3 34 5.7`, subtle upper tick `M6 2.5 C10 2.1 13 2.7 16 2.3` at half opacity), `stroke="#A85C33"`, `strokeOpacity={0.45}`, `strokeWidth={2.2}`, `strokeLinecap="round"`, `fill="none"`.
- **Exact 13 Placements:**
  - `1` in `Hero` (beside the editorial sub-thesis paragraph).
  - `4` in `WorkSection` (inset left of each of the 4 flagship project tiles/headers).
  - `3` in `MlLabSection` (inset left of Chess, Ames, and Titanic rows).
  - `5` in `ExperienceSection` (inset left of FindIT! UGM, GDGOC UGM, KPU KMTETI, DTETI Training, Pentas Tunggal).
  - **Total: exactly 13 rendered instances.**

#### 3. `components/svg/CircledEmphasis.tsx`
- **Purpose:** Hand-drawn irregular pen loop emphasizing only the two verified headline numbers.
- **Dimensions:** Wrapper `<span className="relative inline-block px-2 py-0.5">` with absolute overlay `<svg viewBox="0 0 180 68" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] -rotate-[3deg]" aria-hidden="true">`.
- **Geometry & Stroke:** 2 offset irregular closed-ish oval `<path>` loops (simulating an overlapping fountain-pen stroke):
  - Primary loop: `stroke="#A85C33"`, `strokeWidth={2.5}`, `strokeLinecap="round"`, `fill="none"`, `pathLength={1}`, animated via `stroke-dashoffset` (`1 -> 0` over `0.42s cubic-bezier(0.22, 1, 0.36, 1)` on scroll/mount; instant `0` under reduced motion).
  - Secondary offset overlap loop: `stroke="#A85C33"`, `strokeWidth={1.6}`, `strokeOpacity={0.55}`, slight coordinate shift (`+3px, +2px`).
- **Strict Placement Rule:** Applied **ONLY** to **`0.7491`** and **`38,148`** in the Hero proof strip (zero other occurrences on the page).

#### 4. `components/svg/CalloutArrow.tsx`
- **Purpose:** Connects Hero editorial prose directly to the two circled metric values.
- **Dimensions:** `viewBox="0 0 84 44"`, `width={84}`, `height={44}`, `aria-hidden="true"`, `pointer-events-none`.
- **Geometry & Stroke:** Single curved quadratic/cubic stem (`stroke="#A85C33"`, `strokeWidth={1.8}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `fill="none"`) ending in an `8px` open chevron arrowhead (`M ... l -6 -5 M ... l 5 -6`). Two orientation variants (`"down-left"` and `"down-right"`).
- **Placement Rule:** 2 instances in `Hero` (`hidden sm:block` on wider metric rows, or compact `28px` downward curve on mobile so there is zero overlap with metric text).

#### 5. `components/svg/DashedRainbowArc.tsx`
- **Purpose:** Direction D's signature layered dashed arc adapted to the warm studio palette (zero blue-violet).
- **Dimensions:** `viewBox="0 0 760 520"`, `aria-hidden="true"`, `pointer-events-none`.
- **Geometry & Stroke:** **14 concentric circular/elliptical `<path>` arcs** centered bottom-right (`cx=520, cy=500`, radii stepping from `r=460` down to `r=200` by `20px` intervals, sweeping `195deg` to `345deg`).
  - `strokeWidth={8}`, `strokeDasharray="18 12"`, `strokeLinecap="round"`, `fill="none"`.
  - Alternating staggered `strokeDashoffset` per ring so dashes interlock organically like bricks.
  - **Warm 14-row color ramp (outer -> inner):**
    - Rows 1–5 (Terracotta): `#964E28`, `#A85C33`, `#B6683D`, `#C27649`, `#CC8556`
    - Rows 6–9 (Warm Amber): `#C08A2E`, `#CA963C`, `#D3A34D`, `#B69148`
    - Rows 10–14 (Deep Teal): `#3E7A6E`, `#2B6F66`, `#1F685F`, `#17625B`, `#12504A`
- **Placement Rule:** Positioned `absolute -right-24 -top-12 lg:-right-28 lg:-top-16 z-0` inside the Hero section's `overflow-x-clip` container so it arcs behind the dashed hero card and bleeds cleanly off the right edge without expanding `scrollWidth`.

#### 6. `components/svg/RotatingStamp.tsx`
- **Purpose:** Editorial availability seal combining A's live status proof with B/D's craft badge.
- **Dimensions:** `width={126}`, `height={126}`, `viewBox="0 0 140 140"`, `aria-hidden="true"`, `pointer-events-none`.
- **Geometry & Text:**
  - Circular path inside `<defs>`: `<path id="yazid-stamp-ring" d="M 70,70 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />`.
  - `<text>` with `<textPath href="#yazid-stamp-ring" startOffset="0%">OPEN TO WORK · YOGYAKARTA UTC+7 · </textPath>` styled in `font-mono text-[11px] uppercase tracking-[0.16em] fill-[#191613]`.
  - Center glyph: small terracotta crosshair `+` + concentric hairline circle (`r=26`, `stroke="#191613"`, `strokeOpacity={0.22}`).
  - Outer `<g>` rotates `360deg` via CSS animation `spin-slow 24s linear infinite` (paused when `prefers-reduced-motion: reduce`).
- **Placement Rule:** Overlaps the bottom-left corner of the dashed Hero card (`-bottom-8 -left-6 hidden sm:block`, `z-20`, on `#FBF7F0` circular backing disc with 1px ink border so text remains crisp over waves).

#### 7. `components/svg/RegistrationMark.tsx`
- **Purpose:** Print/editorial precision `+` marks anchoring bento corners and section seams.
- **Dimensions:** `width={14}`, `height={14}`, `viewBox="0 0 14 14"`, `aria-hidden="true"`, `pointer-events-none`.
- **Geometry & Stroke:** Two 1px intersecting strokes (`M7 1 V13 M1 7 H13`), `stroke="currentColor"`, `strokeWidth={1}`, `opacity={0.30}` (`text-[#191613]` on paper bands, `text-[#EDE6D8]` on `#17140F` dark bands).
- **Placement Rule:** Absolute positioned at all 4 corners (or top-left / bottom-right pairs) of `WorkSection` 0px-radius bento tiles and the dark `ContactFooter` editorial frame.

#### 8. `components/svg/GrainOverlay.tsx`
- **Purpose:** Tactile paper warmth across the entire viewport, neutralizing flat digital brightness.
- **Dimensions:** Single fixed full-viewport element: `<svg className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.045] mix-blend-multiply" aria-hidden="true">`.
- **Filter:** `<filter id="global-paper-grain"><feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" /></filter><rect width="100%" height="100%" filter="url(#global-paper-grain)" />`.
- **Strict Rule:** Mounted **once** in `app/page.tsx`. Never repeated per section.

#### 9. `components/svg/PipelineDiagram.tsx`
- **Purpose:** Direction A's stripped technical proof centerpiece inside the `#17140F` instrument band.
- **Interactive Client Component:** Users can click or keyboard-focus any of the 4 nodes to inspect its verified role, stack tools, and failover behavior in the mono readout panel below the diagram.
- **Responsive Dual-ViewBox Architecture (Guarantees `>= 11px` Text Everywhere):**
  - **Desktop (`hidden md:block`):** `viewBox="0 0 1120 280"`, 4 horizontal schematic boxes (`width=220, height=120, rx=4`) connected by 3 animated dashed signal conduits + a bottom return feedback path (`9Router Fallback -> Hermes Agent` retry loop).
  - **Mobile (`block md:hidden`):** `viewBox="0 0 350 520"`, 4 vertically stacked schematic boxes (`width=310, height=92, rx=4`) with vertical flowing dashed connectors so rendered SVG typography stays `12px–14px` at `390x844` (zero unreadable scaled-down SVG text).
- **Pattern Background:** Uses `<pattern id="pipeline-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#EDE6D8" fillOpacity="0.12" /></pattern>` (strictly `<pattern>`, never one circle per dot).
- **Node & Edge Styling:**
  - Nodes: fill `#211D16`, stroke `#EDE6D8` at `22%` opacity (active node stroke `#A85C33` at `100%`, `strokeWidth={1.8}`). Step indices (`01`..`04`) in `#C08A2E` / `#A85C33`, status indicators in `#17625B` (deep teal).
  - Signal edges: base track (`#EDE6D8` at `16%`, `strokeWidth={1.5}`) overlaid with flowing dashed pulse (`stroke="#A85C33"` for primary flow, `#17625B` for fallback branch, `strokeWidth={2}`, `strokeDasharray="10 8"`, CSS `@keyframes signal-flow` animating `stroke-dashoffset: 36 -> 0` over `1.8s linear infinite`; static under `prefers-reduced-motion`).
- **Verified Nodes:**
  1. `01 INGRESS` - `Telegram / Webhooks`
  2. `02 ORCHESTRATION` - `n8n + Hermes Agent`
  3. `03 FAILOVER` - `9Router Fallback`
  4. `04 EXECUTION` - `Antigravity CLI / GitHub / Vercel`

---

### 3.2 Layer 2: Self-Hosted Iconify Web Assets (`fetch-web-asset`)

Downloaded locally to `public/icons/` (no external CDN calls at runtime) and rendered as monochrome `#191613` ink marks inside warm pastel pills in `ToolkitSection`.

```bash
mkdir -p /workspace/portfolio/public/icons
for icon in n8n python nextdotjs typescript pytorch docker postgresql tailwindcss git linux vercel; do
  fetch-web-asset --iconify "simple-icons:${icon}" --color currentColor --out "/workspace/portfolio/public/icons/${icon}.svg"
done
```
UI glyphs (arrows, copy/check, menu/close, external link, chevron) continue using the installed `lucide-react` (`^1.83.0`) package with uniform `strokeWidth={1.75}` and `#191613` / `#A85C33` / `#EDE6D8` tokens.

---

### 3.3 Layer 3: Focal Illustration & Existing Verified Plates (`generate-asset`)

1. **Hero Dashed-Card Focal Illustration (New):**
   - **Prompt brief:** Warm hand-drawn editorial spot-ink illustration of an AI/ML engineer's desk: a clean monitor displaying a minimal node-edge agent graph, a wooden chess board mid-game, a ceramic coffee cup, small potted monstera/succulent plants, notebook sketches. Flat spot inks on warm cream `#FBF7F0` paper texture using **strictly terracotta `#A85C33`, deep teal `#17625B`, warm amber `#C08A2E`, and warm charcoal ink `#191613`**. Editorial riso/woodblock linework aesthetic, zero photorealism, zero neon, zero purple/blue gradients.
   - **Generation commands (executed during build phase):**
     ```bash
     generate-asset \
       --prompt "Warm hand-drawn editorial illustration of a developer desk scene, top-three-quarter angle: a monitor showing a simple connected node-edge automation diagram, a small chess board with pieces, a ceramic coffee mug, two small potted plants, and an open notebook. Flat spot ink print style on warm cream #FBF7F0 paper, strictly limited palette of terracotta #A85C33, deep teal #17625B, warm amber #C08A2E, and dark charcoal ink #191613. Clean crisp linework, editorial magazine illustration, no photorealism, no neon, no gradients, no text." \
       --type png --width 1024 --height 896 \
       --out /workspace/portfolio/public/assets/hero-desk-lab.png
     ```
   - Optional vector trace attempt: run `--type svg --svg-preset illustration` to `public/assets/hero-desk-lab.svg` and inspect visually; ship `.svg` only if linework stays crisp, otherwise use `/assets/hero-desk-lab.png` inside the dashed hero card with subtle paper blend (`mix-blend-multiply` where clean).
2. **Existing Verified Work Plates (Reused, Warm-Framed):**
   - `/assets/agent-stack.png` -> Featured tile in `WorkSection` (`0px` radius, `1px` ink frame, corner `RegistrationMark` crosshairs, warm tone filter if needed).
   - `/assets/chess-board.png` -> Chess Move Predictor tile in `WorkSection` (`0px` radius, `1px` ink frame).
3. **Contact Band Atmospheric Plate (Optional):** Keep `ContactFooter` typographic + `RegistrationMark` + subtle `<pattern>` grid by default so it stays calm and fast; only add a generated atmospheric plate if visual critique asks for extra texture.

---

## 4. Verified Component Data Model (`lib/data.ts`)

Every fact below is traced directly to `DIRECTION_PICK.md`, `REDESIGN_BRIEF.md`, and the existing verified components. Zero invented metrics, clients, or projects; zero em dashes.

```ts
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

export type WorkCategory = "All" | "AI & Automation" | "ML Systems" | "Web Platforms";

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
  subItems?: { title: string; roleOrScope: string; detail: string; period?: string }[];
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
  iconSlug: string; // maps to /icons/<slug>.svg
}

export interface ToolkitGroup {
  id: "languages" | "ml" | "infra";
  label: string;
  pillTone: "terra" | "amber" | "teal";
  items: ToolkitItem[];
}
```

### Verified Data Entries Mapped to `lib/data.ts`
- **`IDENTITY`:**
  - `fullName`: `"Muhammad Arifudin Yazid Ata"`, `shortName`: `"Yazid Ata"`, `wordmark`: `"yazid.ata"`
  - `affiliation`: `"Information Engineering @ UGM"`, `location`: `"Yogyakarta, Indonesia"`, `timezone`: `"UTC+7"`
  - `email`: `"simonandreas769@gmail.com"`, `githubUrl`: `"https://github.com/foxsys1"`, `linkedinUrl`: `"https://linkedin.com/in/yazid-ata"`
  - `availability`: `"Available for freelance + paid internships"`
  - `marqueeItems`: `["AVAILABLE FOR FREELANCE + PAID INTERNSHIPS", "AI/ML + AUTOMATION ENGINEER", "UGM YOGYAKARTA UTC+7", "CHESS CATBOOST 0.7491 VS 0.6337 ELO", "SELF-HOSTED N8N + HERMES + 9ROUTER"]`
- **`HERO_METRICS` (3 items):**
  1. `0.7491` (`circled: true`) - `Chess Hold-out` - `CatBoost vs 0.6337 Elo rule`
  2. `38,148` (`circled: true`) - `Parsed Lichess Games` - `+ 3,799 chronological test`
  3. `3` (`circled: false`) - `Campus Platforms` - `FindIT!, KPU KMTETI, GDGOC`
- **`INDEX_SECTIONS` (6 items):** `00 Intro` (`#intro`), `01 Work` (`#work`), `02 ML Lab` (`#ml-lab`), `03 Experience` (`#experience`), `04 Toolkit` (`#toolkit`), `05 Contact` (`#contact`).
- **`WORK_PROJECTS` (4 items, 4 `MarginDash` marks):**
  1. **Autonomous AI Agent & Automation Stack** (`featured: true`, `AI & Automation`, `/assets/agent-stack.png`): Self-hosted multi-agent infrastructure linking Telegram and Webhooks through n8n + Hermes Agent and 9Router failover into Antigravity CLI, GitHub, and Vercel. Tags: `n8n`, `Python`, `TypeScript`, `9Router`, `Docker`, `Tailscale`.
  2. **Chess Move Predictor** (`ML Systems`, `/assets/chess-board.png`, `https://github.com/foxsys1/chess_analysis`): Streamed 20 GB Lichess April 2017 archive via `python-chess` at move 20 positions. `38,148` train / `3,799` chronological hold-out: CatBoost `0.7491` vs Ensemble `0.7486` vs Elo rule `0.6337` vs Majority `0.5135`.
  3. **FindIT! UGM & KPU KMTETI Platforms** (`Web Platforms`): Production student services interface (Frontend & Team Lead, FindIT! UGM, 2025 - Present) and faculty election tooling built from layout to deploy (Head of Frontend, KPU KMTETI, 2024 - 2025). Tags: `Next.js`, `TypeScript`, `Tailwind`.
  4. **KosCheck & GDGOC UGM API** (`Web Platforms`, `https://github.com/foxsys1`): Boarding-house checker for students (Flutter + backend API) and GDGOC UGM study-case backend API + e-commerce storefront.
- **`ML_EXPERIMENTS` (3 rows, 3 `MarginDash` marks):**
  1. **Chess Move Predictor** (`0.7491` CatBoost vs `0.6337` Elo rule; `38,148` train / `3,799` test; 20 GB Lichess stream; `foxsys1/chess_analysis`).
  2. **Ames Housing Regression** (`0.1135` CatBoost RMSLE vs `0.1182` Ridge RMSLE; Lasso/ElasticNet collapsed to `0.3993`; 8 regressors, 5-fold CV; `foxsys1/ames_housing_dataset`).
  3. **Titanic Survival Baseline** (`0.841` 5-fold CV CatBoost vs `0.773` gender + class rule; 891 rows; deck extraction dropped from `0.839` to `0.835`; `foxsys1/titanic_dataset`).
- **`EXPERIENCE_LIST` (5 rows, 5 `MarginDash` marks):**
  1. `01` | `2025 - Present` | **FindIT! UGM** | Frontend & Team Lead | Yogyakarta | Ship the student services interface, own frontend code review.
  2. `02` | `2025` | **GDGOC UGM** | Study Case & API Contributor | Community | Built KosCheck and e-commerce study case backend and frontend.
  3. `03` | `2024 - 2025` | **KPU KMTETI** | Head of Frontend | Faculty | Election tooling for the faculty, from layout to deploy.
  4. `04` | `2024` | **DTETI Training** | Frontend Instructor | Teaching | Taught a cohort frontend fundamentals and handed off the production repo.
  5. `05` | `2023` | **Pentas Tunggal** | Stage & Web | Project | Production site and visual identity for a campus performance.
- **`TOOLKIT_GROUPS` (3 groups using the exact 11 Iconify `simple-icons` marks from the brief):**
  - **Languages** (`terra` pastel pill `#F1E0D6`): `Python` (`python`), `TypeScript` (`typescript`), `Next.js` (`nextdotjs`), `Tailwind CSS` (`tailwindcss`)
  - **ML** (`amber` pastel pill `#F3E8D0`): `PyTorch` (`pytorch`), `CatBoost` (minimal geometric SVG glyph or mono badge alongside PyTorch), `python-chess` (mono badge) *(Note: keep Iconify marks strictly to verified downloads; every listed item renders cleanly at uniform height)*
  - **Infra** (`teal` pastel pill `#D8E8E5`): `n8n` (`n8n`), `Docker` (`docker`), `PostgreSQL` (`postgresql`), `Git` (`git`), `Linux` (`linux`), `Vercel` (`vercel`)

---

## 5. Responsive Behaviour (`390x844`) & Reduced-Motion Plan

### 5.1 Mobile Layout (`390x844`) Guarantees
- **Zero Horizontal Overflow (`scrollWidth === clientWidth`):**
  - Apply `overflow-x: clip;` on `html`, `body`, and `<main>` (avoid `overflow-x: hidden` on ancestors of `sticky` elements so `IndexRail` stays sticky!).
  - The Hero wrapper uses `overflow-x: clip` specifically to clip the right-bleeding `DashedRainbowArc` without breaking page stickiness.
- **Section-by-Section Mobile Adaptations:**
  1. **UtilityMarquee:** Remains `30px` tall, `11px` mono, clipped inside `w-full overflow-hidden`.
  2. **Header:** `yazid.ata` wordmark + compact status dot + 44x44px accessible menu button; drawer opens vertically below header with all 4 nav links.
  3. **Hero:** Single column (`grid-cols-1 gap-10`). Headline at `52px` (`clamp(52px, 7.2vw, 116px)`) with `0.9` line-height wraps cleanly inside `350px` inner width. Proof metrics render in a clean 2-col top + full-width third item (or vertical stack with generous breathing room) so `CircledEmphasis` around `0.7491` and `38,148` never clips. Dashed hero card (`26px` radius, `3px` dashed border) sits cleanly below copy as the single focal mobile visual; `DashedRainbowArc` scales down and stays tucked behind the card's upper-right edge; `RotatingStamp` is hidden on `< sm` (`hidden sm:block`) to avoid crowding small viewports.
  4. **IndexRail:** `sticky top-0 z-30` horizontal chip strip (`flex flex-nowrap overflow-x-auto gap-2 px-5 py-2.5`) with pill-shaped chips (`>= 11px` mono) and no scrollbar clutter.
  5. **WorkSection:** 1-column stack of 0px-radius tiles (`gap-6`), `MarginDash` renders compactly inline above/left of each card title, `RegistrationMark` crosshairs stay pinned to card corners.
  6. **PipelineBand:** Switches to the vertical mobile SVG (`viewBox="0 0 350 520"`) so all 4 pipeline node labels render at `>= 12px` real pixels instead of shrinking a wide 1120px SVG below readable size.
  7. **MlLabSection & ExperienceSection:** Stack dates/metrics cleanly into 2-line rows; `ExperienceSection` shows the one-line outcome directly on touch viewports (`opacity-100 max-h-24 lg:opacity-75 lg:group-hover:opacity-100`) so mobile visitors never miss content hidden behind hover.
  8. **ToolkitSection:** Wrapping flex grid (`flex flex-wrap gap-2.5`) per group; pills stay readable (`13px` label + `16px` icon).
  9. **ContactFooter & EdgeTab:** `EdgeTab` is `hidden lg:flex` so it never encroaches on `390px` content. Contact CTAs wrap cleanly (`w-full sm:w-auto`).

### 5.2 Reduced-Motion Handling (`prefers-reduced-motion: reduce`)
1. **CSS Layer (`app/globals.css`):**
   ```css
   @media (prefers-reduced-motion: reduce) {
     html {
       scroll-behavior: auto;
     }
     .animate-marquee,
     .animate-stamp-spin,
     .animate-signal-flow {
       animation: none !important;
     }
   }
   ```
   - Marquee renders static first track (no drifting text).
   - `RotatingStamp` freezes cleanly upright.
   - `PipelineDiagram` displays static crisp dashed signal lines.
2. **React / Framer Motion Layer:**
   - Global `<MotionConfig reducedMotion="user">` in `MotionProvider.tsx`.
   - `Reveal.tsx` and `CircledEmphasis.tsx` read `useReducedMotion()`: when enabled, elements mount immediately at `opacity: 1, y: 0` and SVG `strokeDashoffset` starts at `0` with zero delay.

---

## 6. Verification Plan & Acceptance Checklist

### 6.1 Automated Build & Static Hygiene Checks
Run in `/workspace/portfolio` after implementation:

```bash
# 1. Verify local studio fonts & Iconify SVGs are present on disk
ls -la public/fonts/cabinet-grotesk public/fonts/sentient public/fonts/jetbrains-mono public/icons public/assets

# 2. Zero em-dash check across source and docs (must return 0 matches)
grep -rn "—" app/ components/ lib/ DESIGN.md || echo "PASS: zero em dashes"

# 3. Zero external Google Fonts or banned Obsidian/pure-black remnants
grep -rn "next/font/google\|#09090B\|#09090b\|#000000\|Obsidian" app/ components/ lib/ || echo "PASS: zero Obsidian remnants"

# 4. TypeScript, ESLint, and production Next.js build
npx tsc --noEmit
npm run lint
npm run build
```

### 6.2 Browser & Visual Slop-Gate Verification (`1440x900` & `390x844`)
Start production build (`npm run start -- -p 3099`) and run automated DOM/computed-style assertions + screenshots at desktop (`1440x900`) and mobile (`390x844`), including `reducedMotion: "reduce"` emulation:

1. **Horizontal Overflow Gate (`390x844` and `1440x900`):**
   - Assert `document.documentElement.scrollWidth === document.documentElement.clientWidth`.
2. **Font Self-Hosting & Computed Typography Gate:**
   - Assert `document.fonts` contains loaded `Cabinet Grotesk`, `Sentient`, and `JetBrains Mono` with zero requests to `fonts.googleapis.com` or `api.fontshare.com`.
   - Assert every visible text node (including SVG `<text>` and mobile marquee) has computed `fontSize >= 11px`.
   - Assert Hero `h1` computed `fontSize` is ~`52px` at `390px` and ~`103px` at `1440px` (`H1 / body` ~`3.1x–5.7x`).
3. **Organic SVG Asset Inventory Gate:**
   - Assert `WaveDivider` present at 4 band seams (3 `<path>` layers each).
   - Assert `MarginDash` count === `13`.
   - Assert `CircledEmphasis` count === `2` (strictly wrapping `0.7491` and `38,148`).
   - Assert `CalloutArrow` count === `2`.
   - Assert `DashedRainbowArc` renders 14 concentric dashed `<path>` rings.
   - Assert `RotatingStamp` renders `<textPath>` with `OPEN TO WORK · YOGYAKARTA UTC+7 ·`.
   - Assert `GrainOverlay` renders exactly 1 `<feTurbulence>` filter on the document.
   - Assert all decorative SVGs carry `aria-hidden="true"`.
4. **Interactive Flow Checks:**
   - Click `WorkSection` category tabs (`AI & Automation`, `ML Systems`, `Web Platforms`, `All`) and verify filtering.
   - Click all 4 nodes in `PipelineDiagram` and verify mono detail readout updates.
   - Expand/collapse rows in `MlLabSection` (Chess, Ames, Titanic).
   - Click `Copy Email` in `ContactFooter` and verify `Copied` confirmation state.
   - Open and close mobile navigation drawer at `390x844`.
   - Toggle `prefers-reduced-motion: reduce` and verify animations stop cleanly.

### 6.3 Final Acceptance Checklist
- [ ] Reads warm and editorial at first glance (`#F4EFE6` bone field, `Cabinet Grotesk` + `Sentient` hierarchy), technical on second read (`JetBrains Mono` labels, `#17625B` proof badges, `#17140F` pipeline band).
- [ ] Never neon-terminal and never bright `#FFFFFF`.
- [ ] Direction D's organic asset density is immediately visible above the fold at `1440x900` (horizon waves, 14-row warm dashed arc, 26px dashed-border cream card with desk illustration, circled metrics, callout arrows, rotating stamp).
- [ ] Direction B's editorial spine carries the numbered index rail (`00`..`05`), 0px-radius bento tiles with corner crosshairs, ML case studies, and vertical experience list.
- [ ] Direction A's proof layer is cleanly confined to the utility marquee, mono labels, live status dot, and single dark `#17140F` pipeline instrument band above the footer.
- [ ] All slop pre-scan gates pass: `0` centered paragraphs, `0` gradient hero blobs, `0` generic 3-col icon cards, `0` "Introducing" pills, `0` em dashes, `>= 11px` text everywhere, `scrollWidth === clientWidth` at `390x844`, clean `npm run build` with self-hosted `public/fonts/`.
