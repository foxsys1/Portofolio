# DESIGN.md — foxsys1/Portofolio v2

## Identity
- **Product:** Personal engineering portfolio — Muhammad Arifudin Yazid Ata (`foxsys1`)
- **Role:** Information Engineering @ UGM, Yogyakarta — AI Systems & Backend Engineer
- **Audience:** Recruiters, technical collaborators, freelance clients, internship hosts
- **Page kind:** Editorial systems portfolio (content-driven, not a SaaS template)
- **Visual language:** Ancient Greece material triad in TED-Ed 2.5D cut-paper theater style
- **Dial:** ENERGY 2 / RHYTHM 2 / MOTION 1 (warm editorial narrative, varied but disciplined sections, restrained purposeful motion only)

## Design Read
Reading this as: an editorial systems portfolio for technical buyers and recruiters, in a warm Ancient Greece TED-Ed cut-paper visual language, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Color System — 60-30-10 Material Ratio

### Daylight Realm (default `:root`)
| Material Role | Token | Hex | Usage |
|---|---|---|---|
| 60% Papyrus Canvas | `--surface-canvas` | `#F1E6D2` | Page base, never `#FFFFFF` |
| Palace Limestone Plaque | `--surface-plaque` | `#FAF4E8` | Elevated cards & editorial panels |
| Aged Vellum Well | `--surface-vellum` | `#E6D8BE` | Recessed containers, secondary panels |
| Kraft Mat / Bark Well | `--surface-kraft` | `#D7C3A3` | Diorama frames, hover wells, progress tracks |
| 30% Espresso Tree Bark | `--ink-primary` | `#241A13` | Headlines & primary text (13.4:1 on papyrus) |
| Roasted Cedar Bark | `--ink-secondary` | `#544132` | Warm prose & subcopy (7.4:1 on papyrus) |
| Weathered Stone | `--ink-subtle` | `#7A6653` | Quiet captions, dates, numerals (4.7:1 on plaque) |
| Bark Hairline Rule | `--border-bark` | `rgba(58, 40, 26, 0.16)` | Architectural 1px dividers |
| Bark Structural Frame | `--border-bark-strong` | `rgba(58, 40, 26, 0.30)` | Active stage ring, kraft mat bevel, focus accents |
| 10% Attic Terracotta | `--accent-terracotta` | `#A43828` | Primary CTAs, active forge accents (on-terracotta `#FAF4E8` 5.9:1) |
| Terracotta Wash | `--accent-terracotta-soft` | `#EED4CA` | Soft clay highlight wash |
| Burnished Ochre Bronze | `--accent-bronze` | `#9E6818` | Chapter numerals, sparks, warm highlights (on-bronze `#FAF4E8`) |
| Ochre Papyrus Wash | `--accent-bronze-soft` | `#EFE0BE` | Warm parchment-gold wash |
| Laurel Olive / Patina | `--accent-laurel` | `#355446` | Verified ML proofs, live availability (on-laurel `#FAF4E8` 7.6:1) |
| Laurel Limestone Wash | `--accent-laurel-soft` | `#D5E0D6` | Muted sage-stone tag wash |

### Night Realm (`.dark`)
| Material Role | Token | Hex |
|---|---|---|
| Smoked Cedar Bark Base | `--surface-canvas` | `#1C1510` |
| Carved Walnut Plaque | `--surface-plaque` | `#271E17` |
| Dark Olive-Stone Well | `--surface-vellum` | `#32261D` |
| Hearth Kraft Mat | `--surface-kraft` | `#3F3024` |
| Warm Papyrus Ink | `--ink-primary` | `#F1E6D2` |
| Aged Parchment Subcopy | `--ink-secondary` | `#C7B79F` |
| Muted Bark Stone | `--ink-subtle` | `#998772` |
| Warm Timber Rule | `--border-bark` | `rgba(241, 230, 210, 0.13)` |
| Lit Bronze Rule | `--border-bark-strong` | `rgba(214, 154, 72, 0.34)` |
| Kiln Terracotta | `--accent-terracotta` | `#CC5A43` |
| Kiln Clay Wash | `--accent-terracotta-soft` | `#4A221A` |
| Molten Ochre Bronze | `--accent-bronze` | `#D69A48` |
| Bronze Shadow Wash | `--accent-bronze-soft` | `#443117` |
| Patina Olive-Laurel | `--accent-laurel` | `#7BA38D` |
| Patina Wash | `--accent-laurel-soft` | `#24382D` |

## Typography
- **Display & Chapter Titles:** `Zodiak` (local `.woff2`, `public/fonts/zodiak/`) — editorial display with tight tracking
- **Body, Narration, Nav, UI, Chips, Tabular Metrics:** `Satoshi` (local `.woff2`, `public/fonts/satoshi/`, `tabular-nums` on metrics)
- **Code Only (<= 2%):** `JetBrains Mono` (`public/fonts/jetbrains-mono/`) strictly inside `<code>`/`<pre>`
- **Scale ratio:** clear 1.25x–1.5x step between H1 → Section Title → Card Title → Body → Micro-caption
- **Hard bans:** zero monospace outside `<code>`/`<pre>`, zero `<Sparkles />`, zero nested rounded cards-in-cards, zero lopsided tech-stack pill clouds

## Layout & Grid Law
- **Strict equal-height grid:** every side-by-side card/column pair declares `items-stretch` + `data-equal-row="<id>"`; every child uses `h-full flex flex-col`; sibling top/bottom edges align within `<= 6px`
- **One focal point per screen:** exactly one element is clearly the most important; the rest defer
- **Whitespace as structure:** generous outer margins, 24–32px module gaps, breathing room around every formula/diagram (30–40% negative space)
- **12-column asymmetric editorial grid:** mix hero anchor, 2-column split, asymmetric callout strip, numbered margin index
- **Section composition varies:** text-heavy and visual sections alternate; no uniform centered-title + card grid repetition

## Component Radii
- Tags: `6px`, Wells/Buttons: `10px`, Plaques: `16px`, Diorama kraft mats: `18px`

## Iconography
- No emoji as icons. No sparkle/star/magic/lightning/diamond/robot/orb generic AI icons.
- Local `.svg` icons from `public/icons/` (monochrome, inline `currentColor`) + inline `<svg>` for custom marks
- Icon set is a visual choice, not a default import; relevance to content required

## Motion
- Motion serves a clear UX purpose, never endless loops/pulses/floats
- Respects `prefers-reduced-motion: reduce`
- Anything moving > 5s has a pause control
- 2.5D cut-paper joint pivots, arcs, sparks, pointer parallax in Framer Motion (dioramas only)

## Content Rules
- Zero em dashes (`—`) anywhere in UI copy, metadata, alt text, SVGs, READMEs, commit messages
- Zero fabricated stats, testimonials, or claims — every number grounded in `lib/data.ts`
- CTAs specific to product context (no "Get Started"/"Learn More"/"Try Now")
- Every nav item has a real destination; no dead links
- Every interactive element has real behavior or visible "Coming soon" label
- Empty/loading/error states present where data is shown

## Accessibility (Hard Gate)
- WCAG AA: 4.5:1 normal text, 3:1 large text contrast
- Keyboard navigable (Tab/Enter/Escape), visible focus indicator (never `outline: none` without replacement)
- Every control: `cursor: pointer`, native element, accessible name, hover/active/disabled states (not color alone)
- `alt` on every image (empty `alt=""` when decorative); visible `<label>` on every field
- `<html lang>`, unique `<title>`, landmarks (`header`, `nav`, `main`, `footer`), one `h1`, no skipped heading levels
- No `user-scalable=no` or `maximum-scale=1`

## Assets (to be rebuilt)
- 6 TED-Ed 2.5D cut-paper dioramas: Hephaestus Forge (`/`), Talos Automaton (`/work`), Athena Board (`/work`), Agora Forum (`/work`), Merchant Workshop (`/work`), Oracle Scale (`/lab`)
- Layer 0 gouache backdrops + Layer 1-2 cut-paper sprites, alpha-sliced via `scripts/cutout_sprite.py`, Framer Motion rigs
- Craftsman portrait (TED-Ed cut-paper cutout) on `/journey` + `/contact` medallion
- Pixel project emblems (retained where crisp, upgraded where crude)
- Compiled D2 system diagrams (dark/light dual-node Alfred architecture + ML pipeline)

## Anti-AI-Slop Standing Rules
- Zero em dashes
- Zero neon mint / coral / harsh black-on-white
- Zero generic blue-purple gradients, glassmorphism defaults, pill-everything, glow-everywhere
- Palette capped at 2–3 core colors + 1 accent (the material triad above)
- Every visual decision has a one-line written reason
