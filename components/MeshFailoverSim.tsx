"use client";

import { useState } from "react";
import { MESH_STAGES } from "@/lib/data";

export default function MeshFailoverSim() {
  const [selectedId, setSelectedId] = useState<string>("mesh");
  const [spikeMode, setSpikeMode] = useState<boolean>(false);

  const current = MESH_STAGES.find((s) => s.id === selectedId) ?? MESH_STAGES[2];

  return (
    <section aria-labelledby="mesh-sim-heading" className="kraft-card p-6">
      <div className="flex flex-col gap-4 border-b border-kraft-border pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
            {"// LIVE ARCHITECTURE TOPOLOGY"}
          </p>
          <h2 id="mesh-sim-heading" className="mt-2 font-zodiak text-base leading-relaxed text-ink sm:text-lg">
            DUAL-NODE BGP LLM MESH
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Inspect each stage of Alfred&apos;s $0 homelab control plane or trigger a simulated 429
            rate-limit spike to watch automatic tombstoning and failover.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSpikeMode((prev) => !prev)}
          aria-pressed={spikeMode}
          className={`shrink-0 text-xs px-3 py-1.5 border border-terracotta rounded bg-terracotta text-kraft-canvas font-satoshi transition-colors`}
        >
          {spikeMode ? "RESET SPIKE" : "SIMULATE 429 SPIKE"}
        </button>
      </div>

      <div className="mt-5 overflow-x-auto p-4 border border-kraft-border rounded bg-kraft-container">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-satoshi text-xs text-ink-muted">DIAGRAM: ALFRED-ARCHITECTURE.SVG</span>
          <span className={`font-satoshi text-xs ${spikeMode ? "text-terracotta" : "text-ink-accent"}`}>
            {spikeMode ? "STATE: FAILOVER ROUTING" : "STATE: 90/90 FREE HEALTHY"}
          </span>
        </div>
        <img
          src="/diagrams/alfred-architecture.svg"
          alt="Architecture diagram of Alfred dual-node homelab"
          className="h-auto w-full min-w-[640px]"
        />
      </div>

      <div data-equal-row="mesh-stages" className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MESH_STAGES.map((stage) => {
          const active = stage.id === current.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              aria-pressed={active}
              className={`flex h-full flex-col justify-between border border-kraft-border rounded p-4 text-left transition-colors ${
                active
                  ? "border-terracotta bg-kraft-surface-2"
                  : "hover:border-ink-subtle"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
                    STAGE {stage.step}
                  </span>
                  <span
                    className={`font-satoshi text-xs ${
                      spikeMode && stage.id === "mesh" ? "text-warm" : "text-ink-accent"
                    }`}
                  >
                    {spikeMode && stage.id === "mesh" ? "⚠" : "●"}
                  </span>
                </div>
                <p className="mt-2 font-satoshi text-sm leading-snug text-ink">{stage.title}</p>
                <p className="mt-1.5 text-xs text-ink-muted">{stage.node}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-kraft-border bg-kraft-canvas px-2 py-0.5 font-mono text-xs text-ink-muted rounded"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 p-4 border border-kraft-border rounded bg-kraft-container">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-kraft-border pb-2">
          <span className="font-satoshi text-xs text-terracotta">
            root@laptopold:~# // {current.node}
          </span>
          <span className="font-satoshi text-xs text-ink-muted">{current.title}</span>
        </div>
        <p className="mt-3 text-sm text-ink">{current.detail}</p>
        <div className="mt-3 border border-kraft-border bg-kraft-canvas p-3 font-mono text-lg leading-snug sm:text-xl">
          <p className="text-terracotta">{current.command}</p>
          <p className={`mt-1 ${spikeMode ? "text-warm" : "text-ink-accent"}`}>
            {spikeMode ? current.failoverLog : current.normalLog}
          </p>
        </div>
      </div>
    </section>
  );
}
