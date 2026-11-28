"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, FlaskConical } from "lucide-react";

interface ExperimentEntry {
  id: string;
  name: string;
  dataset: string;
  primaryMetric: string;
  primaryLabel: string;
  baselineMetric: string;
  baselineLabel: string;
  summary: string;
  repoUrl: string;
  repoLabel: string;
  findings: { label: string; value: string; note: string }[];
  takeaway: string;
}

const EXPERIMENTS: ExperimentEntry[] = [
  {
    id: "ames",
    name: "Ames Housing Regression",
    dataset: "1,459 predictions · 5-fold CV",
    primaryMetric: "0.1135",
    primaryLabel: "CatBoost RMSLE",
    baselineMetric: "0.1182",
    baselineLabel: "Ridge RMSLE",
    summary:
      "Eight regressors evaluated on identical engineered features via 5-fold cross-validation—contrasting CatBoost & Ridge against regularized linear collapse.",
    repoUrl: "https://github.com/foxsys1/ames_housing_dataset",
    repoLabel: "foxsys1/ames_housing_dataset",
    findings: [
      {
        label: "CatBoost Regressor",
        value: "0.1135 RMSLE",
        note: "Best 5-fold CV across 8 tuned models",
      },
      {
        label: "Ridge Baseline",
        value: "0.1182 RMSLE",
        note: "Strong linear benchmark close behind",
      },
      {
        label: "Lasso & ElasticNet",
        value: "0.3993 RMSLE",
        note: "Collapsed to log-target std dev (predicting the mean)",
      },
    ],
    takeaway:
      "Recording failure modes matters: Lasso and ElasticNet hitting 0.3993 revealed full shrinkage to the mean log price under the search grid.",
  },
  {
    id: "titanic",
    name: "Titanic Survival Baseline",
    dataset: "891 rows · 5-fold CV",
    primaryMetric: "0.841",
    primaryLabel: "5-Fold Accuracy",
    baselineMetric: "0.773",
    baselineLabel: "Gender + Class Rule",
    summary:
      "Disciplined incremental ablation ladder measuring six feature blocks against a simple zero-ML rule so every point of gain is verified.",
    repoUrl: "https://github.com/foxsys1/titanic_dataset",
    repoLabel: "foxsys1/titanic_dataset",
    findings: [
      {
        label: "Full Pipeline (CatBoost)",
        value: "0.841 acc",
        note: "Includes smoothed in-pipeline ticket survival rate",
      },
      {
        label: "Deck Extraction Variant",
        value: "0.835 acc",
        note: "Dropped from 0.839—kept out after ablation",
      },
      {
        label: "Gender + Class Rule",
        value: "0.773 acc",
        note: "Honest non-ML rule benchmark",
      },
    ],
    takeaway:
      "Fitting the smoothed ticket survival rate strictly inside each CV fold prevented validation leakage while beating naive feature additions like cabin deck.",
  },
];

export default function MlArchive() {
  const [expandedId, setExpandedId] = useState<string | null>("ames");

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="ml-lab" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F59E0B]">
              03 / ML Lab &amp; Archive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
              Disciplined tabular benchmarks.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Supporting machine learning studies focused on leak-free validation,
            honest rule baselines, and inspecting failure cases.
          </p>
        </div>

        {/* Structured Collapsible Lab Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115]">
          {/* Table Header (desktop) */}
          <div className="hidden grid-cols-12 gap-4 border-b border-white/[0.08] bg-[#16161C]/70 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-[#71717A] md:grid">
            <div className="col-span-5">Experiment</div>
            <div className="col-span-2">Best Score</div>
            <div className="col-span-3">Baseline Comparison</div>
            <div className="col-span-2 text-right">Details</div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {EXPERIMENTS.map((exp) => {
              const isOpen = expandedId === exp.id;
              return (
                <div key={exp.id} className="transition-colors hover:bg-[#16161C]/40">
                  <button
                    type="button"
                    onClick={() => toggleRow(exp.id)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-1 gap-3 px-4 py-4 text-left sm:px-6 sm:py-5 md:grid-cols-12 md:items-center md:gap-4"
                  >
                    {/* Experiment Name */}
                    <div className="min-w-0 md:col-span-5">
                      <div className="flex items-center gap-2.5">
                        <FlaskConical className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                        <span className="font-display text-base font-bold text-[#FAFAFA] sm:text-lg">
                          {exp.name}
                        </span>
                      </div>
                      <p className="mt-1 pl-6 font-mono text-[11px] text-[#71717A]">
                        {exp.dataset}
                      </p>
                    </div>

                    {/* Metrics row on mobile / cols on desktop */}
                    <div className="grid grid-cols-2 gap-3 pl-6 md:col-span-5 md:grid-cols-5 md:items-center md:gap-4 md:pl-0">
                      <div className="md:col-span-2">
                        <span className="block font-mono text-base font-semibold text-[#F59E0B]">
                          {exp.primaryMetric}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                          {exp.primaryLabel}
                        </span>
                      </div>

                      <div className="md:col-span-3">
                        <span className="block font-mono text-sm font-medium text-[#FAFAFA]">
                          vs {exp.baselineMetric}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                          {exp.baselineLabel}
                        </span>
                      </div>
                    </div>

                    {/* Expand Trigger */}
                    <div className="flex items-center justify-between pl-6 md:col-span-2 md:justify-end md:pl-0">
                      <span className="font-mono text-xs text-[#A1A1AA] md:hidden">
                        {isOpen ? "Hide breakdown" : "Inspect breakdown"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                        <span className="hidden md:inline">
                          {isOpen ? "Close" : "Inspect"}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-[#F59E0B] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Collapsible Breakdown */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] bg-[#0B0B0E] px-4 py-5 sm:px-6">
                          <p className="max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
                            {exp.summary}
                          </p>

                          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {exp.findings.map((item) => (
                              <div
                                key={item.label}
                                className="rounded-xl border border-white/[0.07] bg-[#111115] p-3.5"
                              >
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                                  {item.label}
                                </span>
                                <span className="mt-1 block font-mono text-sm font-semibold text-[#FAFAFA]">
                                  {item.value}
                                </span>
                                <span className="mt-1 block text-xs leading-snug text-[#A1A1AA]">
                                  {item.note}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-4 sm:flex-row sm:items-center">
                            <p className="text-xs leading-relaxed text-[#A1A1AA]">
                              <span className="font-mono font-semibold text-[#F59E0B]">
                                NOTE:
                              </span>{" "}
                              {exp.takeaway}
                            </p>

                            <a
                              href={exp.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:text-[#F59E0B]"
                            >
                              <span>{exp.repoLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
