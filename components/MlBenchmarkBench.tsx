"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { ML_EXPERIMENTS } from "@/lib/data";
import OracleScaleDiorama from "@/components/dioramas/OracleScaleDiorama";

export default function MlBenchmarkBench() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const experiment = ML_EXPERIMENTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? ML_EXPERIMENTS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === ML_EXPERIMENTS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="space-y-6">
      {/* Segmented Experiment Switcher + Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-bark)] pb-4">
        <div
          role="tablist"
          aria-label="ML Benchmark Experiments"
          className="flex flex-wrap gap-2"
        >
          {ML_EXPERIMENTS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-[10px] border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent-laurel)] bg-[var(--accent-laurel)] text-[var(--on-laurel)]"
                    : "border-[var(--border-bark)] bg-[var(--surface-plaque)] text-[var(--ink-secondary)] hover:bg-[var(--surface-vellum)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous experiment"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className="tabular-nums px-1 text-xs font-semibold text-[var(--ink-secondary)]">
            {activeIndex + 1} / {ML_EXPERIMENTS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next experiment"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)]"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Single Active Benchmark Plaque (Strict Equal-Height Two-Column Split) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={experiment.id}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="plaque p-6 sm:p-8"
        >
          <div
            data-equal-row="lab-benchmark"
            className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
          >
            {/* Left Column: Narrative + Hairline Ledger Rows (Zero nested card clutter) */}
            <div className="flex h-full min-w-0 flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
                    Experiment {experiment.numeral} · Audited Benchmark
                  </span>
                  <a
                    href={experiment.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-kraft)]"
                  >
                    <span>{experiment.repoLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-[30px]">
                  {experiment.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-[var(--ink-subtle)]">
                  {experiment.dataset}
                </p>

                <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {experiment.summary}
                </p>
              </div>

              <div className="mt-6 divide-y divide-[var(--border-bark)] border-y border-[var(--border-bark)]">
                {experiment.findings.map((finding) => (
                  <div
                    key={finding.label}
                    className={`py-3.5 ${
                      finding.isFailure
                        ? "bg-[var(--accent-terracotta-soft)]/35 px-3 -mx-3 rounded-[8px]"
                        : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--ink-primary)]">
                        {finding.label}
                      </span>
                      <span
                        className={`tabular-nums text-sm font-bold ${
                          finding.isFailure
                            ? "text-[var(--accent-terracotta)]"
                            : "text-[var(--accent-laurel)]"
                        }`}
                      >
                        {finding.value}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-vellum)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${finding.pct}%` }}
                        transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
                        className={`h-full rounded-full ${
                          finding.isFailure
                            ? "bg-[var(--accent-terracotta)]"
                            : "bg-[var(--accent-laurel)]"
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[var(--ink-secondary)]">
                      {finding.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Oracle Stage + Flex-Stretched Lesson Box Locking Bottom Edge Flush */}
            <div className="flex h-full min-w-0 flex-col justify-between gap-4 lg:col-span-5">
              <OracleScaleDiorama experiment={experiment} />

              <div className="flex flex-1 flex-col justify-between rounded-[14px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] p-5">
                <div>
                  <span className="text-xs font-bold text-[var(--accent-bronze)]">
                    Oracle&apos;s Lesson
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {experiment.takeaway}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-bark)] pt-3 text-xs font-semibold text-[var(--accent-laurel)]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{experiment.validationBadge}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
