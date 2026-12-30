"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Terminal } from "lucide-react";
import { MESH_STAGES } from "@/lib/data";

export default function MeshFailoverSim({ showDiagram = true }: { showDiagram?: boolean }) {
  const [activeId, setActiveId] = useState<string>(MESH_STAGES[2].id);
  const [failoverMode, setFailoverMode] = useState<boolean>(false);

  const stage = MESH_STAGES.find((s) => s.id === activeId) ?? MESH_STAGES[0];

  return (
    <div className="space-y-6">
      {showDiagram && (
        <div className="studio-card overflow-hidden p-4 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              Live Topology · Compiled via D2 MCP
            </span>
            <span className="rounded-md bg-[var(--sage-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--sage)]">
              Dual-Node · Tailscale Private Mesh
            </span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3">
            <img
              src="/diagrams/alfred-architecture-dark.svg"
              alt="Alfred dual-node Linux homelab architecture diagram"
              className="d2-dark mx-auto h-auto w-full min-w-[680px] max-w-[960px]"
            />
            <img
              src="/diagrams/alfred-architecture-light.svg"
              alt="Alfred dual-node Linux homelab architecture diagram"
              className="d2-light mx-auto h-auto w-full min-w-[680px] max-w-[960px]"
            />
          </div>
        </div>
      )}

      {/* Stage Selector + Interactive 429 Failover Toggle */}
      <div className="studio-card p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Interactive Stage Inspector
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--ink)]">
              How requests survive free-tier rate limits at $0
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setFailoverMode((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
              failoverMode
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--accent)]"
            }`}
          >
            {failoverMode ? (
              <>
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>429 Spike Active (Reset)</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--sage)]" />
                <span>Simulate 429 Quota Spike</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MESH_STAGES.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--surface-2)]"
                    : "border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={isSelected ? "text-[var(--accent)]" : "text-[var(--ink-subtle)]"}>
                    STAGE {item.step}
                  </span>
                  <span className="text-[var(--ink-subtle)]">{item.node}</span>
                </div>
                <div className="mt-2 font-display text-base font-bold text-[var(--ink)]">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Readout + Simulated Terminal */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{stage.detail}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {stage.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[#14110F] p-4 font-mono text-xs text-[#F4ECE0] lg:col-span-6">
            <div className="flex items-center gap-2 text-[11px] text-[#857C6E]">
              <Terminal className="h-3.5 w-3.5 text-[#E87A45]" />
              <span>{stage.node} · live trace</span>
            </div>
            <div className="mt-2.5 text-[#E5C07B]">{stage.command}</div>
            <div
              className={`mt-2 rounded-md px-2.5 py-2 leading-relaxed ${
                failoverMode
                  ? "bg-[rgba(232,122,69,0.14)] text-[#F7B28B]"
                  : "bg-[rgba(94,194,142,0.12)] text-[#8BE0B2]"
              }`}
            >
              {failoverMode ? stage.failoverLog : stage.normalLog}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
