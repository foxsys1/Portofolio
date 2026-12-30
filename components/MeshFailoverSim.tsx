"use client";

import { useState } from "react";
import { MESH_STAGES } from "@/lib/data";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

export default function MeshFailoverSim() {
  const [selectedId, setSelectedId] = useState<string>("mesh");
  const [spikeMode, setSpikeMode] = useState<boolean>(false);
  const { triggerSfx } = useCrt();

  const current = MESH_STAGES.find((s) => s.id === selectedId) ?? MESH_STAGES[2];

  return (
    <section aria-labelledby="mesh-sim-heading" className="pixel-box p-4 sm:p-6">
      <div className="flex flex-col gap-4 border-b-2 border-[var(--border-strong)] pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-pixel-ui text-xs text-[var(--accent)]">
            {"// LIVE ARCHITECTURE TOPOLOGY"}
          </p>
          <h2
            id="mesh-sim-heading"
            className="font-pixel-display mt-2 text-base leading-relaxed text-[var(--ink)] sm:text-lg"
          >
            DUAL-NODE BGP LLM MESH
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
            Inspect each stage of Alfred&apos;s $0 homelab control plane or trigger a simulated 429
            rate-limit spike to watch automatic tombstoning and failover.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const next = !spikeMode;
            setSpikeMode(next);
            triggerSfx(next ? "alert" : "confirm");
          }}
          aria-pressed={spikeMode}
          className={`pixel-btn shrink-0 text-xs ${
            spikeMode
              ? "!border-[var(--warm)] !bg-[var(--coral)] !text-[var(--gold-bright)]"
              : "!border-[var(--gold)] !text-[var(--gold-bright)]"
          }`}
        >
          <PixelIcon name={spikeMode ? "status-error" : "alert"} size={16} />
          <span>{spikeMode ? "429 SPIKE ACTIVE (RESET)" : "SIMULATE 429 SPIKE"}</span>
        </button>
      </div>

      {/* CRT-Framed D2 Architecture Diagram */}
      <div className="pixel-box-dark mt-5 overflow-x-auto p-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-pixel-ui text-[var(--ink-muted)]">
            DIAGRAM: ALFRED-ARCHITECTURE-CRT.SVG
          </span>
          <span
            className={`font-pixel-ui ${
              spikeMode ? "text-[var(--warm)]" : "text-[var(--accent)]"
            }`}
          >
            {spikeMode ? "STATE: FAILOVER ROUTING" : "STATE: 90/90 FREE HEALTHY"}
          </span>
        </div>
        <img
          src="/diagrams/alfred-architecture-crt.svg"
          alt="CRT architecture diagram of Alfred dual-node homelab connecting Tailscale ingress, laptopold Hermes Agent and BGP LLM Mesh, and oldlaptop Postgres pgvector and SRE Doctor"
          className="h-auto w-full min-w-[640px]"
        />
      </div>

      {/* 4 Equal-Height Retro Stage Modules */}
      <div
        data-equal-row="mesh-stages"
        className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {MESH_STAGES.map((stage) => {
          const active = stage.id === current.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => {
                setSelectedId(stage.id);
                triggerSfx("select");
              }}
              aria-pressed={active}
              className={`flex h-full flex-col justify-between border-2 p-3.5 text-left transition-colors ${
                active
                  ? "border-[var(--accent)] bg-[var(--surface-2)]"
                  : "border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--ink-muted)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel-ui text-xs text-[var(--gold-bright)]">
                    STAGE {stage.step}
                  </span>
                  <PixelIcon
                    name={spikeMode && stage.id === "mesh" ? "status-warn" : "status-online"}
                    size={16}
                  />
                </div>
                <p className="mt-2 font-pixel-ui text-xs leading-snug text-[var(--ink)]">
                  {stage.title}
                </p>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{stage.node}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[var(--border-strong)] bg-[var(--bg)] px-1.5 py-0.5 font-pixel-term text-sm leading-none text-[var(--ink-muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live VT323 Terminal Stream */}
      <div className="pixel-box-dark mt-5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-strong)] pb-2">
          <span className="font-pixel-ui text-xs text-[var(--accent)]">
            root@laptopold:~# // {current.node}
          </span>
          <span className="font-pixel-ui text-xs text-[var(--ink-muted)]">
            {current.title}
          </span>
        </div>

        <p className="mt-3 text-sm text-[var(--ink)]">{current.detail}</p>

        <div className="mt-3 border-2 border-[var(--border)] bg-[var(--bg)] p-3 font-pixel-term text-lg leading-snug sm:text-xl">
          <p className="text-[var(--gold-bright)]">{current.command}</p>
          <p className={`mt-1 ${spikeMode ? "text-[var(--warm)]" : "text-[var(--accent)]"}`}>
            {spikeMode ? current.failoverLog : current.normalLog}
            <span className="pixel-cursor ml-1.5" aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  );
}
