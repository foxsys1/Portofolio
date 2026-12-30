"use client";

import { useState } from "react";
import { ArrowUpRight, ShieldCheck, AlertCircle } from "lucide-react";
import { ML_EXPERIMENTS, type MlExperiment } from "@/lib/data";

export default function MlBenchmarkBench() {
  const [activeId, setActiveId] = useState<MlExperiment["id"]>("chess");
  const exp = ML_EXPERIMENTS.find((e) => e.id === activeId) ?? ML_EXPERIMENTS[0];

  return (
    <div className="studio-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--sage)]">
            Measured ML · Zero-ML Baselines &amp; Failure Logs
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-[var(--ink)]">
            {exp.name}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--ink-subtle)]">{exp.dataset}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {ML_EXPERIMENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                item.id === activeId
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              }`}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Primary vs Zero-ML Baseline & Takeaway */}
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
              <span className="font-mono text-[11px] text-[var(--sage)]">{exp.primaryLabel}</span>
              <div className="mt-1 font-display text-3xl font-bold tabular-nums text-[var(--ink)]">
                {exp.primaryMetric}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
              <span className="font-mono text-[11px] text-[var(--ink-subtle)]">{exp.baselineLabel}</span>
              <div className="mt-1 font-display text-3xl font-bold tabular-nums text-[var(--ink-muted)]">
                {exp.baselineMetric}
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{exp.summary}</p>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[var(--sage)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{exp.validationBadge}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{exp.takeaway}</p>
          </div>

          <a
            href={exp.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            <span>Inspect notebook: {exp.repoLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Right: Bar Comparison + Failure Entries */}
        <div className="space-y-3.5 lg:col-span-7">
          {exp.findings.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                  {row.isFailure && <AlertCircle className="h-3.5 w-3.5 text-[var(--danger)]" />}
                  {row.label}
                </span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    row.isFailure ? "text-[var(--danger)]" : "text-[var(--gold)]"
                  }`}
                >
                  {row.value}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    row.isFailure ? "bg-[var(--danger)]" : "bg-[var(--sage)]"
                  }`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-[var(--ink-subtle)]">{row.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
