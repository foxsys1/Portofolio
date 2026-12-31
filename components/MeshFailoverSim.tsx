"use client";

import { useState } from "react";
import { MESH_PROVIDERS } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

type FaultState = "OK" | "429" | "503";

const NEXT_FAULT: Record<FaultState, FaultState> = {
  OK: "429",
  "429": "503",
  "503": "OK",
};

export default function MeshFailoverSim() {
  const { sfx } = useTheme();
  const [faults, setFaults] = useState<Record<string, FaultState>>({});
  const [logLines, setLogLines] = useState<string[]>([
    "[boot] 9Router BGP mesh ready · 9 free providers · paid_gate=LOCKED ($0.00)",
    "[probe] EWMA latency ranking complete · primary route: GitHub Models (420ms)",
  ]);

  const getStatus = (id: string): FaultState => faults[id] ?? "OK";

  const healthyProviders = MESH_PROVIDERS.filter((p) => getStatus(p.id) === "OK");
  const activeRoute = healthyProviders[0] ?? null;
  const healthyModels = healthyProviders.reduce((sum, p) => sum + p.models, 0);
  const totalModels = MESH_PROVIDERS.reduce((sum, p) => sum + p.models, 0);

  const cycleProvider = (id: string, name: string) => {
    const prev = getStatus(id);
    const next = NEXT_FAULT[prev];
    setFaults((old) => ({ ...old, [id]: next }));

    if (next === "OK") {
      sfx("recover");
      setLogLines((old) => [
        `[200 OK] ${name} tombstone cleared · rejoined free pool`,
        ...old.slice(0, 5),
      ]);
    } else {
      sfx("failover");
      const nextHealthy = MESH_PROVIDERS.find(
        (p) => p.id !== id && (faults[p.id] ?? "OK") === "OK"
      );
      setLogLines((old) => [
        `[${next} FAULT] ${name} quarantined (24h TTL) -> rerouted to ${
          nextHealthy ? nextHealthy.name : "QUEUE_FALLBACK ($0)"
        }`,
        ...old.slice(0, 5),
      ]);
    }
  };

  const injectStorm = () => {
    const nextFaults: Record<string, FaultState> = {
      github: "429",
      nvidia: "503",
      gemini: "429",
      groq: "429",
    };
    setFaults(nextFaults);
    sfx("alert");
    setLogLines((old) => [
      "[STORM] 4/9 providers hit 429/503 -> traffic failed over to Cerebras (145ms) · $0.00 spent",
      ...old.slice(0, 5),
    ]);
  };

  const restoreAll = () => {
    setFaults({});
    sfx("confirm");
    setLogLines((old) => [
      `[RESTORE] All 9 free providers healthy (${totalModels}/${totalModels} models online)`,
      ...old.slice(0, 5),
    ]);
  };

  return (
    <section
      aria-labelledby="mesh-sim-heading"
      className="nb-card overflow-hidden bg-[var(--paper)]"
    >
      {/* Blue Retro OS Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[var(--border)] bg-[#4A90E2] px-4 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <PixelIcon name="terminal" size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">
            $0.00 // BGP LLM MESH SIMULATOR
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#50E3C2]" />
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#F8E71C]" />
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#FF554D]" />
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="mesh-sim-heading"
              className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base"
            >
              429 / 503 FAULT INJECTION
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs text-[var(--ink-muted)] sm:text-sm">
              Click any free provider pill to cycle HEALTHY → 429 → 503. Paid routes stay
              fail-closed at $0.00/mo.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={injectStorm}
              className="nb-btn bg-[#FF554D] px-3 py-2 text-xs text-white"
            >
              <PixelIcon name="warning" size={14} />
              <span>INJECT 429 STORM</span>
            </button>
            <button
              type="button"
              onClick={restoreAll}
              className="nb-btn bg-[#50E3C2] px-3 py-2 text-xs text-[#101010]"
            >
              <PixelIcon name="check" size={14} />
              <span>RESTORE ALL</span>
            </button>
          </div>
        </div>

        {/* Live KPI Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="nb-box bg-[#FFFBE4] p-3 text-[#101010]">
            <p className="text-[10px] font-bold tracking-widest uppercase">ACTIVE ROUTE</p>
            <p className="mt-1 font-display text-xs leading-snug">
              {activeRoute ? activeRoute.name : "QUEUE HOLD"}
            </p>
          </div>
          <div className="nb-box bg-[#50E3C2] p-3 text-[#101010]">
            <p className="text-[10px] font-bold tracking-widest uppercase">FREE MODELS UP</p>
            <p className="mt-1 font-display text-xs leading-snug tabular-nums">
              {healthyModels} / {totalModels}
            </p>
          </div>
          <div className="nb-box bg-[#F8E71C] p-3 text-[#101010]">
            <p className="text-[10px] font-bold tracking-widest uppercase">INFERENCE BILL</p>
            <p className="mt-1 font-display text-xs leading-snug">$0.00 / MO</p>
          </div>
        </div>

        {/* 9 Interactive Provider Pills */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {MESH_PROVIDERS.map((p) => {
            const st = getStatus(p.id);
            const isActive = activeRoute?.id === p.id;
            const bg =
              st === "OK"
                ? isActive
                  ? "bg-[#50E3C2] text-[#101010]"
                  : "bg-[var(--paper-alt)] text-[var(--ink)]"
                : st === "429"
                  ? "bg-[#F8E71C] text-[#101010]"
                  : "bg-[#FF554D] text-white";

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => cycleProvider(p.id, p.name)}
                aria-pressed={st !== "OK"}
                className={`nb-btn flex w-full flex-col items-start justify-between gap-1 p-3 text-left ${bg}`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-bold">{p.name}</span>
                  <span className="border-2 border-[#101010] bg-[#FFFEFA] px-1.5 py-0.5 text-[10px] font-bold text-[#101010]">
                    {st === "OK" ? (isActive ? "PRIMARY" : "OK") : st}
                  </span>
                </div>
                <span className="text-[10px] font-bold opacity-85">
                  {p.models} models · {p.latencyMs}ms · {p.lane}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Mesh Terminal Log */}
        <div className="nb-box bg-[#101010] p-3.5 text-xs text-[#F4F4F0]">
          <p className="mb-2 font-bold text-[#50E3C2]">
            root@laptopold:~# tail -n 6 /var/log/9router-mesh.log
          </p>
          <ul className="space-y-1 font-mono text-[11px] sm:text-xs">
            {logLines.map((line, i) => (
              <li
                key={`${i}-${line.slice(0, 12)}`}
                className={
                  line.startsWith("[429") || line.startsWith("[503") || line.startsWith("[STORM")
                    ? "text-[#F8E71C]"
                    : "text-[#F4F4F0]"
                }
              >
                &gt; {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Framed Neo-Brutalist D2 Architecture Diagram */}
        <div className="nb-box overflow-x-auto bg-[#FFFEFA] p-3">
          <p className="mb-2 text-[11px] font-bold tracking-wider text-[#101010] uppercase">
            ARCHITECTURE: /assets/diagrams/alfred-homelab-mesh.svg
          </p>
          <img
            src="/assets/diagrams/alfred-homelab-mesh.svg"
            alt="Alfred dual-node AI homelab architecture diagram"
            className="h-auto w-full min-w-[680px]"
          />
        </div>
      </div>
    </section>
  );
}
