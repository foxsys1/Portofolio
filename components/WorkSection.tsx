"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PIPELINE_NODES,
  WORK_PROJECTS,
  type WorkCategory,
} from "@/lib/data";
import Reveal, { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";
import SteleCorner from "@/components/svg/SteleCorner";

const FILTER_TABS: WorkCategory[] = [
  "All",
  "AI & Automation",
  "ML Systems",
  "Origin Platforms",
];

function SteleBrackets() {
  return (
    <>
      <SteleCorner position="tl" className="absolute left-2 top-2" />
      <SteleCorner position="tr" className="absolute right-2 top-2" />
      <SteleCorner position="bl" className="absolute bottom-2 left-2" />
      <SteleCorner position="br" className="absolute bottom-2 right-2" />
    </>
  );
}

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>("All");
  const [agentView, setAgentView] = useState<"overview" | "architecture">(
    "overview"
  );
  const [activeCampusId, setActiveCampusId] = useState<string>("findit");
  const prefersReducedMotion = useReducedMotion();

  const agentProject = WORK_PROJECTS.find((p) => p.id === "agent-stack")!;
  const chessProject = WORK_PROJECTS.find((p) => p.id === "chess-predictor")!;
  const campusProject = WORK_PROJECTS.find((p) => p.id === "campus-platforms")!;
  const koscheckProject = WORK_PROJECTS.find((p) => p.id === "koscheck-gdgoc")!;

  const showAgent =
    activeFilter === "All" || activeFilter === "AI & Automation";
  const showChess = activeFilter === "All" || activeFilter === "ML Systems";
  const showOrigin =
    activeFilter === "All" || activeFilter === "Origin Platforms";

  const selectedCampus =
    campusProject.subItems?.find((item) => item.id === activeCampusId) ??
    campusProject.subItems?.[0];

  return (
    <section
      id="work"
      className="relative overflow-x-clip bg-[#F6EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Chapter I Header + Flat Filter Tabs */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#191412]/16 pb-8 lg:flex-row lg:items-end">
            <div className="min-w-0 max-w-[660px]">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-[#BD383F] sm:text-[38px]">
                  I
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                  Chapter I · Flagship Systems &amp; Benchmarks
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(29px,3.3vw,46px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#191412]">
                Autonomous stacks built to run unattended and hold up under audit.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#191412]/12 pt-4 lg:border-t-0 lg:pt-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative cursor-pointer pb-2 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] transition-colors duration-[420ms] ${
                      isActive
                        ? "text-[#BD383F]"
                        : "text-[#625850] hover:text-[#191412]"
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-underline"
                        transition={{
                          duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                          ease: MOTION_EASE,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#191412]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 12-Col Stele Grid: Featured Talos Stack spans full width */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tile 01: Featured Autonomous AI Agent & Automation Stack (Full 12-col width) */}
          {showAgent && (
            <Reveal className="min-w-0 lg:col-span-12">
              <article className="stele-card relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
                <SteleBrackets />

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left 7 cols: Copy, interactive Overview/Architecture toggle, highlights */}
                  <div className="min-w-0 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#BD383F]">
                        {agentProject.numeral} · {agentProject.category} · Featured Stele
                      </p>

                      <div
                        role="tablist"
                        aria-label="Autonomous agent stack view"
                        className="inline-flex border border-[#191412]/20 bg-[#F6EFE4]"
                      >
                        {(["overview", "architecture"] as const).map((mode) => {
                          const active = agentView === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setAgentView(mode)}
                              className={`cursor-pointer px-3.5 py-1.5 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.11em] transition-colors ${
                                active
                                  ? "bg-[#191412] text-[#FBF7F0]"
                                  : "text-[#3B322C] hover:text-[#BD383F]"
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#191412]">
                      {agentProject.title}
                    </h3>

                    <div className="mt-4">
                      <AnimatePresence mode="wait">
                        {agentView === "overview" ? (
                          <motion.div
                            key="overview"
                            initial={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : 8,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : -6,
                            }}
                            transition={{
                              duration: prefersReducedMotion
                                ? 0
                                : MOTION_DURATION,
                              ease: MOTION_EASE,
                            }}
                            className="space-y-5"
                          >
                            <p className="max-w-[58ch] text-[16px] leading-[1.62] text-[#3B322C] sm:text-[17px]">
                              {agentProject.summary}
                            </p>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {agentProject.highlights.map((item) => (
                                <div
                                  key={item.label}
                                  className="border border-[#191412]/16 bg-[#F6EFE4] px-4 py-3"
                                >
                                  <span className="block font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                                    {item.label}
                                  </span>
                                  <span className="mt-1 block font-mono text-[13px] leading-[1.4] text-[#191412]">
                                    {item.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="architecture"
                            initial={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : 8,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                              opacity: 0,
                              y: prefersReducedMotion ? 0 : -6,
                            }}
                            transition={{
                              duration: prefersReducedMotion
                                ? 0
                                : MOTION_DURATION,
                              ease: MOTION_EASE,
                            }}
                            className="space-y-2.5"
                          >
                            {PIPELINE_NODES.map((node) => (
                              <div
                                key={node.id}
                                className="flex flex-col justify-between gap-1 border border-[#191412]/16 bg-[#F6EFE4] px-4 py-2.5 sm:flex-row sm:items-center"
                              >
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span className="font-mono text-[11px] text-[#BD383F]">
                                    {node.roman}
                                  </span>
                                  <span className="font-mono text-[13px] text-[#191412]">
                                    {node.title}
                                  </span>
                                </div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51]">
                                  {node.stage}
                                </span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right 5 cols: Talos Cut-Paper Art Plate with sibling caption below */}
                  <div className="min-w-0 lg:col-span-5">
                    <figure className="border border-[#191412]/20 bg-[#F6EFE4]">
                      <Image
                        src={agentProject.image!.src}
                        alt={agentProject.image!.alt}
                        width={1024}
                        height={1024}
                        className="block aspect-square w-full object-cover"
                      />
                      <figcaption className="border-t border-[#191412]/16 bg-[#191412] px-4 py-3 text-[#F6EFE4]">
                        <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#D58E1A]">
                          {agentProject.image!.plateLabel}
                        </p>
                        <p className="mt-1 font-sans text-[13px] leading-[1.45] text-[#BEB3A3]">
                          {agentProject.image!.caption}
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#191412]/16 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {agentProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#191412]/16 bg-[#EAE0D0] px-2.5 py-1 font-mono text-[11px] text-[#191412]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#pipeline"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.11em] text-[#BD383F] transition-colors hover:text-[#99262D]"
                  >
                    <span>Inspect Fates Thread Pipeline</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </article>
            </Reveal>
          )}

          {/* Tile 02: Chess Move Predictor (Full 12-col ML Stele with Athena plate + hold-out bars) */}
          {showChess && (
            <Reveal delay={0.05} className="min-w-0 lg:col-span-12">
              <article className="stele-card relative flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
                <SteleBrackets />

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left 5 cols: Athena Chess Art Plate with sibling caption */}
                  <div className="min-w-0 lg:col-span-5">
                    <figure className="border border-[#191412]/20 bg-[#F6EFE4]">
                      <Image
                        src={chessProject.image!.src}
                        alt={chessProject.image!.alt}
                        width={1024}
                        height={1024}
                        className="block aspect-square w-full object-cover"
                      />
                      <figcaption className="border-t border-[#191412]/16 bg-[#EAE0D0] px-4 py-3">
                        <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#2B5B51]">
                          {chessProject.image!.plateLabel}
                        </p>
                        <p className="mt-1 font-sans text-[13px] leading-[1.45] text-[#3B322C]">
                          {chessProject.image!.caption}
                        </p>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Right 7 cols: Narrative + Chronological Hold-out Bars */}
                  <div className="min-w-0 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#2B5B51]">
                        {chessProject.numeral} · {chessProject.category}
                      </p>

                      {chessProject.repoUrl && (
                        <a
                          href={chessProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#3B322C] transition-colors hover:text-[#BD383F]"
                        >
                          <span>{chessProject.repoLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(22px,2.2vw,30px)] font-bold leading-[1.14] tracking-[-0.02em] text-[#191412]">
                      {chessProject.title}
                    </h3>

                    <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.62] text-[#3B322C]">
                      {chessProject.summary}
                    </p>

                    {/* Chronological Hold-out Comparison Bars */}
                    {chessProject.chessBars && (
                      <div className="mt-6 border border-[#191412]/16 bg-[#F6EFE4] p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                          <span>Chronological Hold-out Accuracy</span>
                          <span>38,148 Train / 3,799 Test</span>
                        </div>

                        <div className="mt-4 space-y-3">
                          {chessProject.chessBars.map((bar, idx) => (
                            <div key={bar.name} className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2 font-mono text-[12px] tabular-nums">
                                <span
                                  className={
                                    bar.best
                                      ? "font-medium text-[#191412]"
                                      : "text-[#3B322C]"
                                  }
                                >
                                  {bar.name}
                                </span>
                                <span
                                  className={
                                    bar.best
                                      ? "font-medium text-[#2B5B51]"
                                      : "text-[#625850]"
                                  }
                                >
                                  {bar.score}
                                </span>
                              </div>
                              <div className="h-2.5 w-full bg-[#EAE0D0]">
                                <motion.div
                                  initial={{
                                    width: prefersReducedMotion
                                      ? `${bar.pct}%`
                                      : 0,
                                  }}
                                  whileInView={{ width: `${bar.pct}%` }}
                                  viewport={{ once: true, amount: 0.35 }}
                                  transition={{
                                    duration: prefersReducedMotion
                                      ? 0
                                      : MOTION_DURATION,
                                    delay: prefersReducedMotion
                                      ? 0
                                      : idx * 0.06,
                                    ease: MOTION_EASE,
                                  }}
                                  className={`h-full ${
                                    bar.best
                                      ? "bg-[#3D6C61]"
                                      : "bg-[#191412]/28"
                                  }`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#191412]/16 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {chessProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#191412]/16 bg-[#EAE0D0] px-2.5 py-1 font-mono text-[11px] text-[#191412]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#ml-lab"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51] transition-colors hover:text-[#BD383F]"
                  >
                    <span>Read Full Benchmark Ledger</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </article>
            </Reveal>
          )}

          {/* Tile 03: FindIT! UGM & KPU KMTETI Platforms (6/12 origin-story stele) */}
          {showOrigin && (
            <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
              <article className="stele-card relative flex h-full flex-col justify-between p-6 sm:p-8">
                <SteleBrackets />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                      {campusProject.numeral} · {campusProject.category}
                    </span>
                    <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                      Origin Story · UGM
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#191412]">
                    {campusProject.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#3B322C]">
                    {campusProject.summary}
                  </p>

                  {/* Interactive Platform Switcher */}
                  <div
                    role="tablist"
                    aria-label="Campus platform case studies"
                    className="mt-5 grid grid-cols-2 border border-[#191412]/20 bg-[#F6EFE4]"
                  >
                    {campusProject.subItems?.map((item) => {
                      const active = activeCampusId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCampusId(item.id)}
                          className={`cursor-pointer px-3 py-2 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.1em] transition-colors ${
                            active
                              ? "bg-[#191412] text-[#FBF7F0]"
                              : "text-[#3B322C] hover:text-[#BD383F]"
                          }`}
                        >
                          {item.title}
                        </button>
                      );
                    })}
                  </div>

                  {selectedCampus && (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedCampus.id}
                        initial={{
                          opacity: 0,
                          y: prefersReducedMotion ? 0 : 6,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{
                          opacity: 0,
                          y: prefersReducedMotion ? 0 : -4,
                        }}
                        transition={{
                          duration: prefersReducedMotion
                            ? 0
                            : MOTION_DURATION,
                          ease: MOTION_EASE,
                        }}
                        className="mt-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em]">
                          <span className="text-[#BD383F]">
                            {selectedCampus.roleOrScope}
                          </span>
                          <span className="text-[#625850]">
                            {selectedCampus.period}
                          </span>
                        </div>

                        <p className="mt-2 text-[15px] leading-[1.6] text-[#3B322C]">
                          {selectedCampus.detail}
                        </p>

                        {selectedCampus.metrics && (
                          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {selectedCampus.metrics.map((m) => (
                              <div
                                key={m.k}
                                className="border border-[#191412]/16 bg-[#F6EFE4] p-3"
                              >
                                <span className="block font-mono text-[11px] uppercase tracking-[0.11em] text-[#625850]">
                                  {m.k}
                                </span>
                                <span className="mt-1 block font-mono text-[12px] text-[#191412]">
                                  {m.v}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#191412]/16 pt-4">
                  {campusProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191412]/16 bg-[#EAE0D0] px-2.5 py-1 font-mono text-[11px] text-[#191412]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )}

          {/* Tile 04: KosCheck & GDGOC UGM API (6/12 origin-story stele) */}
          {showOrigin && (
            <Reveal delay={0.12} className="min-w-0 lg:col-span-6">
              <article className="stele-card relative flex h-full flex-col justify-between p-6 sm:p-8">
                <SteleBrackets />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                      {koscheckProject.numeral} · {koscheckProject.category}
                    </span>

                    {koscheckProject.repoUrl && (
                      <a
                        href={koscheckProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#3B322C] transition-colors hover:text-[#BD383F]"
                      >
                        <span>{koscheckProject.repoLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                        />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#191412]">
                    {koscheckProject.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#3B322C]">
                    {koscheckProject.summary}
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {koscheckProject.subItems?.map((sub) => (
                      <div
                        key={sub.id}
                        className="border border-[#191412]/16 bg-[#F6EFE4] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-[18px] font-bold text-[#191412]">
                            {sub.title}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#BD383F]">
                            {sub.roleOrScope}
                          </span>
                        </div>
                        <p className="mt-2 text-[15px] leading-[1.58] text-[#3B322C]">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#191412]/16 pt-4">
                  {koscheckProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191412]/16 bg-[#EAE0D0] px-2.5 py-1 font-mono text-[11px] text-[#191412]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
