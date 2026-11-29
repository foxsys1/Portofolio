"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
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
      {/* Segmented Experiment Switcher + Prev/Next Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--accent-aegean)] text-[var(--on-aegean)] shadow-[var(--shadow-card)]"
                    : "bg-[var(--surface-paper)] text-[var(--ink-secondary)] hover:bg-[var(--surface-paper-deep)] hover:text-[var(--ink-primary)]"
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
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-paper)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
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
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-paper)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Single Active Benchmark Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={experiment.id}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="rounded-3xl bg-[var(--surface-paper-high)] p-6 shadow-[var(--shadow-card)] sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Narrative + Findings */}
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
                  Experiment {experiment.numeral} · Audited Benchmark
                </span>
                <a
                  href={experiment.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-paper)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
                >
                  <span>{experiment.repoLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-[30px]">
                {experiment.name}
              </h3>

              <p className="mt-1 text-sm font-medium text-[var(--ink-subtle)]">
                {experiment.dataset}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {experiment.summary}
              </p>

              {/* Findings Progress Bars */}
              <div className="mt-6 space-y-4">
                {experiment.findings.map((finding) => (
                  <div
                    key={finding.label}
                    className={`rounded-2xl p-4 ${
                      finding.isFailure
                        ? "bg-[var(--accent-terracotta-soft)]/60"
                        : "bg-[var(--surface-paper)]"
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
                            : "text-[var(--accent-aegean)]"
                        }`}
                      >
                        {finding.value}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-paper-deep)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${finding.pct}%` }}
                        transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
                        className={`h-full rounded-full ${
                          finding.isFailure
                            ? "bg-[var(--accent-terracotta)]"
                            : "bg-[var(--accent-aegean)]"
                        }`}
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {finding.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Animated Oracle Balance Scale + Takeaway */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <OracleScaleDiorama experiment={experiment} />

              <div className="rounded-2xl bg-[var(--accent-bronze-soft)] p-5 text-[var(--on-bronze-soft)]">
                <p className="text-[13px] font-bold">Oracle&apos;s Lesson</p>
                <p className="mt-1.5 text-sm leading-relaxed">
                  {experiment.takeaway}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
