"use client";

import { useState } from "react";
import { Pause, Play, Radio } from "lucide-react";

interface Hotspot {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  status: string;
  metric: string;
  detail: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "nodes",
    label: "Dual Nodes",
    xPct: 16,
    yPct: 58,
    status: "DUAL NODE · TAILSCALE",
    metric: "3.2 GiB + 3.3 GiB RAM",
    detail: "Docker Hermes Agent + BGP Mesh (:20129) paired with Postgres pgvector KG, Redis & Browserless.",
  },
  {
    id: "terminal",
    label: "BGP Mesh",
    xPct: 50,
    yPct: 50,
    status: "STRICT $0 ROUTING",
    metric: "90 free models · 9 providers",
    detail: "EWMA-scored failover across 9 free inference pools with 24h tombstoning and 4-tier self-healing SRE.",
  },
  {
    id: "window",
    label: "Yogyakarta",
    xPct: 62,
    yPct: 24,
    status: "UGM · INFORMATION ENG.",
    metric: "Built locally · ships 24/7",
    detail: "Mt. Merapi night skyline outside the window—late-night systems debugging and zero-leakage ML runs.",
  },
  {
    id: "cat",
    label: "Pixel MCP",
    xPct: 31,
    yPct: 69,
    status: "PIXELART-MCP · 160×104",
    metric: "4-frame crisp Pillow GIF",
    detail: "This animated scene and all site emblems were authored programmatically via Alfred's local pixelart MCP.",
  },
];

export default function PixelHomelabStage() {
  const [selected, setSelected] = useState<string>("terminal");
  const [animated, setAnimated] = useState<boolean>(true);
  const active = HOTSPOTS.find((h) => h.id === selected) ?? HOTSPOTS[1];

  return (
    <div className="studio-card overflow-hidden bg-[#14110F]">
      {/* Viewport chrome bar */}
      <div className="flex items-center justify-between border-b border-[rgba(244,236,224,0.1)] bg-[#1B1714] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#B8AEA0]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#5EC28E]" />
          <span>homelab_workbench.gif</span>
          <span className="hidden text-[#756C60] sm:inline">· 160×104 px · pixelart-mcp</span>
        </div>
        <button
          type="button"
          onClick={() => setAnimated((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(244,236,224,0.14)] bg-[#241F1B] px-2.5 py-1 font-mono text-[11px] text-[#F4ECE0] transition-colors hover:border-[#E87A45]"
        >
          {animated ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{animated ? "Pause" : "Play"}</span>
        </button>
      </div>

      {/* Crisp Pixel Canvas with Interactive Node Hotspots */}
      <div className="relative aspect-[160/104] w-full select-none overflow-hidden bg-[#14110F]">
        <img
          src={animated ? "/pixel/hero-homelab.gif" : "/pixel/hero-homelab-still.png"}
          alt="Animated pixel art illustration of Yazid's late-night Yogyakarta homelab workbench with dual servers, terminal monitor, desk lamp, coffee mug, and pixel cat"
          className="pixelated h-full w-full object-cover"
        />

        {HOTSPOTS.map((spot) => {
          const isSelected = spot.id === selected;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelected(spot.id)}
              aria-label={`Inspect ${spot.label}`}
              style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1.5 transition-transform focus:outline-none ${
                isSelected ? "scale-110" : "hover:scale-110"
              }`}
            >
              <span
                className={`block h-3 w-3 rounded-full border-2 transition-colors ${
                  isSelected
                    ? "border-[#FFF5E4] bg-[#E87A45] shadow-[0_0_0_4px_rgba(232,122,69,0.35)]"
                    : "border-[#14110F] bg-[#5EC28E]/90 shadow-[0_0_0_3px_rgba(94,194,142,0.28)]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Interactive Telemetry Inspector Strip */}
      <div className="border-t border-[rgba(244,236,224,0.1)] bg-[#191613] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio className="h-3.5 w-3.5 text-[#5EC28E]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E87A45]">
              {active.status}
            </span>
          </div>
          <span className="font-mono text-xs text-[#E5C07B]">{active.metric}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#C9C0B3]">{active.detail}</p>

        <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelected(spot.id)}
              className={`rounded-md px-2 py-1.5 text-center font-mono text-[11px] transition-colors ${
                spot.id === selected
                  ? "bg-[#E87A45] font-semibold text-[#14110F]"
                  : "border border-[rgba(244,236,224,0.12)] bg-[#221E1A] text-[#B8AEA0] hover:text-[#F4ECE0]"
              }`}
            >
              {spot.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
