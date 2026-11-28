"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";

type FilterCategory = "All" | "AI & Automation" | "Frontend & Web" | "ML Systems";

const FILTER_TABS: FilterCategory[] = [
  "All",
  "AI & Automation",
  "Frontend & Web",
  "ML Systems",
];

const AGENT_PIPELINE_NODES = [
  {
    step: "01",
    label: "Telegram / Webhooks",
    detail: "Event ingress & messaging commands",
    accent: false,
  },
  {
    step: "02",
    label: "n8n + Hermes Agent",
    detail: "Stateful workflow & agent orchestration",
    accent: true,
  },
  {
    step: "03",
    label: "9Router Fallback",
    detail: "Multi-provider LLM failover routing",
    accent: true,
  },
  {
    step: "04",
    label: "Antigravity CLI / GitHub / Vercel",
    detail: "Code execution, commits & production deploys",
    accent: false,
  },
];

const CHESS_BARS = [
  { name: "CatBoost (Engineered)", score: 0.7491, pct: 95, highlight: true },
  { name: "Ensemble", score: 0.7486, pct: 94.5, highlight: false },
  { name: "Elo Rating Rule", score: 0.6337, pct: 74, highlight: false },
  { name: "Majority (White)", score: 0.5135, pct: 54, highlight: false },
];

const CAMPUS_PLATFORMS = [
  {
    id: "findit",
    name: "FindIT! UGM",
    role: "Frontend & Team Lead",
    period: "2025 – Present",
    summary:
      "Production student services interface for UGM's flagship IT event. Own architecture decisions, UI consistency, and frontend code review.",
    metrics: [
      { k: "Scope", v: "Student Services UI" },
      { k: "Ownership", v: "PR & Code Review" },
    ],
  },
  {
    id: "kpu",
    name: "KPU KMTETI",
    role: "Head of Frontend",
    period: "2024 – 2025",
    summary:
      "Faculty-wide student election tooling engineered end-to-end—from initial layout systems and voter flows to production deployment.",
    metrics: [
      { k: "Scope", v: "Faculty Election Web" },
      { k: "Delivery", v: "Layout to Deploy" },
    ],
  },
] as const;

export default function WorkBento() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [agentView, setAgentView] = useState<"overview" | "architecture">("overview");
  const [activePlatform, setActivePlatform] = useState<"findit" | "kpu">("findit");

  const showAi = activeFilter === "All" || activeFilter === "AI & Automation";
  const showFrontend = activeFilter === "All" || activeFilter === "Frontend & Web";
  const showMl = activeFilter === "All" || activeFilter === "ML Systems";

  const selectedPlatform =
    CAMPUS_PLATFORMS.find((p) => p.id === activePlatform) ?? CAMPUS_PLATFORMS[0];

  return (
    <section id="work" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F59E0B]">
              01 / Flagship Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
              Production systems &amp; verified benchmarks.
            </h2>
          </div>

          {/* Filter tabs with layoutId active indicator */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111115] p-1"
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
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "text-[#09090B]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F59E0B]"
                    />
                  )}
                  <span className="relative z-10 font-medium">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Featured AI Agent & Automation Stack */}
          <AnimatePresence mode="popLayout">
            {showAi && (
              <motion.article
                key="card-ai"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`obsidian-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-7 ${
                  activeFilter === "All" ? "lg:col-span-8" : "lg:col-span-12"
                }`}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                  {/* Card Left Content */}
                  <div className="flex min-w-0 flex-col justify-between md:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F59E0B]">
                          <Workflow className="h-3 w-3" />
                          AI &amp; Automation · Featured
                        </span>

                        {/* Overview vs Architecture interactive toggle */}
                        <div
                          role="tablist"
                          aria-label="AI Stack view mode"
                          className="inline-flex rounded-lg border border-white/[0.08] bg-[#09090B] p-0.5"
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
                                className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] capitalize transition-colors ${
                                  active
                                    ? "text-[#09090B]"
                                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="agent-view-toggle"
                                    transition={{
                                      type: "spring",
                                      stiffness: 450,
                                      damping: 32,
                                    }}
                                    className="absolute inset-0 rounded-md bg-[#FAFAFA]"
                                  />
                                )}
                                <span className="relative z-10 font-medium">
                                  {mode}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-[1.65rem]">
                        Autonomous AI Agent &amp; Automation Stack
                      </h3>

                      <div className="mt-3 min-h-[144px]">
                        <AnimatePresence mode="wait">
                          {agentView === "overview" ? (
                            <motion.div
                              key="overview"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-3 text-sm leading-relaxed text-[#A1A1AA]"
                            >
                              <p>
                                Self-hosted multi-agent infrastructure connecting
                                Telegram and WhatsApp triggers to autonomous coding,
                                monitoring, and deployment pipelines—built to run
                                continuously with zero manual babysitting.
                              </p>
                              <div className="grid grid-cols-2 gap-2.5 pt-1">
                                <div className="rounded-lg border border-white/[0.06] bg-[#16161C]/80 px-3 py-2">
                                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                                    Resilience
                                  </span>
                                  <span className="mt-0.5 block font-mono text-xs text-[#FAFAFA]">
                                    9Router Failover
                                  </span>
                                </div>
                                <div className="rounded-lg border border-white/[0.06] bg-[#16161C]/80 px-3 py-2">
                                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                                    Mesh Infra
                                  </span>
                                  <span className="mt-0.5 block font-mono text-xs text-[#FAFAFA]">
                                    Docker + Tailscale
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="architecture"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="space-y-2"
                            >
                              {AGENT_PIPELINE_NODES.map((node, idx) => (
                                <div key={node.step} className="flex flex-col">
                                  <div
                                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 ${
                                      node.accent
                                        ? "border-[#F59E0B]/30 bg-[#F59E0B]/[0.06]"
                                        : "border-white/[0.07] bg-[#16161C]/90"
                                    }`}
                                  >
                                    <div className="flex min-w-0 items-center gap-2.5">
                                      <span className="font-mono text-[10px] font-semibold text-[#F59E0B]">
                                        {node.step}
                                      </span>
                                      <span className="truncate font-mono text-xs font-medium text-[#FAFAFA]">
                                        {node.label}
                                      </span>
                                    </div>
                                    <span className="hidden shrink-0 font-mono text-[10px] text-[#71717A] sm:inline">
                                      {node.detail}
                                    </span>
                                  </div>
                                  {idx < AGENT_PIPELINE_NODES.length - 1 && (
                                    <div className="ml-4 h-2 w-px bg-[#F59E0B]/35" />
                                  )}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Stack Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                      {["n8n", "Python", "TypeScript", "9Router", "Docker", "Tailscale"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                          >
                            {tag}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* Card Right Visual */}
                  <div className="md:col-span-5">
                    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/assets/agent-stack.png"
                        alt="Autonomous AI agent hardware and fiber routing module"
                        className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#09090B]/80 px-2.5 py-1.5 backdrop-blur-sm">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#FAFAFA]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                          HERMES + 9ROUTER
                        </span>
                        <span className="font-mono text-[10px] text-[#F59E0B]">
                          LIVE PIPELINE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            )}

            {/* 2. FindIT! UGM & KPU KMTETI Platforms */}
            {showFrontend && (
              <motion.article
                key="card-campus"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`obsidian-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                  activeFilter === "All" ? "lg:col-span-4" : "lg:col-span-6"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                      <Globe className="h-3 w-3 text-[#F59E0B]" />
                      Frontend &amp; Web
                    </span>
                    <span className="font-mono text-[11px] text-[#71717A]">
                      UGM Production
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-2xl">
                    FindIT! UGM &amp; KPU KMTETI Platforms
                  </h3>

                  {/* Interactive Platform Switcher */}
                  <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-lg border border-white/[0.08] bg-[#09090B] p-1">
                    {CAMPUS_PLATFORMS.map((platform) => {
                      const active = activePlatform === platform.id;
                      return (
                        <button
                          key={platform.id}
                          type="button"
                          onClick={() => setActivePlatform(platform.id)}
                          className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                            active
                              ? "bg-[#16161C] font-semibold text-[#F59E0B] ring-1 ring-[#F59E0B]/30"
                              : "text-[#71717A] hover:text-[#FAFAFA]"
                          }`}
                        >
                          {platform.name}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedPlatform.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="mt-4"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[#F59E0B]">{selectedPlatform.role}</span>
                        <span className="text-[#71717A]">{selectedPlatform.period}</span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {selectedPlatform.summary}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {selectedPlatform.metrics.map((m) => (
                          <div
                            key={m.k}
                            className="rounded-lg border border-white/[0.06] bg-[#16161C]/80 p-2.5"
                          >
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                              {m.k}
                            </span>
                            <span className="mt-0.5 block font-mono text-xs text-[#FAFAFA]">
                              {m.v}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                  {["Next.js", "TypeScript", "Tailwind"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            )}

            {/* 3. Chess Move Predictor */}
            {showMl && (
              <motion.article
                key="card-chess"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`obsidian-card group flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-7 ${
                  activeFilter === "All" ? "lg:col-span-7" : "lg:col-span-12"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                      <Cpu className="h-3 w-3 text-[#F59E0B]" />
                      ML Systems
                    </span>

                    <a
                      href="https://github.com/foxsys1/chess_analysis"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#F59E0B]"
                    >
                      <span>foxsys1/chess_analysis</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-7">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[#FAFAFA]">
                        Chess Move Predictor
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        Streamed the 20 GB Lichess April 2017 archive via{" "}
                        <code className="rounded bg-[#16161C] px-1.5 py-0.5 font-mono text-xs text-[#FAFAFA]">
                          python-chess
                        </code>{" "}
                        at move 20 positions. Scored on{" "}
                        <span className="font-mono text-[#FAFAFA]">38,148</span>{" "}
                        training games and a{" "}
                        <span className="font-mono text-[#FAFAFA]">3,799</span>{" "}
                        chronological hold-out split.
                      </p>
                    </div>

                    <div className="sm:col-span-5">
                      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/assets/chess-board.png"
                          alt="Obsidian chess king backlit in amber"
                          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>

                  {/* Animated Horizontal Accuracy Comparison Bars */}
                  <div className="mt-6 space-y-3 rounded-xl border border-white/[0.06] bg-[#0B0B0E] p-4">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                      <span>Chronological Hold-out Accuracy</span>
                      <span>5-Fold / Dated Split</span>
                    </div>

                    <div className="space-y-2.5">
                      {CHESS_BARS.map((bar, index) => (
                        <div key={bar.name} className="space-y-1">
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span
                              className={
                                bar.highlight
                                  ? "font-semibold text-[#FAFAFA]"
                                  : "text-[#A1A1AA]"
                              }
                            >
                              {bar.name}
                            </span>
                            <span
                              className={
                                bar.highlight
                                  ? "font-semibold text-[#F59E0B]"
                                  : "text-[#A1A1AA]"
                              }
                            >
                              {bar.score.toFixed(4)}
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#16161C]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${bar.pct}%` }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{
                                duration: 0.7,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`h-full rounded-full ${
                                bar.highlight
                                  ? "bg-[#F59E0B]"
                                  : "bg-white/25"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                  {["Python", "CatBoost", "python-chess", "Scikit-learn", "20 GB Stream"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </motion.article>
            )}

            {/* 4. KosCheck & GDGOC UGM API */}
            {showFrontend && (
              <motion.article
                key="card-koscheck"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`obsidian-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                  activeFilter === "All" ? "lg:col-span-5" : "lg:col-span-6"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
                      <Layers className="h-3 w-3 text-[#F59E0B]" />
                      Frontend &amp; Web
                    </span>
                    <a
                      href="https://github.com/foxsys1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#F59E0B]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-2xl">
                    KosCheck &amp; GDGOC UGM API
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    Community-built student products and backend services shipped
                    through GDGOC UGM study cases—pairing mobile/web clients with
                    deployed REST APIs.
                  </p>

                  {/* Structured deliverables list */}
                  <div className="mt-5 space-y-2.5">
                    <a
                      href="https://github.com/foxsys1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/item flex items-start justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#16161C]/75 p-3.5 transition-colors hover:border-[#F59E0B]/35"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                          <span className="font-mono text-xs font-semibold text-[#FAFAFA]">
                            KosCheck
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          Boarding-house checker for students built with Flutter
                          paired with a dedicated backend API.
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A] transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-[#F59E0B]" />
                    </a>

                    <a
                      href="https://github.com/foxsys1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/item flex items-start justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#16161C]/75 p-3.5 transition-colors hover:border-[#F59E0B]/35"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Server className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                          <span className="font-mono text-xs font-semibold text-[#FAFAFA]">
                            GDGOC UGM API &amp; Storefront
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          Community study-case backend API plus an e-commerce
                          storefront engineered for clean state &amp; checkout flows.
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A] transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-[#F59E0B]" />
                    </a>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {["Flutter", "REST API", "TypeScript", "E-Commerce"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-[#16161C] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <GitBranch className="h-3.5 w-3.5 text-[#71717A]" />
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
