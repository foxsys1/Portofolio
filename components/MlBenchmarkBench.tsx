"use client";

import { useState } from "react";
import { ML_EXPERIMENTS } from "@/lib/data";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

export default function MlBenchmarkBench() {
  const [activeId, setActiveId] = useState<"chess" | "ames" | "titanic">("chess");
  const { triggerSfx } = useCrt();

  const exp = ML_EXPERIMENTS.find((e) => e.id === activeId) ?? ML_EXPERIMENTS[0];

  return (
    <section aria-labelledby="ml-bench-heading" className="pixel-box p-4 sm:p-6">
      <div className="flex flex-col gap-4 border-b-2 border-[var(--border-strong)] pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-pixel-ui text-xs text-[var(--accent)]">
            $ bench --audit --zero-ml
          </p>
          <h2
            id="ml-bench-heading"
            className="font-pixel-display mt-2 text-base leading-relaxed text-[var(--ink)] sm:text-lg"
          >
            MEASURED ML BENCHMARKS
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
            Every tabular experiment is audited against deterministic zero-ML baselines with strict
            split hygiene and honest failure logging.
          </p>
        </div>

        {/* Stepped RPG Experiment Tabs */}
        <div role="tablist" aria-label="ML Benchmark experiments" className="flex flex-wrap gap-2">
          {ML_EXPERIMENTS.map((item) => {
            const active = item.id === exp.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveId(item.id);
                  triggerSfx("select");
                }}
                className={`pixel-btn !min-h-[42px] text-xs ${
                  active ? "pixel-btn-primary" : ""
                }`}
              >
                {active ? `▶ ${item.shortLabel}` : item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Equal-Height 2-Column Readout */}
      <div data-equal-row="ml-bench" className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Summary & Primary Readouts */}
        <div className="pixel-box-dark flex h-full flex-col justify-between p-4 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 border-2 border-[var(--accent)] bg-[var(--bg)] px-2.5 py-1">
              <PixelIcon name="shield" size={16} />
              <span className="font-pixel-ui text-[12px] text-[var(--accent)]">
                {exp.validationBadge}
              </span>
            </div>

            <h3 className="mt-3 font-pixel-ui text-sm text-[var(--ink)]">{exp.name}</h3>
            <p className="mt-1 font-pixel-term text-lg text-[var(--gold)]">{exp.dataset}</p>
            <p className="mt-3 text-sm text-[var(--ink-muted)]">{exp.summary}</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border-2 border-[var(--accent)] bg-[var(--bg)] p-3">
                <p className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">
                  {exp.primaryLabel}
                </p>
                <p className="font-pixel-display crt-glow-text mt-2 text-lg text-[var(--accent)]">
                  {exp.primaryMetric}
                </p>
              </div>
              <div className="border-2 border-[var(--border-strong)] bg-[var(--bg)] p-3">
                <p className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">
                  {exp.baselineLabel}
                </p>
                <p className="font-pixel-display mt-2 text-lg text-[var(--ink)]">
                  {exp.baselineMetric}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t-2 border-[var(--border-strong)] pt-3">
            <a
              href={exp.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => triggerSfx("select")}
              className="pixel-btn w-full justify-between text-xs"
            >
              <span className="flex items-center gap-2">
                <PixelIcon name="github" size={16} />
                <span>{exp.repoLabel}</span>
              </span>
              <PixelIcon name="arrow-up-right" size={16} />
            </a>
          </div>
        </div>

        {/* Right Segmented Pixel Bars & Takeaway */}
        <div className="pixel-box-dark flex h-full flex-col justify-between p-4 lg:col-span-7">
          <div className="space-y-4">
            <p className="font-pixel-ui text-xs text-[var(--ink-muted)]">
              BENCHMARK LADDER &amp; HONEST FAILURE LOG
            </p>
            {exp.findings.map((row) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-pixel-ui text-xs text-[var(--ink)]">
                    <PixelIcon name={row.isFailure ? "alert" : "check"} size={16} />
                    <span>{row.label}</span>
                  </span>
                  <span
                    className={`font-pixel-term text-xl ${
                      row.isFailure ? "text-[var(--warm)]" : "text-[var(--accent)]"
                    }`}
                  >
                    {row.value}
                  </span>
                </div>

                <div className="pixel-bar-track" aria-hidden="true">
                  <div
                    className={row.isFailure ? "pixel-bar-fill-warm" : "pixel-bar-fill"}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <p className="text-xs text-[var(--ink-muted)]">{row.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 border-2 border-[var(--border-strong)] bg-[var(--bg)] p-3">
            <p className="font-pixel-ui text-[12px] text-[var(--gold-bright)]">AUDIT TAKEAWAY:</p>
            <p className="mt-1 font-pixel-term text-lg leading-snug text-[var(--ink)]">
              {exp.takeaway}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
