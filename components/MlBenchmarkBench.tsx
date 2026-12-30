"use client";

import { useState } from "react";
import { ML_EXPERIMENTS } from "@/lib/data";

export default function MlBenchmarkBench() {
  const [activeId, setActiveId] = useState<"chess" | "ames" | "titanc">("chess");

  const exp = ML_EXPERIMENTS.find((e) => e.id === activeId) ?? ML_EXPERIMENTS[0];

  return (
    <section aria-labelledby="ml-bench-heading" className="kraft-card p-6">
      <div className="flex flex-col gap-4 border-b border-kraft-border pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
            $ bench --audit --zero-ml
          </p>
          <h2 id="ml-bench-heading" className="mt-2 font-zodiak text-base leading-relaxed text-ink sm:text-lg">
            MEASURED ML BENCHMARKS
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Every tabular experiment is audited against deterministic zero-ML baselines with strict
            split hygiene and honest failure logging.
          </p>
        </div>

        <div role="tablist" aria-label="ML Benchmark experiments" className="flex flex-wrap gap-2">
          {ML_EXPERIMENTS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(item.id as "chess" | "ames" | "titanc")}
                className={`text-xs px-3 py-1.5 border border-kraft-border rounded transition-colors ${
                  active ? "border-terracotta bg-terracotta text-kraft-canvas" : "text-ink-muted hover:border-ink-subtle"
                }`}
              >
                {active ? "▶ " : ""}{item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div data-equal-row="ml-bench" className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex h-full flex-col justify-between p-4 lg:col-span-5 border border-kraft-border rounded bg-kraft-container">
          <div>
            <div className="inline-flex items-center gap-2 border border-terracotta bg-kraft-canvas px-2.5 py-1 rounded">
              <span className="font-satoshi text-[12px] text-terracotta">{exp.validationBadge}</span>
            </div>
            <h3 className="mt-3 font-satoshi text-sm text-ink">{exp.name}</h3>
            <p className="mt-1 font-mono text-lg text-terracotta">{exp.dataset}</p>
            <p className="mt-3 text-sm text-ink-muted">{exp.summary}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border border-terracotta bg-kraft-canvas p-3 rounded">
                <p className="font-satoshi text-[12px] text-ink-muted">{exp.primaryLabel}</p>
                <p className="font-zodiak mt-2 text-lg text-terracotta">{exp.primaryMetric}</p>
              </div>
              <div className="border border-kraft-border bg-kraft-canvas p-3 rounded">
                <p className="font-satoshi text-[12px] text-ink-muted">{exp.baselineLabel}</p>
                <p className="font-mono mt-2 text-lg text-ink">{exp.baselineMetric}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 border-t border-kraft-border pt-3">
            <a
              href={exp.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between px-3 py-1.5 border border-terracotta rounded bg-terracotta text-kraft-canvas font-satoshi text-xs"
            >
              <span className="flex items-center gap-2">{exp.repoLabel}</span>
              <span>→</span>
            </a>
          </div>
        </div>

        <div className="flex h-full flex-col justify-between p-4 lg:col-span-7 border border-kraft-border rounded bg-kraft-container">
          <div className="space-y-4">
            <p className="font-satoshi text-xs text-ink-muted tracking-tighter uppercase">
              Benchmark ladder & honest failure log
            </p>
            {exp.findings.map((row) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-satoshi text-xs text-ink">
                    <span>{row.isFailure ? "⚠" : "✓"}</span>
                    <span>{row.label}</span>
                  </div>
                  <span className={`font-mono text-xl ${row.isFailure ? "text-warm" : "text-ink-accent"}`}>
                    {row.value}
                  </span>
                </div>
                <div className="h-1 w-full bg-kraft-surface-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${row.isFailure ? "bg-warm" : "bg-ink-accent"}`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <p className="text-xs text-ink-muted">{row.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 border border-kraft-border bg-kraft-canvas p-3 rounded">
            <p className="font-satoshi text-[12px] text-terracotta tracking-tighter uppercase">
              Audit takeaway:
            </p>
            <p className="mt-1 font-mono text-lg leading-snug text-ink">{exp.takeaway}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
