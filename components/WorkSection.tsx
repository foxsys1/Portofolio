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
import MarginDash from "@/components/svg/MarginDash";
import RegistrationMark from "@/components/svg/RegistrationMark";

const FILTER_TABS: WorkCategory[] = [
  "All",
  "AI & Automation",
  "ML Systems",
  "Web Platforms",
];

function TileCorners() {
  return (
    <>
      <RegistrationMark className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 text-[#191613]" />
      <RegistrationMark className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 text-[#191613]" />
      <RegistrationMark className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-[#191613]" />
      <RegistrationMark className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 text-[#191613]" />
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
  const showWeb = activeFilter === "All" || activeFilter === "Web Platforms";

  const selectedCampus =
    campusProject.subItems?.find((item) => item.id === activeCampusId) ??
    campusProject.subItems?.[0];

  return (
    <section
      id="work"
      className="relative bg-[#F4EFE6] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header + Flat Category Tabs */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#191613]/16 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl italic leading-none text-[#A85C33] sm:text-4xl">
                  01
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E6B1E]">
                  Flagship Work · Production &amp; Benchmarks
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,58px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#191613]">
                Systems built to run unattended and hold up under audit.
              </h2>
            </div>

            {/* Flat editorial tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#191613]/12 pt-4 lg:border-t-0 lg:pt-0"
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
                    className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-[420ms] ${
                      isActive
                        ? "text-[#A85C33]"
                        : "text-[#6B6257] hover:text-[#191613]"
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
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A85C33]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 3-Track Sharp 0px-Radius Bento Grid (Featured 2-col + 3 Supporting Tiles) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. Featured Autonomous AI Agent & Automation Stack (Spans 2 of 3 cols = 8/12 on All) */}
          {showAgent && (
            <Reveal
              className={
                activeFilter === "All" ? "lg:col-span-8" : "lg:col-span-12"
              }
            >
              <article className="editorial-tile relative flex h-full flex-col justify-between p-6 sm:p-8">
                <TileCorners />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                  {/* Left Editorial & Interactive Details */}
                  <div className="min-w-0 md:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <MarginDash />
                        <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#A85C33]">
                          {agentProject.index} · {agentProject.category} ·
                          Featured
                        </span>
                      </div>

                      {/* Overview vs Architecture Toggle */}
                      <div
                        role="tablist"
                        aria-label="Autonomous agent stack view"
                        className="inline-flex border border-[#191613]/18 bg-[#F4EFE6]"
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
                              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors ${
                                active
                                  ? "bg-[#191613] text-[#FBF7F0]"
                                  : "text-[#433C34] hover:text-[#A85C33]"
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(22px,2.2vw,30px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#191613]">
                      {agentProject.title}
                    </h3>

                    <div className="mt-3.5 min-h-[164px]">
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
                            className="space-y-4"
                          >
                            <p className="text-[16px] leading-[1.6] text-[#433C34]">
                              {agentProject.summary}
                            </p>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {agentProject.highlights.map((item) => (
                                <div
                                  key={item.label}
                                  className="border border-[#191613]/14 bg-[#F4EFE6] px-3.5 py-2.5"
                                >
                                  <span className="block font-mono text-[11px] uppercase tracking-[0.13em] text-[#6B6257]">
                                    {item.label}
                                  </span>
                                  <span className="mt-1 block font-mono text-xs text-[#191613]">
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
                            className="space-y-2"
                          >
                            {PIPELINE_NODES.map((node) => (
                              <div
                                key={node.id}
                                className="flex flex-col justify-between gap-1 border border-[#191613]/14 bg-[#F4EFE6] px-3.5 py-2 sm:flex-row sm:items-center"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="font-mono text-[11px] text-[#A85C33]">
                                    {node.step}
                                  </span>
                                  <span className="font-mono text-xs text-[#191613]">
                                    {node.title}
                                  </span>
                                </div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#17625B]">
                                  {node.stage}
                                </span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right Visual Plate (equal outer padding via parent article p-6 sm:p-8) */}
                  <div className="min-w-0 md:col-span-5">
                    <div className="relative overflow-hidden border border-[#191613]/20 bg-[#17140F]">
                      <Image
                        src={agentProject.image!.src}
                        alt={agentProject.image!.alt}
                        width={1024}
                        height={1024}
                        className="aspect-[4/3] w-full object-cover md:aspect-[4/4]"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#EDE6D8]/16 bg-[#17140F] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#EDE6D8]">
                        <span className="flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-[#3BA398]"
                          />
                          HERMES + 9ROUTER
                        </span>
                        <span className="text-[#D4A753]">DOCKER + TAILSCALE</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#191613]/14 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {agentProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#191613]/16 bg-[#EAE3D6] px-2.5 py-1 font-mono text-[11px] text-[#3B342D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#pipeline"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-[#A85C33] transition-colors hover:text-[#8F4B26]"
                  >
                    <span>Inspect Live Schematic</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </article>
            </Reveal>
          )}

          {/* 2. Supporting Tile 1: FindIT! UGM & KPU KMTETI Platforms (Row 1 right 4/12 on All) */}
          {showWeb && (
            <Reveal
              delay={0.05}
              className={
                activeFilter === "All" ? "lg:col-span-4" : "lg:col-span-6"
              }
            >
              <article className="editorial-tile relative flex h-full flex-col justify-between p-6 sm:p-8">
                <TileCorners />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <MarginDash />
                      <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#6B6257]">
                        {campusProject.index} · {campusProject.category}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#6B6257]">
                      UGM Production
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[clamp(21px,1.9vw,26px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#191613]">
                    {campusProject.title}
                  </h3>

                  {/* Interactive Platform Switcher */}
                  <div
                    role="tablist"
                    aria-label="Campus platform case studies"
                    className="mt-4 grid grid-cols-2 border border-[#191613]/18 bg-[#F4EFE6]"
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
                          className={`px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors ${
                            active
                              ? "bg-[#191613] text-[#FBF7F0]"
                              : "text-[#433C34] hover:text-[#A85C33]"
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
                          duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                          ease: MOTION_EASE,
                        }}
                        className="mt-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.11em]">
                          <span className="text-[#A85C33]">
                            {selectedCampus.roleOrScope}
                          </span>
                          <span className="text-[#6B6257]">
                            {selectedCampus.period}
                          </span>
                        </div>

                        <p className="mt-2.5 text-[15px] leading-[1.58] text-[#433C34]">
                          {selectedCampus.detail}
                        </p>

                        {selectedCampus.metrics && (
                          <div className="mt-4 grid grid-cols-2 gap-2.5">
                            {selectedCampus.metrics.map((m) => (
                              <div
                                key={m.k}
                                className="border border-[#191613]/14 bg-[#F4EFE6] p-3"
                              >
                                <span className="block font-mono text-[11px] uppercase tracking-[0.11em] text-[#6B6257]">
                                  {m.k}
                                </span>
                                <span className="mt-1 block font-mono text-xs text-[#191613]">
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

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#191613]/14 pt-4">
                  {campusProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191613]/16 bg-[#EAE3D6] px-2.5 py-1 font-mono text-[11px] text-[#3B342D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )}

          {/* 3. Supporting Tile 2: Chess Move Predictor (Row 2 left 7/12 on All) */}
          {showChess && (
            <Reveal
              delay={0.08}
              className={
                activeFilter === "All" ? "lg:col-span-7" : "lg:col-span-12"
              }
            >
              <article className="editorial-tile relative flex h-full flex-col justify-between p-6 sm:p-8">
                <TileCorners />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MarginDash />
                      <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#17625B]">
                        {chessProject.index} · {chessProject.category}
                      </span>
                    </div>

                    {chessProject.repoUrl && (
                      <a
                        href={chessProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#433C34] transition-colors hover:text-[#A85C33]"
                      >
                        <span>{chessProject.repoLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start">
                    <div className="sm:col-span-7">
                      <h3 className="font-serif text-[clamp(22px,2vw,28px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#191613]">
                        {chessProject.title}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.6] text-[#433C34]">
                        {chessProject.summary}
                      </p>
                    </div>

                    <div className="sm:col-span-5">
                      <div className="overflow-hidden border border-[#191613]/18 bg-[#17140F]">
                        <Image
                          src={chessProject.image!.src}
                          alt={chessProject.image!.alt}
                          width={1024}
                          height={768}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Chronological Hold-out Comparison Bars */}
                  {chessProject.chessBars && (
                    <div className="mt-6 border border-[#191613]/14 bg-[#F4EFE6] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B6257]">
                        <span>Chronological Hold-out Accuracy</span>
                        <span>38,148 Train / 3,799 Test</span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {chessProject.chessBars.map((bar, idx) => (
                          <div key={bar.name} className="space-y-1.5">
                            <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                              <span
                                className={
                                  bar.best
                                    ? "text-[#191613]"
                                    : "text-[#433C34]"
                                }
                              >
                                {bar.name}
                              </span>
                              <span
                                className={
                                  bar.best
                                    ? "text-[#17625B]"
                                    : "text-[#6B6257]"
                                }
                              >
                                {bar.score}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden bg-[#EAE3D6]">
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
                                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                                  ease: MOTION_EASE,
                                }}
                                className={`h-full ${
                                  bar.best ? "bg-[#17625B]" : "bg-[#191613]/30"
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#191613]/14 pt-4">
                  {chessProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191613]/16 bg-[#EAE3D6] px-2.5 py-1 font-mono text-[11px] text-[#3B342D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          )}

          {/* 4. Supporting Tile 3: KosCheck & GDGOC UGM API (Row 2 right 5/12 on All) */}
          {showWeb && (
            <Reveal
              delay={0.12}
              className={
                activeFilter === "All" ? "lg:col-span-5" : "lg:col-span-6"
              }
            >
              <article className="editorial-tile relative flex h-full flex-col justify-between p-6 sm:p-8">
                <TileCorners />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MarginDash />
                      <span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#6B6257]">
                        {koscheckProject.index} · {koscheckProject.category}
                      </span>
                    </div>

                    {koscheckProject.repoUrl && (
                      <a
                        href={koscheckProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#433C34] transition-colors hover:text-[#A85C33]"
                      >
                        <span>{koscheckProject.repoLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-5 font-serif text-[clamp(22px,2vw,28px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#191613]">
                    {koscheckProject.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#433C34]">
                    {koscheckProject.summary}
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {koscheckProject.subItems?.map((sub) => (
                      <div
                        key={sub.id}
                        className="border border-[#191613]/14 bg-[#F4EFE6] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-serif text-lg font-medium text-[#191613]">
                            {sub.title}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#A85C33]">
                            {sub.roleOrScope}
                          </span>
                        </div>
                        <p className="mt-2 text-[15px] leading-[1.56] text-[#433C34]">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#191613]/14 pt-4">
                  {koscheckProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191613]/16 bg-[#EAE3D6] px-2.5 py-1 font-mono text-[11px] text-[#3B342D]"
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
