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
      className="nb-card overflow-hidden bg-[var(--paper)]"
    >
      {/* Yellow Retro Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[var(--border)] bg-[#F8E71C] px-4 py-2.5 text-[#101010]">
        <div className="flex items-center gap-2">
          <PixelIcon name="chart" size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">
            ML HOLDOUT BENCHMARK BENCH // ZERO-ML FLOORS
          </span>
        </div>
        <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2 py-0.5 text-[10px] font-bold">
          {exp.validationBadge}
        </span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="ml-bench-heading"
              className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base"
            >
              {exp.name}
            </h2>
            <p className="mt-1 text-xs font-bold text-[var(--ink-muted)]">{exp.dataset}</p>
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
                  className={`nb-btn px-3 py-2 text-[11px] ${
                    active
                      ? "bg-[#4A90E2] text-white"
                      : "bg-[var(--paper)] text-[var(--ink)]"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary + Failure Highlight Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y-2 border-dashed border-[var(--border)]/35 py-3">
          <p className="max-w-2xl text-xs text-[var(--ink-muted)] sm:text-sm">
            {exp.summary}
          </p>
          <button
            type="button"
            onClick={() => {
              setHighlightFailures((prev) => !prev);
              sfx("click");
            }}
            aria-pressed={highlightFailures}
            className={`nb-btn px-3 py-1.5 text-[11px] ${
              highlightFailures
                ? "bg-[#FF554D] text-white"
                : "bg-[#FFFBE4] text-[#101010]"
            }`}
          >
            <PixelIcon name="warning" size={14} />
            <span>
              {highlightFailures ? "FAILURES HIGHLIGHTED" : "HIGHLIGHT FAILURES"}
            </span>
          </button>
        </div>

        {/* Comic Bar Chart */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {exp.findings.map((row) => {
              const flagFailure = Boolean(row.isFailure && highlightFailures);
              const fillClass = flagFailure
                ? "bg-[#FF554D]"
                : row.pct >= 90
                  ? "bg-[#50E3C2]"
                  : "bg-[#4A90E2]";

              return (
                <div
                  key={row.label}
                  className={`nb-box p-3 ${
                    flagFailure
                      ? "bg-[#FFE6E4] text-[#101010]"
                      : "bg-[var(--paper-alt)] text-[var(--ink)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      <PixelIcon name={row.isFailure ? "warning" : "check"} size={14} />
                      <span>{row.label}</span>
                    </span>
                    <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2 py-0.5 text-[11px] text-[#101010] tabular-nums">
                      {row.value}
                    </span>
                  </div>

                  <div className="mt-2 h-4 w-full border-2 border-[#101010] bg-[#FFFEFA]">
                    <div
                      className={`h-full border-r-2 border-[#101010] transition-all duration-200 ${fillClass}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] ${
                      flagFailure ? "font-bold text-[#101010]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {row.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <div className="nb-box bg-[#50E3C2] p-3.5 text-[#101010]">
                <p className="text-[10px] font-bold tracking-widest uppercase">
                  {exp.primaryLabel}
                </p>
                <p className="font-display mt-2 text-lg">{exp.primaryMetric}</p>
              </div>
              <div className="nb-box bg-[#FFFBE4] p-3.5 text-[#101010]">
                <p className="text-[10px] font-bold tracking-widest uppercase">
                  {exp.baselineLabel}
                </p>
                <p className="font-display mt-2 text-lg">{exp.baselineMetric}</p>
              </div>
            </div>

            <div className="nb-box bg-[#FF79C6] p-3.5 text-[#101010]">
              <p className="text-[10px] font-bold tracking-widest uppercase">
                AUDIT TAKEAWAY
              </p>
              <p className="mt-1.5 text-xs font-bold leading-relaxed">
                {exp.takeaway}
              </p>
            </div>

            <a
              href={exp.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => sfx("click")}
              className="nb-btn bg-[#334155] px-3.5 py-2.5 text-xs text-white"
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
