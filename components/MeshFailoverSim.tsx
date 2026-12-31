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
    "[boot] Multi-provider mesh router ready · 9 free providers · paid_gate=LOCKED ($0.00)",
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
      className="rw-panel-concrete overflow-hidden"
    >
      {/* Uniform Industrial Header */}
      <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <PixelIcon name="terminal" size={16} />
          <span className="font-rpg text-xs font-bold tracking-wider uppercase">
            $0.00 {"//"} BGP LLM MESH SIMULATOR
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-moss)]" />
          <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-ochre)]" />
          <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-rust)]" />
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="mesh-sim-heading"
              className="font-display text-2xl leading-none text-[var(--text-primary)] sm:text-3xl"
            >
              429 / 503 FAULT INJECTION
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs text-[var(--text-secondary)] sm:text-sm">
              Click any free provider tile to cycle HEALTHY -&gt; 429 -&gt; 503. Paid routes stay
              fail-closed at $0.00/mo.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={injectStorm}
              className="rw-btn rw-btn-rust px-3 py-2 text-xs"
            >
              <PixelIcon name="warning" size={14} />
              <span>INJECT 429 STORM</span>
            </button>
            <button
              type="button"
              onClick={restoreAll}
              className="rw-btn rw-btn-moss px-3 py-2 text-xs"
            >
              <PixelIcon name="check" size={14} />
              <span>RESTORE ALL</span>
            </button>
          </div>
        </div>

        {/* Live KPI Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rw-panel-recessed p-3.5">
            <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
              ACTIVE ROUTE
            </p>
            <p className="font-display mt-1 text-2xl leading-none text-[var(--accent-rain)]">
              {activeRoute ? activeRoute.name : "QUEUE HOLD"}
            </p>
          </div>
          <div className="rw-panel-recessed p-3.5">
            <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
              FREE MODELS UP
            </p>
            <p className="font-display mt-1 text-2xl leading-none text-[var(--accent-moss)] tabular-nums">
              {healthyModels} / {totalModels}
            </p>
          </div>
          <div className="rw-panel-recessed p-3.5">
            <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
              INFERENCE BILL
            </p>
            <p className="font-display mt-1 text-2xl leading-none text-[var(--accent-ochre)]">
              $0.00 / MO
            </p>
          </div>
        </div>

        {/* 9 Interactive Provider Tiles */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {MESH_PROVIDERS.map((p) => {
            const st = getStatus(p.id);
            const isActive = activeRoute?.id === p.id;
            const variant =
              st === "OK"
                ? isActive
                  ? "rw-btn-moss"
                  : "rw-btn-stone"
                : st === "429"
                  ? "rw-btn-active"
                  : "rw-btn-rust";

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => cycleProvider(p.id, p.name)}
                aria-pressed={st !== "OK"}
                className={`rw-btn ${variant} flex w-full flex-col items-start justify-between gap-1 p-3 text-left`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-bold">{p.name}</span>
                  <span className="border border-[#4B4653] bg-[#0E1014] px-1.5 py-0.5 text-[10px] font-bold text-[#EAE6DF]">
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
        <div className="rw-panel-recessed bg-[#0E1014] p-3.5 text-xs text-[#EAE6DF]">
          <p className="mb-2 font-bold text-[#6F8776]">
            yazid@homelab:~$ tail -n 6 mesh-router.log
          </p>
          <ul className="space-y-1 text-[11px] sm:text-xs">
            {logLines.map((line, i) => (
              <li
                key={`${i}-${line.slice(0, 12)}`}
                className={
                  line.startsWith("[429") ||
                  line.startsWith("[503") ||
                  line.startsWith("[STORM")
                    ? "text-[#B8965A]"
                    : "text-[#EAE6DF]"
                }
              >
                &gt; {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Collapsible System Architecture Diagram */}
        <details className="rw-panel-recessed bg-[#0E1014]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase hover:text-[var(--text-primary)]">
            <span>VIEW SYSTEM ARCHITECTURE DIAGRAM</span>
            <span className="text-[10px] text-[var(--accent-ochre)]">
              [ + / - ]
            </span>
          </summary>
          <div className="overflow-x-auto border-t border-[var(--border-muted)]/60 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold tracking-wider text-[#6A8496] uppercase">
                SYSTEM ARCHITECTURE {"//"} DUAL-NODE MESH
              </p>
              <span className="text-[10px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase sm:hidden">
                SWIPE TO PAN -&gt;
              </span>
            </div>
            <img
              src="/assets/diagrams/alfred-homelab-mesh.svg"
              alt="Dual-node Linux homelab architecture diagram"
              className="h-auto w-full min-w-[680px]"
            />
          </div>
        </details>
      </div>
    </section>
  );
}
