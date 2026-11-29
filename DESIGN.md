# DESIGN.md: "Workshop of Hephaestus" Design Contract

**Workspace:** `/workspace/portfolio`
**Stack:** Next.js 16.1.6 (App Router), React 19, Tailwind CSS v4, TypeScript 5, Framer Motion 14
**Direction:** Greek mythology x TED-Ed cut-paper editorial. Warm papyrus ground, flat spot-ink gouache blocks, hand-cut silhouettes, Doric architecture as framing, meander friezes as seams. Museum print, not SaaS dashboard.
**Positioning Constraint:** Every headline, caption and alt text leads with AI/ML and autonomous systems engineering. Frontend work appears only as origin story.

---

## 1. Color System & Contrast Budget

Balance: ~70% parchment, marble and obsidian ground; ~30% flat spot inks (terracotta vermilion, Aegean verdigris, molten bronze). No `#FFFFFF`, no `#000000`, no gradients, no glow.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--color-parchment` | `#F6EFE4` | Page canvas | base |
| `--color-marble` | `#FBF7F0` | Raised stele cards, ink on terracotta fills | 1.07:1 over parchment |
| `--color-sand` | `#EAE0D0` | Utility strip, recessed bands | 1.14:1 over parchment |
| `--color-amphora` | `#191412` | Headings, hairlines, obsidian band ground | 15.99:1 on parchment |
| `--color-charcoal` | `#3B322C` | Body prose | 10.95:1 on parchment |
| `--color-stone` | `#625850` | Metadata, captions, 11px labels | 6.07:1 on parchment |
| `--color-terracotta` | `#BD383F` | Links, CTA fill, brush underlines, active chapter | 4.84:1 on parchment, 5.17:1 with marble ink |
| `--color-terracotta-deep` | `#99262D` | Hover, marquee text on sand | 6.89:1 on parchment, 6.02:1 on sand |
| `--color-vermilion` | `#A6210E` | Deep red-figure accent, critical badges | 6.46:1 on parchment |
| `--color-aegean` | `#2B5B51` | Readable teal text, live badge, ML proof labels | 6.76:1 on parchment |
| `--color-aegean-mid` | `#3D6C61` | Laurel fills, chart bars, large teal UI | 5.23:1 on parchment |
| `--color-bronze-ink` | `#8A5908` | Readable bronze eyebrows on light ground | 5.23:1 on parchment |
| `--color-bronze-gold` | `#D58E1A` | Meander rules, thread lines, decorative fills only | 6.71:1 on obsidian only |
| `--color-obsidian` | `#191412` | Dark bands (Pipeline, Contact) | base dark |
| `--color-obsidian-raised` | `#241D1A` | Pipeline nodes, dark panels | 1.10:1 over obsidian |
| `--color-parchment-ink` | `#F6EFE4` | Headings and copy on obsidian | 15.99:1 |
| `--color-parchment-muted` | `#BEB3A3` | Secondary text on obsidian | 8.84:1 |
| `--color-aegean-light` | `#63BDBB` | Failover loop, technical callouts on obsidian | 8.28:1 |
| `--color-coral-clay` | `#EC8870` | Warm highlight labels on obsidian | 7.24:1 |
| `--color-rose-blush` | `#FFB5B6` | Sparing micro accents on obsidian only | 10.90:1 |
| `--color-pill-terra` | `#F4DFD8` | Toolkit pill fill (AI & ML) | 14.25:1 with amphora ink |
| `--color-pill-bronze` | `#F5E7CC` | Toolkit pill fill (Systems) | 14.94:1 with amphora ink |
| `--color-pill-teal` | `#D8E8E4` | Toolkit pill fill (Languages & Web) | 14.42:1 with amphora ink |

Hairlines: `1px solid rgba(25,20,18,0.16)` on light ground, `1px solid rgba(246,239,228,0.16)` on obsidian. Active tab underline `2px solid #191412`. Hover border `1px solid rgba(189,56,63,0.55)`.

---

## 2. Typography (self-hosted via `next/font/local` only)

| Role | Family | Files on disk | Variable | Fallback |
|---|---|---|---|---|
| Display serif | Zodiak | `zodiak-400-normal.woff2`, `zodiak-700-normal.woff2` (no 500 exists, do not reference it) | `--font-zodiak` | Georgia, Times New Roman, serif |
| Body grotesque | Satoshi | `satoshi-400-normal.woff2`, `satoshi-500-normal.woff2`, `satoshi-700-normal.woff2` | `--font-satoshi` | ui-sans-serif, system-ui, sans-serif |
| Technical mono | JetBrains Mono | `jetbrains-mono-400-normal-latin.woff2` | `--font-jetbrains` | ui-monospace, Menlo, monospace |

| Role | Font / weight | Size 390 to 1440 | Line height | Tracking |
|---|---|---|---|---|
| Display H1 | Zodiak 700 | `clamp(38px, 5vw, 72px)` | 0.98 | -0.03em |
| Section H2 | Zodiak 700 | `clamp(29px, 3.3vw, 46px)` | 1.04 | -0.025em |
| Card H3 | Zodiak 700 | `clamp(21px, 1.9vw, 27px)` | 1.16 | -0.015em |
| Lead | Satoshi 400 | `clamp(16px, 1.35vw, 19px)` | 1.5 | -0.005em |
| Body | Satoshi 400 | 16px / 17px | 1.62 | 0 |
| UI label | Satoshi 500 | 14px | 1.2 | 0 |
| Mono eyebrow / metric | JetBrains Mono 400 | 11px to 13px, never below 11px | 1.4 | +0.11em uppercase, `tabular-nums` |

---

## 3. Radii, Grain, Motion

- Radii: `0px` on every stele, metope, ledger row, index rail, plate frame and frieze seam. `4px` on SVG pipeline node rects. `9999px` on CTA pills, availability pill, mobile chapter chips, toolkit pills, coin stamp.
- Papyrus grain: one fixed full-viewport `feTurbulence` overlay, `opacity: 0.04`, `mix-blend-mode: multiply`, `pointer-events: none`.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Reveals `0.42s`, ink draws `0.65s`, marquee `36s linear`, coin spin `28s linear`.
- `prefers-reduced-motion: reduce` disables all keyframes, sets `stroke-dashoffset: 0`, disables smooth scroll.

---

## 4. Section Order (10 bands)

1. `UtilityMarquee` on sand `#EAE0D0`, 32px tall, 11px mono ticker in `#99262D`.
2. `Header` on parchment, 64px, wordmark `yazid.ata`, four nav links, Yogyakarta status dot.
3. `Hero` `#intro`: 12-col split, 5 cols copy / 7 cols plate, Doric pediment frame, laurel-framed metrics, coin stamp in outer gutter.
   - Seam: meander frieze `parchment-band`.
4. `IndexRail`: sticky Roman numeral chapters I to VI.
5. `WorkSection` `#work`, chapter I: 4 project tiles, featured Talos stack spans full width.
   - Seam: meander frieze `parchment-to-obsidian`.
6. `PipelineBand` `#pipeline`, chapter II: obsidian band, animated Fates thread pipeline, node inspector.
   - Seam: meander frieze `obsidian-to-parchment`.
7. `MlLabSection` `#ml-lab`, chapter III: oracle plate header plus three verified benchmark ledgers (Chess, Ames, Titanic).
8. `ExperienceSection` `#experience`, chapter IV: education tablet plus 5-entry chronicle.
9. `ToolkitSection` `#toolkit`, chapter V: three pill groups with local monochrome icons.
   - Seam: meander frieze `parchment-to-obsidian`.
10. `ContactFooter` `#contact`, chapter VI: obsidian band, email CTA, copy email, GitHub, LinkedIn, colophon.

---

## 5. Geometry and zero-defect rules

- Container: `mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10`. At 1440 the inner content is 1160px, leaving 140px from the viewport edge. At 390 the inner content is 350px.
- `overflow-x: clip` on `html`, `body`, `main` and every `section`. Never `hidden`, which breaks `position: sticky`.
- `min-w-0` on every grid and flex child.
- No `overflow-hidden`, `truncate` or `line-clamp` on text elements.
- No text ever sits on top of an image. Every caption is a sibling below the plate, never an overlay.
- Decorative SVGs are `aria-hidden`, `pointer-events-none`, and live inside their own grid cell or gutter, never over a text rect.
- Every SVG `<text>` and `<textPath>` must satisfy `fontSize * renderedWidth / viewBoxWidth >= 11.5`.
- Repeated motifs use `<pattern>`, never hundreds of individual nodes.
- Desktop hero: CTA `top` under 760px, plate bottom under 880px at 1440x900.
- Mobile: H1 max 40px, CTA pills wrap, chapter chips scroll inside their own strip, page `scrollWidth === clientWidth`.
- `EdgeTab` only renders at `min-width: 1400px` inside the 140px outer margin.

---

## 6. Anti-slop banned list

1. Zero em dashes anywhere: copy, metadata, alt text, SVG, comments, commits.
2. Never describe the owner as a frontend developer.
3. No `#FFFFFF` or `#000000` grounds.
4. No purple-blue gradients, glow blobs, glassmorphism, three equal icon-card rows, "Introducing" pills.
5. No TED-Ed screenshots on the live site. All plates are generated originals with zero baked-in text.
6. No fabricated employers, metrics, testimonials or projects.
7. No text under 11px rendered, in HTML or SVG.
8. No horizontal page scroll at 390 or 1440.
