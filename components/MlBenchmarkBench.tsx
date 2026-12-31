"use client";

import { useState } from "react";
import { ML_EXPERIMENTS } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

export default function MlBenchmarkBench() {
  const { sfx } = useTheme();
  const [activeId, setActiveId] = useState<"chess" | "ames" | "titanic">("chess");
  const [highlightFailures, setHighlightFailures] = useState(true);

  const exp = ML_EXPERIMENTS.find((e) => e.id === activeId) ?? ML_EXPERIMENTS[0];

  return (
    <section
      aria-labelledby="ml-bench-heading"
      className="rw-panel-concrete overflow-hidden"
    >
      {/* Uniform Industrial Header */}
      <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <PixelIcon name="chart" size={16} />
          <span className="font-rpg text-xs font-bold tracking-wider uppercase">
            ML HOLDOUT BENCHMARK BENCH {"//"} ZERO-ML FLOORS
          </span>
        </div>
        <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-rain)]">
          {exp.validationBadge}
        </span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="ml-bench-heading"
              className="font-display text-2xl leading-none text-[var(--text-primary)] sm:text-3xl"
            >
              {exp.name}
            </h2>
            <p className="mt-1 text-xs font-bold text-[var(--text-secondary)]">
              {exp.dataset}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ML_EXPERIMENTS.map((item) => {
              const active = item.id === exp.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    sfx("toggle");
                  }}
                  aria-pressed={active}
                  className={`rw-btn px-3 py-2 text-[11px] ${
                    active ? "rw-btn-active" : "rw-btn-stone"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary + Failure Highlight Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-dashed border-[var(--border-muted)] py-3">
          <p className="max-w-2xl text-xs text-[var(--text-secondary)] sm:text-sm">
            {exp.summary}
          </p>
          <button
            type="button"
            onClick={() => {
              setHighlightFailures((prev) => !prev);
              sfx("click");
            }}
            aria-pressed={highlightFailures}
            className={`rw-btn px-3 py-1.5 text-[11px] ${
              highlightFailures ? "rw-btn-rust" : "rw-btn-stone"
            }`}
          >
            <PixelIcon name="warning" size={14} />
            <span>
              {highlightFailures ? "FAILURES HIGHLIGHTED" : "HIGHLIGHT FAILURES"}
            </span>
          </button>
        </div>

        {/* Grooved Kenney Benchmark Bars */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {exp.findings.map((row) => {
              const flagFailure = Boolean(row.isFailure && highlightFailures);
              const fillClass = flagFailure
                ? "rw-bar-fill-rust"
                : row.pct >= 90
                  ? "rw-bar-fill-moss"
                  : "rw-bar-fill-rain";

              return (
                <div
                  key={row.label}
                  className={`rw-panel-recessed p-3 ${
                    flagFailure ? "ring-1 ring-[var(--accent-rust)]" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span
                      className={`flex items-center gap-1.5 ${
                        flagFailure
                          ? "text-[var(--accent-rust-text)]"
                          : "text-[var(--text-primary)]"
                      }`}
                    >
                      <PixelIcon
                        name={row.isFailure ? "warning" : "check"}
                        size={14}
                      />
                      <span>{row.label}</span>
                    </span>
                    <span className="rw-slot px-2 py-0.5 text-[11px] text-[var(--accent-ochre)] tabular-nums">
                      {row.value}
                    </span>
                  </div>

                  <div className="rw-bar-housing mt-2" aria-hidden="true">
                    <div
                      className={`${fillClass} transition-all duration-200`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                    {row.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <div className="rw-panel-recessed p-3.5">
                <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
                  {exp.primaryLabel}
                </p>
                <p className="font-display mt-2 text-3xl leading-none text-[var(--accent-moss)]">
                  {exp.primaryMetric}
                </p>
              </div>
              <div className="rw-panel-recessed p-3.5">
                <p className="text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
                  {exp.baselineLabel}
                </p>
                <p className="font-display mt-2 text-3xl leading-none text-[var(--accent-ochre)]">
                  {exp.baselineMetric}
                </p>
              </div>
            </div>

            <div className="rw-panel-recessed flex-1 p-3.5">
              <p className="text-[10px] font-bold tracking-widest text-[var(--accent-rain)] uppercase">
                AUDIT TAKEAWAY
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                {exp.takeaway}
              </p>
            </div>

            <a
              href={exp.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx("click")}
              className="rw-btn rw-btn-stone mt-auto px-3.5 py-2.5 text-xs"
            >
              <PixelIcon name="github" size={15} />
              <span>{exp.repoLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
