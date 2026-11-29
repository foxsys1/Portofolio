"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ML_EXPERIMENTS } from "@/lib/data";
import Reveal, { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";
import MarginDash from "@/components/svg/MarginDash";

export default function MlLabSection() {
  const [expandedId, setExpandedId] = useState<string | null>("ames");
  const prefersReducedMotion = useReducedMotion();

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="ml-lab"
      className="relative bg-[#F4EFE6] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#191613]/16 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl italic leading-none text-[#A85C33] sm:text-4xl">
                  02
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E6B1E]">
                  ML Lab · Benchmarks &amp; Ablations
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,58px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#191613]">
                Leak-free splits, honest baselines, documented failures.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[54ch] text-[17px] leading-[1.62] text-[#433C34]">
                Every model is measured against a simple non-ML or linear rule,
                with fold-safe feature transformations and failure modes kept in
                the notebook instead of swept away.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Sharp Editorial Lab Rows (3 MarginDashes: Chess, Ames, Titanic) */}
        <div className="mt-4 divide-y divide-[#191613]/16 border-b border-[#191613]/16">
          {ML_EXPERIMENTS.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <Reveal key={exp.id} delay={idx * 0.05}>
                <div className="transition-colors duration-[420ms] hover:bg-[#FBF7F0]/70">
                  <button
                    type="button"
                    onClick={() => toggleRow(exp.id)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-1 gap-4 py-6 text-left lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-7"
                  >
                    {/* Left Title + MarginDash */}
                    <div className="flex min-w-0 items-start gap-3.5 lg:col-span-5">
                      <MarginDash className="mt-2.5" />
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-serif text-base italic text-[#A85C33]">
                            {exp.index}
                          </span>
                          <h3 className="font-serif text-[clamp(22px,2vw,28px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#191613]">
                            {exp.name}
                          </h3>
                        </div>
                        <p className="mt-1.5 font-mono text-[12px] leading-[1.48] text-[#6B6257]">
                          {exp.dataset}
                        </p>
                      </div>
                    </div>

                    {/* Primary Deep Teal Proof Badge + Baseline Comparison */}
                    <div className="grid grid-cols-1 gap-3 pl-12 sm:grid-cols-2 lg:col-span-5 lg:pl-0">
                      <div className="inline-flex flex-col border border-[#17625B]/30 bg-[#D8E8E5]/55 px-3.5 py-2.5">
                        <span className="font-mono text-lg leading-none text-[#17625B] tabular-nums">
                          {exp.primaryMetric}
                        </span>
                        <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#17625B]">
                          {exp.primaryLabel}
                        </span>
                      </div>

                      <div className="inline-flex flex-col border border-[#191613]/14 bg-[#FBF7F0] px-3.5 py-2.5">
                        <span className="font-mono text-lg leading-none text-[#191613] tabular-nums">
                          vs {exp.baselineMetric}
                        </span>
                        <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B6257]">
                          {exp.baselineLabel}
                        </span>
                      </div>
                    </div>

                    {/* Expand Trigger */}
                    <div className="flex items-center justify-between pl-12 lg:col-span-2 lg:justify-end lg:pl-0">
                      <span className="inline-flex items-center gap-2 border border-[#191613]/18 bg-[#FBF7F0] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#191613]">
                        <span>{isOpen ? "Close Notes" : "Inspect"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-[#A85C33] transition-transform duration-[420ms] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Expandable Ablation & Failure-Mode Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                          ease: MOTION_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#191613]/12 bg-[#FBF7F0] px-5 py-6 sm:px-8 lg:pl-12">
                          <p className="max-w-[62ch] text-[16px] leading-[1.62] text-[#433C34]">
                            {exp.summary}
                          </p>

                          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                            {exp.findings.map((finding) => (
                              <div
                                key={finding.label}
                                className="border border-[#191613]/14 bg-[#F4EFE6] p-4"
                              >
                                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B6257]">
                                  {finding.label}
                                </span>
                                <span className="mt-1.5 block font-mono text-base text-[#17625B] tabular-nums">
                                  {finding.value}
                                </span>
                                <p className="mt-1.5 text-[14px] leading-[1.5] text-[#433C34]">
                                  {finding.note}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#191613]/12 pt-4 sm:flex-row sm:items-center">
                            <p className="max-w-[64ch] font-serif text-[16px] italic leading-[1.45] text-[#191613]">
                              <span className="mr-2 font-mono text-[11px] not-italic uppercase tracking-[0.14em] text-[#A85C33]">
                                Field Note:
                              </span>
                              {exp.takeaway}
                            </p>

                            <a
                              href={exp.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 border border-[#191613]/20 bg-[#F4EFE6] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#191613] transition-colors hover:border-[#A85C33] hover:text-[#A85C33]"
                            >
                              <span>{exp.repoLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
