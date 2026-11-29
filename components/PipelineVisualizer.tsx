"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RefreshCw } from "lucide-react";
import { PIPELINE_NODES, type PipelineNode } from "@/lib/data";

function getToneClasses(tone: PipelineNode["tone"], isActive: boolean) {
  if (tone === "terracotta") {
    return {
      dot: "bg-[var(--accent-terracotta)]",
      label: "text-[var(--accent-terracotta)]",
      card: isActive
        ? "bg-[var(--surface-paper-high)] ring-2 ring-[var(--accent-terracotta)]"
        : "bg-[var(--surface-paper)] hover:bg-[var(--surface-paper-high)]",
      pill: "bg-[var(--accent-terracotta-soft)] text-[var(--on-terracotta-soft)]",
    };
  }
  if (tone === "aegean") {
    return {
      dot: "bg-[var(--accent-aegean)]",
      label: "text-[var(--accent-aegean)]",
      card: isActive
        ? "bg-[var(--surface-paper-high)] ring-2 ring-[var(--accent-aegean)]"
        : "bg-[var(--surface-paper)] hover:bg-[var(--surface-paper-high)]",
      pill: "bg-[var(--accent-aegean-soft)] text-[var(--on-aegean-soft)]",
    };
  }
  return {
    dot: "bg-[var(--accent-bronze)]",
    label: "text-[var(--accent-bronze)]",
    card: isActive
      ? "bg-[var(--surface-paper-high)] ring-2 ring-[var(--accent-bronze)]"
      : "bg-[var(--surface-paper)] hover:bg-[var(--surface-paper-high)]",
    pill: "bg-[var(--accent-bronze-soft)] text-[var(--on-bronze-soft)]",
  };
}

export default function PipelineVisualizer() {
  const [selectedId, setSelectedId] = useState<string>(PIPELINE_NODES[1].id);
  const prefersReducedMotion = useReducedMotion();

  const activeNode =
    PIPELINE_NODES.find((node) => node.id === selectedId) ?? PIPELINE_NODES[0];
  const activeTone = getToneClasses(activeNode.tone, true);

  return (
    <div className="space-y-5">
      {/* 4-Stage Overflow-Proof Semantic Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PIPELINE_NODES.map((node, index) => {
          const isActive = node.id === activeNode.id;
          const tone = getToneClasses(node.tone, isActive);

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isActive}
              className={`group flex min-w-0 cursor-pointer flex-col justify-between rounded-2xl p-5 text-left shadow-[var(--shadow-card)] transition-all duration-200 ${tone.card}`}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[13px] font-semibold ${tone.label}`}>
                    {node.stageLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${tone.dot} ${
                      isActive ? "scale-125" : "opacity-75"
                    } transition-transform`}
                  />
                </div>

                <h3 className="mt-2.5 flex items-center gap-1.5 text-base font-bold leading-snug text-[var(--ink-primary)]">
                  <span className="min-w-0 break-words">{node.title}</span>
                  {index < PIPELINE_NODES.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-[var(--ink-subtle)] lg:inline-block"
                      aria-hidden="true"
                    />
                  )}
                </h3>
              </div>

              {/* Wrapping Tonal Tool Pills — Overflow Impossible */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {node.tools.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${tone.pill}`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Failover Return Track Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--accent-aegean-soft)] px-4 py-3 text-sm text-[var(--on-aegean-soft)]">
        <div className="flex min-w-0 items-center gap-2.5">
          <motion.span
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="inline-flex shrink-0"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </motion.span>
          <span className="font-semibold">
            Quota hit at Stage 03? Automatic failover rotates LLM providers and loops cleanly back to Stage 02 Orchestration.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSelectedId("failover")}
          className="shrink-0 cursor-pointer rounded-full bg-[var(--surface-paper-high)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper)]"
        >
          Inspect Failover
        </button>
      </div>

      {/* Stage Inspector Panel */}
      <div className="rounded-3xl bg-[var(--surface-paper-high)] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[13px] font-semibold ${activeTone.label}`}>
                  {activeNode.stageLabel}
                </span>
                <span aria-hidden="true" className="text-[var(--ink-subtle)]">
                  ·
                </span>
                <span className="text-[13px] font-medium text-[var(--ink-secondary)]">
                  Self-hosted on Docker + Tailscale mesh
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-[28px]">
                {activeNode.title}
              </h3>

              <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {activeNode.narration}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-[var(--surface-paper)] p-5 lg:col-span-4">
              <p className="text-[13px] font-semibold text-[var(--ink-secondary)]">
                Active Components
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${activeTone.pill}`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
