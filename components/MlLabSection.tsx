"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ML_EXPERIMENTS } from "@/lib/data";
import Reveal, { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";

export default function MlLabSection() {
  const [expandedId, setExpandedId] = useState<string | null>("chess");
  const prefersReducedMotion = useReducedMotion();

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="ml-lab"
      className="relative overflow-x-clip bg-[#F6EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Chapter III Header paired with the Delphic Oracle Cut-Paper Plate */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-[#191412]/16 pb-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-[#BD383F] sm:text-[38px]">
                  III
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                  Chapter III · Delphic Oracle ML Lab
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(29px,3.3vw,46px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#191412]">
                Leak-free splits, honest baselines, documented failures.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.62] text-[#3B322C] sm:text-[17px]">
                Every tabular study is weighed against a zero-ML or linear
                baseline, with fold-safe feature transformations and failure
                modes kept on the record instead of hidden.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="border border-[#191412]/16 bg-[#FBF7F0] px-4 py-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51]">
                    Chess Hold-out
                  </span>
                  <span className="mt-1 block font-mono text-[20px] leading-none text-[#191412] tabular-nums">
                    0.7491
                  </span>
                </div>
                <div className="border border-[#191412]/16 bg-[#FBF7F0] px-4 py-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51]">
                    Ames 5-Fold CV
                  </span>
                  <span className="mt-1 block font-mono text-[20px] leading-none text-[#191412] tabular-nums">
                    0.1135
                  </span>
                </div>
                <div className="border border-[#191412]/16 bg-[#FBF7F0] px-4 py-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51]">
                    Titanic CV
                  </span>
                  <span className="mt-1 block font-mono text-[20px] leading-none text-[#191412] tabular-nums">
                    0.841
                  </span>
                </div>
              </div>
            </div>

            {/* Oracle Balance Plate (zero overlay; caption sits cleanly below) */}
            <div className="min-w-0 lg:col-span-5">
              <figure className="mx-auto w-full max-w-[400px] border border-[#191412]/20 bg-[#FBF7F0] lg:ml-auto lg:mr-0">
                <Image
                  src="/assets/greek-oracle-ml.png"
                  alt="Cut-paper Greek temple arch framing a golden balance scale weighing terracotta and Aegean teal data blocks beneath eclipse medallions and olive leaves"
                  width={1024}
                  height={1024}
                  className="block aspect-square w-full object-cover"
                />
                <figcaption className="border-t border-[#191412]/16 bg-[#EAE0D0] px-4 py-3">
                  <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                    PLATE III · ORACLE BENCHMARK SCALES
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-[1.45] text-[#3B322C]">
                    Measuring engineered tabular signal against zero-ML rules and documented model collapses.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>

        {/* Three Verified Benchmark Ledgers (Chess, Ames, Titanic) */}
        <div className="mt-4 divide-y divide-[#191412]/16 border-b border-[#191412]/16">
          {ML_EXPERIMENTS.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <Reveal key={exp.id} delay={idx * 0.05}>
                <div className="transition-colors duration-[420ms] hover:bg-[#FBF7F0]/75">
                  <button
                    type="button"
                    onClick={() => toggleRow(exp.id)}
                    aria-expanded={isOpen}
                    className="grid w-full cursor-pointer grid-cols-1 gap-4 py-6 text-left lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-7"
                  >
                    {/* Ledger Title */}
                    <div className="min-w-0 lg:col-span-5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[12px] uppercase tracking-[0.11em] text-[#BD383F]">
                          {exp.numeral}
                        </span>
                        <h3 className="font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#191412]">
                          {exp.name}
                        </h3>
                      </div>
                      <p className="mt-1.5 font-mono text-[12px] leading-[1.45] text-[#625850]">
                        {exp.dataset}
                      </p>
                    </div>

                    {/* Verified Aegean Metric + Baseline Comparison */}
                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                      <div className="inline-flex flex-col border border-[#2B5B51]/30 bg-[#D8E8E4] px-3.5 py-2.5">
                        <span className="font-mono text-[18px] leading-none text-[#2B5B51] tabular-nums">
                          {exp.primaryMetric}
                        </span>
                        <span className="mt-1 font-mono text-[11px] uppercase leading-[1.3] tracking-[0.11em] text-[#2B5B51]">
                          {exp.primaryLabel}
                        </span>
                      </div>

                      <div className="inline-flex flex-col border border-[#191412]/16 bg-[#FBF7F0] px-3.5 py-2.5">
                        <span className="font-mono text-[18px] leading-none text-[#191412] tabular-nums">
                          vs {exp.baselineMetric}
                        </span>
                        <span className="mt-1 font-mono text-[11px] uppercase leading-[1.3] tracking-[0.11em] text-[#625850]">
                          {exp.baselineLabel}
                        </span>
                      </div>
                    </div>

                    {/* Expand Trigger */}
                    <div className="flex items-center lg:col-span-2 lg:justify-end">
                      <span className="inline-flex items-center gap-2 border border-[#191412]/20 bg-[#FBF7F0] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] text-[#191412]">
                        <span>{isOpen ? "Close Notes" : "Inspect"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-[#BD383F] transition-transform duration-[420ms] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Expandable Ablation & Failure-Mode Ledger */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                          ease: MOTION_EASE,
                        }}
                        className="border-t border-[#191412]/14 bg-[#FBF7F0] px-5 py-6 sm:px-8"
                      >
                        <p className="max-w-[64ch] text-[16px] leading-[1.62] text-[#3B322C]">
                          {exp.summary}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                          {exp.findings.map((finding) => (
                            <div
                              key={finding.label}
                              className="min-w-0 border border-[#191412]/16 bg-[#F6EFE4] p-4"
                            >
                              <span className="block font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                                {finding.label}
                              </span>
                              <span className="mt-1.5 block font-mono text-[16px] text-[#2B5B51] tabular-nums">
                                {finding.value}
                              </span>
                              <p className="mt-1.5 text-[14px] leading-[1.52] text-[#3B322C]">
                                {finding.note}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#191412]/14 pt-4 sm:flex-row sm:items-center">
                          <p className="max-w-[64ch] text-[15px] leading-[1.55] text-[#191412]">
                            <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[#BD383F]">
                              Field Note:
                            </span>
                            {exp.takeaway}
                          </p>

                          <a
                            href={exp.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1.5 border border-[#191412]/20 bg-[#F6EFE4] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[#191412] transition-colors hover:border-[#BD383F] hover:text-[#BD383F]"
                          >
                            <span>{exp.repoLabel}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              strokeWidth={1.75}
                            />
                          </a>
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
