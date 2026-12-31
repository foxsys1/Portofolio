# Portfolio — Yazid Ata

Personal engineering portfolio of **Muhammad Arifudin Yazid Ata** (`foxsys1`) — Information Engineering student at Universitas Gadjah Mada (UGM), Yogyakarta.

Live: [portofolio-blue-rho-28.vercel.app](https://portofolio-blue-rho-28.vercel.app)

## Features

- **Atmospheric Pixel RPG Interface:** Shaded Concrete dark default with a Sky Islands Overcast light toggle, paired with self-hosted typography (`Rodondo`, `Jersey 10`, `Pixelify Sans`, `Departure Mono`).
- **Interactive 3D Models:** Orbitable project models with poster fallbacks and click-to-pulse lighting across the home page, Systems Lab, and case study routes.
- **Audio & Synth Deck:** Integrated audio preview player alongside procedurally synthesized chiptune tracks.
- **Systems Lab Workbenches:** Multi-provider `$0` LLM failover simulator (`429`/`503` fault injection with live log stream) and chronological ML hold-out benchmark bench (`Lichess`, `Ames Housing`, `Titanic`).
- **Responsive Navigation:** Desktop single-row control bar and compact mobile hamburger drawer with route-change auto-close and keyboard escape support.

## Stack

- Next.js 16 (App Router, static export)
- React 19
- TypeScript 5
- Tailwind CSS 4

## Local Development

```bash
npm install
npm run dev
npm run lint && npm run build
```

## Static Export

Configured with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` for clean static hosting with security headers defined in `vercel.json`.
