# Portofolio — Yazid Ata

Personal engineering portfolio of **Muhammad Arifudin Yazid Ata** (`foxsys1`) — Information Engineering at Universitas Gadjah Mada (UGM), Yogyakarta.

Live: [portofolio-blue-rho-28.vercel.app](https://portofolio-blue-rho-28.vercel.app)

## Highlights

- **Tactile Pixel-Studio × Systems Editorial UI:** Warm Obsidian dark default + Warm Editorial Paper light toggle, local hosted studio typography (`Cabinet Grotesk`, `Satoshi`, `JetBrains Mono`).
- **Bespoke Pixel Art Assets:** Animated 4-frame Yogyakarta homelab desk scene (`160×104`), animated pixel avatar, and 4 pixel project emblems generated deterministically via `pixelart-mcp` (Pillow + nearest-neighbor crisp rendering).
- **Compiled System Diagrams:** Dark/light dual-node Alfred Homelab architecture and Chronological ML Pipeline SVGs compiled via `d2`.
- **Interactive Workbenches:** Clickable homelab node hotspots, interactive `$0` BGP LLM 429-failover simulator, and measured ML benchmark switcher (Chess `0.7491` vs Elo `0.6337`, Ames `0.1135` RMSLE + logged failures, Titanic `0.841` ablation).

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4

## Local Development

```bash
npm install
npm run dev
npm run lint && npm run build
```
