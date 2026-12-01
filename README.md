# Portofolio

Personal site of Muhammad Arifudin Yazid Ata — frontend engineer in Yogyakarta.

Typographic, single-accent, no-imagery layout: a serif display face for voice, a
sans for prose, and a mono for labels and metadata. Light paper background, one
rust accent, hairline rules instead of cards, and zero gradients, shadows or
blur.

## Stack

- Next.js 16 (App Router, Turbopack), React 19
- TypeScript, strict
- Tailwind CSS 4 — design tokens live in `@theme` inside `app/globals.css`
- `next/font/google`: Newsreader (display), Geist (body), Geist Mono (labels)
- No component library, no client-side JS except the mobile nav toggle

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `#f7f5ef` | page background |
| `--color-paper-2` | `#efebe0` | reserved for tinted surfaces |
| `--color-ink` | `#17160f` | headings, body |
| `--color-ink-2` | `#45433b` | secondary prose |
| `--color-ink-3` | `#57544a` | labels, metadata (6.9:1 on paper) |
| `--color-rule` | `#ddd8c9` | hairlines |
| `--color-accent` | `#a63615` | links, emphasis, section index |

Two custom utilities: `label` (11px mono, uppercase, 0.14em tracking) and
`measure` (34rem). Everything else is Tailwind utilities with explicit values —
no floating type scale, no per-component colour strings.

## Structure

```
app/
  layout.tsx        fonts, metadata, <body> theme
  page.tsx          composes the six sections
  globals.css       @theme tokens, base styles, custom utilities
components/
  Section.tsx       shared 12-column shell: index + label + sticky title, content right
  Navbar.tsx        sticky hairline header
  Hero.tsx          display headline + facts <dl>
  About.tsx         02 — bio, education
  Skills.tsx        03 — grouped tooling, no percentage bars
  Experience.tsx    04 — timeline
  Projects.tsx      05 — real repositories, grouped by year
  Contact.tsx       06 — email, links, location
  Footer.tsx        colophon
```

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npx next start
```

## Deploy

Hosted on Vercel at [portofolio-blue-rho-28.vercel.app](https://portofolio-blue-rho-28.vercel.app).
Vercel auto-detects Next.js — no `vercel.json` is needed.

- **Production** — every push to `main` builds and promotes automatically.
- **Preview** — pushing any other branch or opening a PR produces its own URL.
- **Manual** — `npx vercel --prod` (first run links the project to this directory).

No environment variables are required; the build is fully static.

## Content rule

Every project listed in `components/Projects.tsx` points at a real repository
under [github.com/foxsys1](https://github.com/foxsys1?tab=repositories). Copy
describes what the code actually does — no invented metrics, no skill
percentages, no claimed features that are not in the repo.


## Overview

Clean, structured implementation and documentation.
