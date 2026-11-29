# DESIGN.md: "Warm Systems Editorial" Design Contract

**Workspace:** `/workspace/portfolio`
**Stack:** Next.js 16.1.6 (App Router), React 19, Tailwind CSS v4, TypeScript 5, Framer Motion 14
**Direction:** Organic SVG and flat-ink illustration system layered on an editorial numbered spine, with a restrained technical proof layer (utility marquee, monospace labels, status dot, and a single dark charcoal-espresso pipeline band above the footer).
**Positioning Constraint:** Warm and editorial at first glance, technical on second read. Never neon-terminal, never pure white.

---

## 1. Color System & Contrast Budget

Target balance: ~72% warm neutral paper and ink, ~28% chromatic accent and focal artwork. One primary accent hue (`#A85C33`), one secondary proof hue for technical sections (`#17625B`), and one 11px eyebrow micro-accent (`#C08A2E`).

| Token | Hex | Surface / Role | Contrast Notes |
|---|---|---|---|
| `--color-paper` | `#F4EFE6` | Primary page canvas (warm bone, NEVER `#FFFFFF`) | Base light field |
| `--color-paper-raised` | `#FBF7F0` | Bento tiles, dashed hero card | Subtle lift over `#F4EFE6` |
| `--color-paper-recessed` | `#EAE3D6` | Utility marquee strip, wave back layer, recessed blocks | Subtle recess under `#F4EFE6` |
| `--color-ink` | `#191613` | Primary headings, hairline rules (`rgba(25,22,19,0.16)`), dashed border | 15.5:1 on `#F4EFE6` |
| `--color-body` | `#433C34` | Editorial body paragraphs | 9.5:1 on `#F4EFE6` |
| `--color-muted` | `#6E6459` | Captions, timestamps, inactive labels (darkened slightly from `#7A7065` for 11px AA margin) | >= 4.7:1 on `#EAE3D6` and `#F4EFE6` |
| `--color-terracotta` | `#A85C33` | Primary accent: links, CTA fill, circled emphasis, index numerals, margin dashes (45% op) | 4.65:1 with `#FBF7F0` ink |
| `--color-terracotta-dark` | `#8F4B26` | Hover state for primary terracotta CTA and inline links | 5.8:1 on `#F4EFE6` |
| `--color-teal` | `#17625B` | Technical proof hue: ML Lab badges, live status dot, pipeline secondary nodes | 6.5:1 on `#F4EFE6` |
| `--color-amber` | `#C08A2E` | Micro-accent: 11px eyebrows and concentric arc mid-ramp only | Decorative / dark-surface eyebrows |
| `--color-instrument` | `#17140F` | Dark instrument band (Pipeline) and Contact/Footer (NEVER `#000000`) | Base dark field |
| `--color-instrument-raised` | `#211D16` | Pipeline schematic nodes and dark contact panels | Lift over `#17140F` |
| `--color-cream` | `#EDE6D8` | Primary ink on `#17140F` dark surfaces | 14.8:1 on `#17140F` |
| `--color-cream-muted` | `#A69D8E` | Secondary ink on `#17140F` dark surfaces | 6.8:1 on `#17140F` |
| `--color-pill-terra` | `#F1E0D6` | Toolkit pastel pill fill (Languages) | `#191613` ink 13.4:1 |
| `--color-pill-amber` | `#F3E8D0` | Toolkit pastel pill fill (ML) | `#191613` ink 14.2:1 |
| `--color-pill-teal` | `#D8E8E5` | Toolkit pastel pill fill (Infra) | `#191613` ink 13.8:1 |

---

## 2. Self-Hosted Typography (`next/font/local` only)

All fonts are loaded exclusively via `next/font/local` from `public/fonts/`. Zero runtime requests to Google Fonts or Fontshare.

| Role | Family | CSS Variable | Local Files Mapped | Weights & Styles |
|---|---|---|---|---|
| Display & Body | Cabinet Grotesk | `--font-cabinet` | `public/fonts/cabinet-grotesk/cabinet-grotesk-{400,500,700}-normal.woff2` | 400, 500, 700 normal (no 600 or italic on disk) |
| Editorial Serif | Sentient | `--font-sentient` | `public/fonts/sentient/sentient-{400,500}-{normal,italic}.woff2` | 400 normal, 400 italic, 500 normal, 500 italic |
| Technical Mono | JetBrains Mono | `--font-jetbrains` | `public/fonts/jetbrains-mono/jetbrains-mono-400-normal-latin.woff2` | 400 normal (weight 400 only on disk) |

### Type Scale & Editorial Hierarchy

Target H1-to-body ratio: ~4x (scaling smoothly from ~3.1x at 390px to ~5.7x on wide desktop). Hierarchy comes from scale and sans/serif contrast rather than weight shouting.

| Role | Font & Weight | Size | Line Height | Tracking | Measure / Rules |
|---|---|---|---|---|---|
| Display H1 | Cabinet Grotesk 700 (500 spans) | `clamp(52px, 7.2vw, 116px)` | `0.9` | `-0.035em` | Left-aligned, max 3 lines |
| Section H2 | Cabinet Grotesk 700 | `clamp(34px, 4.2vw, 58px)` | `0.98` | `-0.03em` | Left-aligned, paired with Sentient numeral |
| Project / Org H3 | Sentient 500 or Cabinet Grotesk 700 | `clamp(22px, 2vw, 28px)` | `1.15` | `-0.02em` | Serif for editorial orgs/titles, sans for technical tiles |
| Pull Quote / Sub-line | Sentient 400 italic | `clamp(20px, 1.8vw, 26px)` | `1.42` | `-0.01em` | Max `48ch`, left-aligned |
| Body Copy | Cabinet Grotesk 400 | `17px` mobile / `18px` desktop | `1.62` | `0em` | Max `62ch`, strictly left-aligned |
| Mono Label / Metric | JetBrains Mono 400 | `11px` to `12px` (NEVER `< 11px`) | `1.4` | `+0.14em` uppercase | Tabular numerals (`tabular-nums`) for scores |

---

## 3. Spacing Rhythm, Radius & Motion Contract

- **Max container width:** `1280px` (`max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10`).
- **Band vertical padding:** `py-20 sm:py-28 lg:py-32` (`80px` to `128px`). Hero top padding `pt-10 sm:pt-14 lg:pt-16`.
- **Overflow strategy:** `overflow-x: clip` on `html`, `body`, `<main>`, and Hero so sticky positioning on `IndexRail` works reliably while right-bleeding arcs produce zero horizontal scroll at `390x844`.
- **Strict Radius Quantization:**
  - `0px`: Flagship Work bento tiles, ML Lab rows, Experience list rows, Index Rail, Edge Tab, hairline dividers.
  - `26px`: Signature dashed Hero card ONLY (`3px dashed #191613`, double shadow `0 8px 0 rgba(25,22,19,0.06), 0 22px 40px -18px rgba(25,22,19,0.18)`).
  - `9999px`: Hero CTAs (2 max), availability status pill, Toolkit pastel pills, mobile Index Rail chips.
  - `4px`: Internal schematic nodes inside the `#17140F` Pipeline SVG only.
- **Single Motion Curve:** `0.42s cubic-bezier(0.22, 1, 0.36, 1)` for scroll reveals (opacity + `12px` lift), hover reveals, accordions, and SVG `stroke-dashoffset` draw-ins.
- **Reduced Motion:** Global `<MotionConfig reducedMotion="user">` plus `@media (prefers-reduced-motion: reduce)` CSS overrides freezing the utility marquee, rotating stamp, and signal flow lines.

---

## 4. Hand-Authored SVG & Asset Rules

All decorative SVGs carry `aria-hidden="true"` and `pointer-events-none`. Dots and grids use SVG `<pattern>`, never one `<circle>` per dot.

1. **`WaveDivider` (4 placements):** 3-layer irregular cubic Bezier wave horizon (`viewBox="0 0 1440 260"`, `preserveAspectRatio="none"`, 5 asymmetric humps). Placed at Hero bottom, Pipeline top, Pipeline bottom, and Contact top.
2. **`MarginDash` (13 placements):** `36x12` hand-drawn terracotta margin stroke at 45% opacity (1 in Hero, 4 in Work, 3 in ML Lab, 5 in Experience).
3. **`CircledEmphasis` (2 placements ONLY):** Irregular 2-path offset oval rotated `-3deg` around `0.7491` and `38,148` in the Hero proof strip. Zero other instances.
4. **`CalloutArrow` (2 placements):** Single-stroke curved connector arrows with 8px chevron heads in the Hero proof strip.
5. **`DashedRainbowArc` (1 placement):** 14 concentric dashed arcs (stroke 8, dash 18/12, round caps) in a warm terracotta -> amber -> deep teal ramp, clipped behind the Hero card and bleeding off the right edge.
6. **`RotatingStamp` (1 placement):** Circular `<textPath>` stamp (`OPEN TO WORK · YOGYAKARTA UTC+7 ·`) rotating `24s` linear infinite, anchored to the bottom-left of the Hero card on `sm+`.
7. **`RegistrationMark`:** Precision 14x14 `+` hairlines at 30% ink anchoring Work bento corners and the Contact frame.
8. **`GrainOverlay` (1 global instance):** Single fixed `<feTurbulence>` noise layer at `4.5%` opacity mounted once in `app/page.tsx`.
9. **`PipelineDiagram` (1 interactive instance):** Dual-viewBox responsive schematic (`1120x280` desktop, `350x520` mobile) inside the `#17140F` band with flowing dashed conduits and clickable node details.
10. **Focal & Tech Assets:**
    - `public/assets/hero-desk-plate.png` (1600x1125 landscape flat-ink desk illustration) sits full-bleed at the top of the dashed Hero card with a caption strip below it inside the card.
    - `public/assets/agent-stack.png` and `public/assets/chess-board.png` live in the Work bento tiles.
    - `public/assets/emblem.svg` appears in the Contact footer colophon.
    - `public/icons/*.svg` are read at build time and inlined monochrome (`#191613`) inside Toolkit pastel pills.

---

## 5. Banned Slop Rules (Hard Gate)

1. Zero centered paragraphs (`text-center` restricted to single-line buttons/pills only).
2. Zero pure white (`#FFFFFF`) or pure black (`#000000`) section backgrounds.
3. Zero purple-to-blue gradients, neon mint on black, gradient hero blobs, or heavy glassmorphism.
4. Zero generic 3-column icon cards and zero "Introducing..." eyebrow pills.
5. Zero em dashes anywhere in UI copy, alt text, metadata, docs, or commits.
6. Zero invented projects, metrics, employers, testimonials, or client logos.
7. Every section contains a focal visual or a hand-drawn SVG mark.
8. Every rendered text element is `>= 11px` everywhere, including mobile `390x844` and SVGs.
9. `document.documentElement.scrollWidth === document.documentElement.clientWidth` at `390x844` and `1440x900`.
