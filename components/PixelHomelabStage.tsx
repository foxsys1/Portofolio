"use client";

import { useState } from "react";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

interface Hotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  xPct: number;
  yPct: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "nodes",
    label: "DUAL NODES",
    title: "laptopold (3.2 GiB) + oldlaptop (3.3 GiB)",
    detail:
      "Two constrained Linux laptops linked via Tailscale running Hermes Agent, Postgres pgvector HNSW, Redis, Browserless, and n8n 24/7.",
    xPct: 17,
    yPct: 66,
  },
  {
    id: "mesh",
    label: "BGP MESH",
    title: "$0 BGP-Style 9-Provider LLM Router",
    detail:
      "Scores 90 free routes with EWMA latency + 24h tombstones so autonomous agent turns survive 429 rate-limit spikes at $0 spend.",
    xPct: 53,
    yPct: 45,
  },
  {
    id: "window",
    label: "YOGYAKARTA",
    title: "Information Engineering @ UGM (UTC+7)",
    detail:
      "Late-night builds beneath Mt. Merapi: shipping UGM campus platforms, Go/Gin APIs, and chronological ML benchmarks.",
    xPct: 21,
    yPct: 30,
  },
  {
    id: "pixel",
    label: "PIXEL MCP",
    title: "100% Native Deterministic Pixel Art",
    detail:
      "Every sprite, icon, 9-slice frame, and D2 diagram on this site is authored deterministically via Alfred's pixelart and d2 MCPs.",
    xPct: 84,
    yPct: 65,
  },
];

export default function PixelHomelabStage() {
  const [activeId, setActiveId] = useState<string>("mesh");
  const [playing, setPlaying] = useState<boolean>(true);
  const { triggerSfx } = useCrt();

  const active = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[1];

  return (
    <section aria-label="Interactive CRT Homelab Workbench" className="pixel-crt-bezel p-3 sm:p-4">
      {/* CRT Monitor Top Chrome */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-2">
        <div className="flex items-center gap-2">
          <PixelIcon name="status-online" size={16} />
          <span className="font-pixel-ui text-xs text-[var(--accent)]">
            HOMELAB_WORKBENCH.GIF // 160x104
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setPlaying((p) => !p);
            triggerSfx("toggle");
          }}
          aria-pressed={!playing}
          className="pixel-btn !min-h-[34px] !px-2.5 !py-1 text-xs"
        >
          <PixelIcon name={playing ? "pause" : "play"} size={16} />
          <span>{playing ? "PAUSE" : "PLAY"}</span>
        </button>
      </div>

      {/* Pixel Scene Viewport */}
      <div className="relative overflow-hidden border-2 border-[var(--accent-dim)] bg-[var(--bg)]">
        <img
          src={playing ? "/pixel/hero-homelab.gif" : "/pixel/hero-homelab-still.png"}
          width={640}
          height={416}
          fetchPriority="high"
          alt="Retro pixel art homelab workbench with dual Linux nodes, glowing CRT code monitor, coffee mug, pixel cat, and Yogyakarta night window"
          className="pixelated block h-auto w-full"
        />

        {/* Square Stepped Pixel Hotspot Reticles */}
        {HOTSPOTS.map((spot) => {
          const isSelected = spot.id === active.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                setActiveId(spot.id);
                triggerSfx("select");
              }}
              style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
              aria-label={`Inspect ${spot.label}: ${spot.title}`}
              aria-pressed={isSelected}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center border-2 font-pixel-ui text-[12px] leading-none transition-colors ${
                isSelected
                  ? "border-[var(--gold-bright)] bg-[var(--accent)] text-[var(--ink-on-accent)]"
                  : "border-[var(--accent)] bg-[#0b071b]/90 text-[var(--accent)] hover:border-[var(--gold-bright)] hover:text-[var(--gold-bright)]"
              }`}
            >
              +
            </button>
          );
        })}
      </div>

      {/* VT323 Telemetry Readout */}
      <div className="pixel-box-dark mt-3 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-pixel-ui text-xs text-[var(--gold-bright)]">
            &gt; {active.label} {"//"} {active.title}
          </span>
          <span className="font-pixel-term text-base text-[var(--accent)]">LIVE</span>
        </div>
        <p className="mt-1.5 font-pixel-term text-lg leading-snug text-[var(--ink)] sm:text-xl">
          {active.detail}
        </p>
      </div>

      {/* 4 RPG Selector Buttons */}
      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {HOTSPOTS.map((spot) => {
          const isSelected = spot.id === active.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                setActiveId(spot.id);
                triggerSfx("select");
              }}
              aria-pressed={isSelected}
              className={`min-h-[40px] border-2 px-2 py-1.5 font-pixel-ui text-[12px] transition-colors ${
                isSelected
                  ? "border-[var(--gold-bright)] bg-[var(--accent)] text-[var(--ink-on-accent)]"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {isSelected ? `▶ ${spot.label}` : spot.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
