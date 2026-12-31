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
      className="rpg-frame-shelter overflow-hidden"
    >
      {/* Karma-Gold Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#09101A] bg-[#E6B83A] px-4 py-2.5 text-[#16120B]">
        <div className="flex items-center gap-2">
          <PixelIcon name="chart" size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">
            ML HOLDOUT BENCHMARK BENCH // ZERO-ML FLOORS
          </span>
        </div>
        <span className="border-2 border-[#09101A] bg-[#0F1820] px-2 py-0.5 text-[10px] font-bold text-[#34D5FF]">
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
            <p className="mt-1 text-xs font-bold text-[var(--ink-muted)]">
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
                  className={`rpg-btn px-3 py-2 text-[11px] ${
                    active ? "rpg-btn-cyan" : "rpg-btn-surface"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary + Failure Highlight Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y-2 border-dashed border-[var(--border-stone)]/45 py-3">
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
            className={`rpg-btn px-3 py-1.5 text-[11px] ${
              highlightFailures ? "rpg-btn-crimson" : "rpg-btn-gold"
            }`}
          >
            <PixelIcon name="warning" size={14} />
            <span>
              {highlightFailures ? "FAILURES HIGHLIGHTED" : "HIGHLIGHT FAILURES"}
            </span>
          </button>
        </div>

        {/* Benchmark Bars */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {exp.findings.map((row) => {
              const flagFailure = Boolean(row.isFailure && highlightFailures);
              const fillClass = flagFailure
                ? "bg-[#C9243C]"
                : row.pct >= 90
                  ? "bg-[#3EB489]"
                  : "bg-[#34D5FF]";

              return (
                <div
                  key={row.label}
                  className={`rpg-box p-3 ${
                    flagFailure
                      ? "border-[#C9243C] bg-[#FCE4E6] text-[#1D1917] dark:bg-[#3A161E] dark:text-[#EEF4F6]"
                      : "bg-[var(--surface-card)] text-[var(--ink)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      <PixelIcon
                        name={row.isFailure ? "warning" : "check"}
                        size={14}
                      />
                      <span>{row.label}</span>
                    </span>
                    <span className="border-2 border-[#09101A] bg-[#0F1820] px-2 py-0.5 text-[11px] text-[#E6B83A] tabular-nums">
                      {row.value}
                    </span>
                  </div>

                  <div className="mt-2 h-4 w-full border-2 border-[#09101A] bg-[#09101A]/85">
                    <div
                      className={`h-full border-r-2 border-[#09101A] transition-all duration-200 ${fillClass}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] ${
                      flagFailure
                        ? "font-bold text-[#6E101E] dark:text-[#FFD2D8]"
                        : "text-[var(--ink-muted)]"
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
              <div className="rpg-box border-[#09101A] bg-[#3EB489] p-3.5 text-[#09101A]">
                <p className="text-[10px] font-bold tracking-widest uppercase">
                  {exp.primaryLabel}
                </p>
                <p className="font-display mt-2 text-lg">{exp.primaryMetric}</p>
              </div>
              <div className="rpg-box border-[#09101A] bg-[#E6B83A] p-3.5 text-[#16120B]">
                <p className="text-[10px] font-bold tracking-widest uppercase">
                  {exp.baselineLabel}
                </p>
                <p className="font-display mt-2 text-lg">{exp.baselineMetric}</p>
              </div>
            </div>

            <div className="rpg-box border-[#09101A] bg-[#C86DF2] p-3.5 text-[#120B19]">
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
              className="rpg-btn rpg-btn-slate px-3.5 py-2.5 text-xs"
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
