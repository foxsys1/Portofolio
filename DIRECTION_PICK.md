# REDESIGN BRIEF — "Warm Systems Editorial" (D assets x A/B spine)

Approved blend, 2026-11-29. Reference dossier: `/workspace/.design-refs/portfolio-rebuild/dossier.md` and `PITCH.md`.
Sources: A = rubenmarcus.dev, B = breedlove.xyz, D = joshwcomeau.com.

## 0. The instruction in one line
Take **D's organic SVG and illustration asset system**, lay it on a **B-style editorial spine** (numbered index, big calm display type, generous bands, serif pull quotes), and borrow **only A's structural tech layer** (mono micro-labels, utility marquee, status pill, animated pipeline diagram) with the terminal costume stripped off. Constraint: **not too techy, not too bland, not too bright.**

## 1. Palette (single accent system, warm mid-tone field)
- Paper base: `#F4EFE6` (warm bone, NOT `#FFFFFF`; this is what stops it feeling bright)
- Raised paper: `#FBF7F0`, recessed paper: `#EAE3D6`
- Ink: `#191613` (warm near-black) | body `#433C34` | muted `#7A7065`
- Accent (primary, one hue): **terracotta `#A85C33`** — links, circled emphasis, index numerals, CTA fill
- Secondary proof hue (technical sections only): **deep teal `#17625B`**
- Instrument band background (the A layer, warm not black): `#17140F` with cream `#EDE6D8` ink
- Micro-accent (11px eyebrows only): amber `#C08A2E`
- Hard bans: no purple-to-blue gradients, no neon mint on pure black, no glow blobs, no pure white page field.

## 2. Typography (local studio fonts, `next/font/local`)
- Display: **Cabinet Grotesk** 500/700, `clamp(52px, 7.2vw, 116px)`, line-height 0.9, tracking `-0.035em`
- Editorial serif accent (pull quotes, project names, section numerals): **Sentient** 400 italic + 500
- Mono (labels, metrics, marquee, code): **JetBrains Mono** 400/500 at 11-12px, tracking 0.14em uppercase
- Body: Cabinet Grotesk 400 at 17-18px / 1.62, measure 62ch
- H1-to-body ratio target ~4x (between B's 6.8x magazine and A's 2.3x technical). Hierarchy from scale + serif contrast, not weight shouting.
- Zero centered paragraphs. Left-aligned editorial grid throughout.

## 3. Layout spine (B) with A's top furniture
1. **Utility marquee** (A): 30px full-bleed strip, mono 10px uppercase, terracotta on `#EAE3D6`, `+` and `·` separators, live `available for freelance + paid internships` ticker.
2. **Borderless header**: wordmark `yazid.ata` (Cabinet 600) + nav (Work / ML Lab / Experience / Contact) + status dot. No pill buttons in nav.
3. **Hero, asymmetric**: copy in left 42% (max 620px), display headline, serif italic sub-line, two pills + status, proof strip of 3 real metrics with D's hand-drawn circled emphasis on numbers. Right: a **cream hero card with 3px ink dashed border, 26px radius** (D's signature) holding a generated illustration; layered dashed rainbow arc bleeding off the right edge behind it.
4. **Numbered index rail** (B): `00 Intro / 01 Work / 02 ML Lab / 03 Experience / 04 Toolkit / 05 Contact`, sticky on desktop, horizontal scroll chips on mobile.
5. **Flagship work**: 2-col bento of real projects, 0px radius tiles on `#FBF7F0` with 1px ink hairline and corner registration marks; featured tile carries `agent-stack.png`.
6. **Instrument band** (A, stripped): full-bleed `#17140F` section for the AI automation pipeline: animated node-edge SVG (Telegram/Webhooks -> n8n + Hermes Agent -> 9Router fallback -> Antigravity CLI/GitHub/Vercel) with flowing dashed signal paths, mono captions. The ONLY dark band above the footer keeps it warm: cream ink, terracotta/teal nodes, no neon.
7. **ML Lab**: rows with real results (Chess 0.7491 vs 0.6337, Ames 0.1135 vs 0.1182, Titanic 0.841 vs 0.773), each row marked with D's margin dash.
8. **Experience**: B-style vertical numbered list, serif company names, mono date column, hover reveals one-line outcome.
9. **Toolkit**: pastel pill grid (D) using Iconify marks, grouped by Languages / ML / Infra.
10. **Contact + footer**: dark instrument footer, copy-email interaction with copied state, vertical edge tab `OPEN TO WORK`.

## 4. Organic SVG asset system (D, mandatory: this is why the user picked D)
- **3-layer wave dividers** at every light/dark band seam: back `#EAE3D6`, mid `#F4EFE6`, front = next band fill, `viewBox 0 0 1440 260`, `preserveAspectRatio="none"`, ~5 irregular bezier humps, amplitude 70-170px, no perfect sine.
- **13 margin dashes**: 36x12 stroke `#A85C33` at 45% opacity, inset left of list rows (work, ML, experience).
- **Hand-drawn circled emphasis** (irregular 2-path offset oval, 2.5px stroke, rotated -3deg) around `0.7491` and `38,148` only.
- **Curved callout arrows** from prose to two metric values, single stroke, 8px head.
- **Dashed rainbow arc**: 14 concentric dashed arcs (stroke 8, dash 18/12, round caps), terracotta -> amber -> teal ramp (warm, no blue-violet), clipped to hero, bleeding off right.
- **Dashed-border hero card** with soft double shadow, 3px ink dashes, 26px radius.
- **Circular `<textPath>` stamp**: `OPEN TO WORK · YOGYAKARTA UTC+7 ·` rotating 24s.
- **Registration crosshairs** `+` at bento tile corners and section seams (ink 30%).
- **Grain**: single `<feTurbulence>` overlay at 4-6% opacity over the page, never per-section.
- All decor: `aria-hidden`, `pointer-events:none`, text sized for rendered width (>= 11px).
- Dots/halftones only in `<pattern>` tiles, never one circle per dot.

## 5. Three asset layers
1. Inline hand-built SVG: wave seams, dashes, circled marks, arrows, arc, stamp, crosshairs, grain, pipeline diagram.
2. `fetch-web-asset` Iconify: `simple-icons` marks for n8n, python, nextdotjs, typescript, pytorch, docker, postgresql, tailwindcss, git, linux, vercel; `ph`/`lucide` UI glyphs. Monochrome ink inside pastel pills.
3. `generate-asset` focal art: one warm hand-drawn illustration for the dashed hero card: a desk scene with a monitor showing an agent node graph, a chess board, a coffee cup, plants, warm paper texture, flat spot inks, terracotta/teal/amber only, no photorealism. `vtracer` to SVG if it holds up, keep PNG fallback. Optionally one atmospheric plate for the contact band.

## 6. Content (verified only, never invent)
Name: Muhammad Arifudin Yazid Ata (`Yazid Ata`). Information Engineering @ UGM, Yogyakarta (UTC+7).
Positioning: AI/ML + automation engineer; frontend is the origin story, never the headline.
Metrics: Chess hold-out `0.7491` (CatBoost) vs `0.6337` Elo rule, `38,148` train / `3,799` test games from a 20 GB Lichess stream. Ames `0.1135` RMSLE vs Ridge `0.1182`, Lasso/ElasticNet `0.3993`. Titanic `0.841` vs `0.773`.
Platforms: FindIT! UGM (Frontend & Team Lead), KPU KMTETI (Head of Frontend), GDGOC UGM (KosCheck + e-commerce API), DTETI Training instructor, Pentas Tunggal.
Links: github.com/foxsys1, linkedin.com/in/yazid-ata, simonandreas769@gmail.com.
No em dashes anywhere in copy, alt text or commits.

## 7. Motion
One duration, one easing: `0.42s cubic-bezier(0.22, 1, 0.36, 1)`. Scroll reveals (opacity + 12px lift), dash-draw on the pipeline SVG and circled marks via `stroke-dashoffset`, marquee loop, stamp rotation. Respect `prefers-reduced-motion`.

## 8. Slop pre-scan gate (must pass before ship)
- 0 centered text blocks except single-line CTAs
- 0 gradient hero blobs, 0 generic 3-col icon cards, 0 "Introducing" pills
- Every section has a focal visual or a drawn mark
- Display type renders >= 11px everywhere, mobile included
- `document.documentElement.scrollWidth === clientWidth` at 390x844
- `npm run build` clean; fonts self-hosted from `public/fonts/`

## 9. Acceptance
- Reads warm and editorial at first glance, technical on second read, never neon-terminal and never bright white.
- D's asset density is obvious above the fold (waves, arc, dashed card, circled metric).
- B's narrative spine carries the ML case studies.
- A's proof layer lives in mono labels, marquee, status pill and one dark instrument band.
