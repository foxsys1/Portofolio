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
        ? "border-[var(--accent-terracotta)] ring-2 ring-[var(--accent-terracotta)] bg-[var(--surface-plaque)]"
        : "border-[var(--border-bark)] bg-[var(--surface-plaque)] hover:bg-[var(--surface-vellum)]",
      pill: "bg-[var(--accent-terracotta-soft)] text-[var(--on-terracotta-soft)]",
    };
  }
  if (tone === "laurel") {
    return {
      dot: "bg-[var(--accent-laurel)]",
      label: "text-[var(--accent-laurel)]",
      card: isActive
        ? "border-[var(--accent-laurel)] ring-2 ring-[var(--accent-laurel)] bg-[var(--surface-plaque)]"
        : "border-[var(--border-bark)] bg-[var(--surface-plaque)] hover:bg-[var(--surface-vellum)]",
      pill: "bg-[var(--accent-laurel-soft)] text-[var(--on-laurel-soft)]",
    };
  }
  return {
    dot: "bg-[var(--accent-bronze)]",
    label: "text-[var(--accent-bronze)]",
    card: isActive
      ? "border-[var(--accent-bronze)] ring-2 ring-[var(--accent-bronze)] bg-[var(--surface-plaque)]"
      : "border-[var(--border-bark)] bg-[var(--surface-plaque)] hover:bg-[var(--surface-vellum)]",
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
      {/* 4-Stage Equal-Height Overflow-Proof Semantic Grid */}
      <div
        data-equal-row="lab-stages"
        className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {PIPELINE_NODES.map((node, index) => {
          const isActive = node.id === activeNode.id;
          const tone = getToneClasses(node.tone, isActive);

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isActive}
              className={`group flex h-full min-w-0 cursor-pointer flex-col justify-between rounded-[16px] border p-5 text-left shadow-[var(--shadow-plaque)] transition-all duration-200 ${tone.card}`}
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

              <div className="mt-4 flex flex-wrap gap-1.5">
                {node.tools.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-[6px] border border-[var(--border-bark)] px-2 py-0.5 text-xs font-medium ${tone.pill}`}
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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)] px-4 py-3 text-sm text-[var(--on-laurel-soft)]">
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
          className="shrink-0 cursor-pointer rounded-[8px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)]"
        >
          Inspect Failover
        </button>
      </div>

      {/* Single Clean Architectural Stage Inspector Plaque */}
      <div className="plaque p-6 sm:p-8">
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

              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-[28px]">
                {activeNode.title}
              </h3>

              <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {activeNode.narration}
              </p>
            </div>

            <div className="min-w-0 border-t border-[var(--border-bark)] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <p className="text-[13px] font-semibold text-[var(--ink-secondary)]">
                Active Components
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className={`rounded-[6px] border border-[var(--border-bark)] px-3 py-1 text-xs font-semibold ${activeTone.pill}`}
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
