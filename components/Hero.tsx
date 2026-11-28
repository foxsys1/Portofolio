"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Terminal,
} from "lucide-react";

type CommandKey = "ai-agents" | "frontend" | "chess-ml" | "hire";

interface TerminalTab {
  id: CommandKey;
  command: string;
  label: string;
  status: string;
}

const TERMINAL_TABS: TerminalTab[] = [
  { id: "ai-agents", command: "$ ai-agents", label: "Automation", status: "ACTIVE" },
  { id: "frontend", command: "$ frontend", label: "Web Systems", status: "SHIPPED" },
  { id: "chess-ml", command: "$ chess-ml", label: "Hold-out ML", status: "0.7491" },
  { id: "hire", command: "$ hire", label: "Availability", status: "OPEN" },
];

const PROOF_METRICS = [
  {
    value: "0.7491",
    label: "Chess Hold-out",
    sub: "vs 0.6337 Elo rule",
  },
  {
    value: "38,148",
    label: "Parsed Lichess Games",
    sub: "+ 3,799 dated test",
  },
  {
    value: "3",
    label: "Campus Platforms",
    sub: "FindIT!, KPU, GDGOC",
  },
];

const EMAIL = "simonandreas769@gmail.com";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<CommandKey>("ai-agents");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API unavailable
      setCopied(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] obsidian-grid">
      {/* Subtle obsidian top vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090B]/30 via-[#09090B]/65 to-[#09090B]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Pitch + Conversion */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6"
          >
            {/* Availability status pill */}
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#111115]/90 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="truncate font-mono text-[11px] font-medium tracking-wide text-[#FAFAFA] sm:text-xs">
                Available for Freelance &amp; Paid Internships
              </span>
            </div>

            {/* Primary Display Headline */}
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-[#FAFAFA] sm:text-5xl lg:text-[3.35rem]">
              Building resilient web systems{" "}
              <span className="text-[#F59E0B]">&amp;</span> autonomous AI workflows.
            </h1>

            {/* Sub-headline */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-[1.0625rem]">
              Information Engineering @ UGM. I ship production Next.js interfaces,
              multi-agent automation pipelines, and data-backed ML systems—ready to
              move fast from{" "}
              <span className="font-mono text-sm text-[#FAFAFA]">
                Yogyakarta (UTC+7)
              </span>
              .
            </p>

            {/* Action CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-all hover:bg-[#fbbf24] active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowDownRight className="h-4 w-4 stroke-[2.25]" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#111115] px-5 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#F59E0B]/40 hover:bg-[#16161C]"
              >
                <span>View Flagship Work</span>
              </a>

              <a
                href="https://github.com/foxsys1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3.5 py-2.5 font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/[0.08] hover:bg-[#111115] hover:text-[#FAFAFA]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#F59E0B]" />
              </a>
            </div>

            {/* Compact Proof Metrics Bar */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3 sm:gap-4">
              {PROOF_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-white/[0.06] bg-[#111115]/70 px-3.5 py-3"
                >
                  <p className="font-mono text-xl font-semibold tracking-tight text-[#FAFAFA] sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#A1A1AA]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#71717A]">
                    {metric.sub}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Systems Terminal + Ambient Sculpture Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-6"
          >
            {/* Outer architectural frame with subtle hero-systems.png ambient accent */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] p-2.5 shadow-2xl shadow-black/70 sm:p-3.5">
              {/* Ambient /assets/hero-systems.png masked into obsidian */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/hero-systems.png"
                  alt=""
                  className="h-full w-full scale-105 object-cover object-right opacity-25 brightness-[0.45] contrast-150 saturate-125"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#09090B] via-[#09090B]/85 to-[#09090B]/40" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-transparent to-[#09090B]/95" />
              </div>

              {/* Inner Systems Terminal Window */}
              <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0B0E]/92 backdrop-blur-md">
                {/* Terminal Title Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111115]/90 px-3.5 py-2.5 sm:px-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/70" />
                    <div className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      <Terminal className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span className="truncate">zsh — yazid-systems</span>
                    </div>
                  </div>
                  <span className="hidden font-mono text-[10px] uppercase tracking-wider text-[#71717A] sm:inline">
                    UTC+7 · YOGYAKARTA
                  </span>
                </div>

                {/* Clickable Command Tabs */}
                <div
                  role="tablist"
                  aria-label="Systems inspection commands"
                  className="flex flex-wrap gap-1.5 border-b border-white/[0.08] bg-[#0E0E12] px-3 py-2.5 sm:px-4"
                >
                  {TERMINAL_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                          isActive
                            ? "text-[#09090B]"
                            : "text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#FAFAFA]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-terminal-tab"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-md bg-[#F59E0B]"
                          />
                        )}
                        <span className="relative z-10 font-medium">
                          {tab.command}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Terminal Output */}
                <div className="min-h-[290px] p-4 font-mono text-xs leading-relaxed sm:min-h-[305px] sm:p-5 sm:text-[13px]">
                  <AnimatePresence mode="wait">
                    {activeTab === "ai-agents" && (
                      <motion.div
                        key="ai-agents"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-[#71717A]">
                          <span>$ inspect --stack ai-automation</span>
                          <span className="rounded border border-[#10B981]/30 bg-[#10B981]/10 px-1.5 py-0.5 text-[10px] text-[#10B981]">
                            ZERO-DOWNTIME
                          </span>
                        </div>

                        <div className="space-y-2 rounded-lg border border-white/[0.06] bg-[#111115]/90 p-3">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                            <span className="text-[#F59E0B]">INGRESS</span>
                            <span className="text-[#71717A]">→</span>
                            <span className="text-[#FAFAFA]">
                              Telegram / WhatsApp / Webhooks
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                            <span className="text-[#F59E0B]">ORCHESTRATION</span>
                            <span className="text-[#71717A]">→</span>
                            <span className="text-[#FAFAFA]">
                              n8n + Hermes Agent
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                            <span className="text-[#F59E0B]">ROUTING</span>
                            <span className="text-[#71717A]">→</span>
                            <span className="text-[#FAFAFA]">
                              9Router multi-provider fallback
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
                            <span className="text-[#F59E0B]">EXECUTION</span>
                            <span className="text-[#71717A]">→</span>
                            <span className="text-[#FAFAFA]">
                              Antigravity CLI · GitHub · Vercel
                            </span>
                          </div>
                        </div>

                        <p className="text-[#A1A1AA]">
                          <span className="text-[#10B981]">✓</span> Self-hosted via{" "}
                          <span className="text-[#FAFAFA]">Docker</span> &amp;{" "}
                          <span className="text-[#FAFAFA]">Tailscale</span> with
                          automatic quota failover and continuous webhook delivery.
                        </p>
                      </motion.div>
                    )}

                    {activeTab === "frontend" && (
                      <motion.div
                        key="frontend"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-[#71717A]">
                          <span>$ ls -la ./shipped-platforms</span>
                          <span className="rounded border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] text-[#F59E0B]">
                            PRODUCTION
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <div className="rounded-lg border border-white/[0.06] bg-[#111115]/90 p-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[#FAFAFA]">
                                FindIT! UGM
                              </span>
                              <span className="text-[11px] text-[#F59E0B]">
                                Team Lead · 2025–Now
                              </span>
                            </div>
                            <p className="mt-1 text-[#A1A1AA]">
                              Student services interface &amp; frontend code review
                              ownership.
                            </p>
                          </div>

                          <div className="rounded-lg border border-white/[0.06] bg-[#111115]/90 p-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-semibold text-[#FAFAFA]">
                                KPU KMTETI
                              </span>
                              <span className="text-[11px] text-[#F59E0B]">
                                Head of Frontend · 2024–25
                              </span>
                            </div>
                            <p className="mt-1 text-[#A1A1AA]">
                              Faculty election tooling built end-to-end from layout
                              to deploy.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
                          {["Next.js 16", "TypeScript", "Tailwind CSS", "React"].map(
                            (tech) => (
                              <span
                                key={tech}
                                className="rounded border border-white/[0.08] bg-[#16161C] px-2 py-0.5 text-[#FAFAFA]"
                              >
                                {tech}
                              </span>
                            )
                          )}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "chess-ml" && (
                      <motion.div
                        key="chess-ml"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-[#71717A]">
                          <span>$ cat chess_analysis/eval.log</span>
                          <span className="rounded border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-1.5 py-0.5 text-[10px] text-[#F59E0B]">
                            CATBOOST 0.7491
                          </span>
                        </div>

                        <div className="space-y-1.5 rounded-lg border border-white/[0.06] bg-[#111115]/90 p-3 text-[#A1A1AA]">
                          <p>
                            <span className="text-[#71717A]">source:</span> 20 GB
                            Lichess Apr 2017 stream (python-chess, move 20)
                          </p>
                          <p>
                            <span className="text-[#71717A]">split :</span>{" "}
                            <span className="text-[#FAFAFA]">38,148</span> train /{" "}
                            <span className="text-[#FAFAFA]">3,799</span>{" "}
                            chronological hold-out
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between text-[#FAFAFA]">
                            <span>CatBoost (engineered)</span>
                            <span className="font-semibold text-[#F59E0B]">
                              0.7491
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[#A1A1AA]">
                            <span>Ensemble baseline</span>
                            <span>0.7486</span>
                          </div>
                          <div className="flex items-center justify-between text-[#A1A1AA]">
                            <span>Elo rating rule (no ML)</span>
                            <span>0.6337</span>
                          </div>
                          <div className="flex items-center justify-between text-[#71717A]">
                            <span>Majority (always white)</span>
                            <span>0.5135</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === "hire" && (
                      <motion.div
                        key="hire"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 text-[#71717A]">
                          <span>$ whoami --availability</span>
                          <span className="rounded border border-[#10B981]/30 bg-[#10B981]/10 px-1.5 py-0.5 text-[10px] text-[#10B981]">
                            OPEN NOW
                          </span>
                        </div>

                        <div className="space-y-2 rounded-lg border border-white/[0.06] bg-[#111115]/90 p-3">
                          <p className="text-[#FAFAFA]">
                            <span className="text-[#F59E0B]">scope:</span>{" "}
                            Freelance AI automation, full-stack Next.js web apps,
                            paid engineering internships
                          </p>
                          <p className="text-[#A1A1AA]">
                            <span className="text-[#F59E0B]">reply:</span> Same-day
                            turnaround in Yogyakarta time (UTC+7)
                          </p>
                          <p className="break-all text-[#A1A1AA]">
                            <span className="text-[#F59E0B]">email:</span>{" "}
                            <span className="text-[#FAFAFA]">{EMAIL}</span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#16161C] px-3 py-1.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#F59E0B]/50"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#10B981]" />
                                <span className="text-[#10B981]">Copied Email</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#F59E0B]" />
                                <span>Copy Email</span>
                              </>
                            )}
                          </button>

                          <a
                            href={`mailto:${EMAIL}`}
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] px-3 py-1.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#fbbf24]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Send Email</span>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Terminal Footer Bar */}
                <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111115]/90 px-4 py-2 font-mono text-[10px] text-[#71717A]">
                  <span>
                    <span className="text-[#10B981]">●</span> system ready
                  </span>
                  <span>click command tabs to inspect</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
