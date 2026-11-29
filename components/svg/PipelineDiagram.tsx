"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PIPELINE_NODES, type PipelineNode } from "@/lib/data";
import { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";

const DESKTOP_POSITIONS = [
  { x: 24, y: 46 },
  { x: 308, y: 46 },
  { x: 592, y: 46 },
  { x: 876, y: 46 },
] as const;

const MOBILE_POSITIONS = [
  { x: 18, y: 20 },
  { x: 18, y: 150 },
  { x: 18, y: 280 },
  { x: 18, y: 422 },
] as const;

function getToneAccent(tone: PipelineNode["tone"]): string {
  if (tone === "terracotta") return "#D47B4A";
  if (tone === "teal") return "#3BA398";
  return "#D4A753";
}

export default function PipelineDiagram() {
  const [selectedId, setSelectedId] = useState<string>(PIPELINE_NODES[1].id);
  const prefersReducedMotion = useReducedMotion();

  const activeNode =
    PIPELINE_NODES.find((node) => node.id === selectedId) ?? PIPELINE_NODES[0];

  const handleKeyDown = (
    event: React.KeyboardEvent<SVGGElement>,
    id: string
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Diagram Frame */}
      <div className="relative overflow-x-auto border border-[#EDE6D8]/16 bg-[#1C1812]">
        {/* Desktop Horizontal Schematic */}
        <div className="hidden min-w-[940px] md:block">
          <svg
            viewBox="0 0 1120 292"
            role="img"
            aria-label="Interactive AI automation pipeline diagram from Telegram and Webhooks through n8n, Hermes Agent, 9Router fallback with quota failover return to orchestration, and Antigravity CLI, GitHub, and Vercel"
            className="block h-auto w-full"
          >
            <defs>
              <pattern
                id="pipeline-dot-grid-desktop"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="2"
                  cy="2"
                  r="1"
                  fill="#EDE6D8"
                  fillOpacity="0.12"
                />
              </pattern>
              <marker
                id="arrow-terra-desktop"
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="8"
                markerHeight="8"
                orient="auto"
              >
                <path d="M1 2 L10.5 6 L1 10 L3.2 6 Z" fill="#D47B4A" />
              </marker>
              <marker
                id="arrow-teal-desktop"
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="10"
                markerHeight="10"
                orient="auto"
              >
                <path d="M1 1.5 L11 6 L1 10.5 L3.2 6 Z" fill="#3BA398" />
              </marker>
            </defs>

            <rect
              width="1120"
              height="292"
              fill="url(#pipeline-dot-grid-desktop)"
            />

            {/* Primary forward signal conduits */}
            {[
              "M244 108 L302 108",
              "M528 108 L586 108",
              "M812 108 L870 108",
            ].map((d, idx) => (
              <g key={d}>
                <path
                  d={d}
                  stroke="#EDE6D8"
                  strokeOpacity={0.22}
                  strokeWidth={2}
                  fill="none"
                />
                <motion.path
                  d={d}
                  stroke="#D47B4A"
                  strokeWidth={2.2}
                  strokeDasharray="10 8"
                  fill="none"
                  markerEnd="url(#arrow-terra-desktop)"
                  className="animate-signal-flow"
                  initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                    delay: prefersReducedMotion ? 0 : idx * 0.1,
                    ease: MOTION_EASE,
                  }}
                />
              </g>
            ))}

            {/* Strengthened Failover Return Loop: 9Router Fallback -> returns to 02 Orchestration */}
            <g>
              {/* Solid visible return conduit underlay */}
              <path
                d="M702 170 L702 230 C702 240, 694 246, 684 246 L436 246 C426 246, 418 240, 418 230 L418 178"
                stroke="#3BA398"
                strokeOpacity={0.35}
                strokeWidth={3}
                fill="none"
              />
              {/* Animated high-contrast dashed signal + large filled arrowhead entering Orchestration */}
              <motion.path
                d="M702 170 L702 230 C702 240, 694 246, 684 246 L436 246 C426 246, 418 240, 418 230 L418 178"
                stroke="#3BA398"
                strokeWidth={2.75}
                strokeDasharray="12 8"
                fill="none"
                markerEnd="url(#arrow-teal-desktop)"
                className="animate-signal-flow"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: MOTION_EASE,
                }}
              />
              {/* Return-origin anchor dot on 9Router node */}
              <circle cx="702" cy="170" r="4" fill="#3BA398" />

              {/* Explicit return-to-orchestration label pill */}
              <rect
                x="382"
                y="231"
                width="356"
                height="30"
                rx="4"
                fill="#17140F"
                stroke="#3BA398"
                strokeWidth={1.25}
              />
              <text
                x="560"
                y="251"
                textAnchor="middle"
                fill="#EDE6D8"
                fontSize="13"
                letterSpacing="0.9"
                className="font-mono uppercase"
              >
                ← QUOTA FAILOVER: RETURN TO ORCHESTRATION
              </text>
            </g>

            {/* Interactive Nodes */}
            {PIPELINE_NODES.map((node, index) => {
              const pos = DESKTOP_POSITIONS[index];
              const isActive = node.id === activeNode.id;
              const accent = getToneAccent(node.tone);

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Inspect stage ${node.step}: ${node.title}`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => handleKeyDown(e, node.id)}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    width="220"
                    height="124"
                    rx="4"
                    fill={isActive ? "#28221A" : "#211D16"}
                    stroke={isActive ? "#D47B4A" : "#EDE6D8"}
                    strokeOpacity={isActive ? 1 : 0.26}
                    strokeWidth={isActive ? 2 : 1.2}
                  />

                  {/* Top status rule */}
                  <rect
                    x="0"
                    y="0"
                    width="220"
                    height="4"
                    rx="2"
                    fill={isActive ? "#D47B4A" : accent}
                    fillOpacity={isActive ? 1 : 0.72}
                  />

                  {/* Step & stage */}
                  <text
                    x="16"
                    y="30"
                    fill={accent}
                    fontSize="13"
                    letterSpacing="1.4"
                    className="font-mono uppercase"
                  >
                    {node.step} / {node.stage}
                  </text>

                  {/* Live status dot */}
                  <circle
                    cx="200"
                    cy="26"
                    r="4"
                    fill={isActive ? "#D47B4A" : "#3BA398"}
                  />

                  {/* Primary node title */}
                  <text
                    x="16"
                    y="62"
                    fill="#EDE6D8"
                    fontSize="16"
                    fontWeight="700"
                    className="font-display"
                  >
                    {node.id === "execution"
                      ? "Antigravity CLI"
                      : node.shortTitle}
                  </text>

                  {/* Secondary sub-caption */}
                  <text
                    x="16"
                    y="84"
                    fill="#C4BBAE"
                    fontSize="13"
                    className="font-mono"
                  >
                    {node.id === "execution"
                      ? "GitHub / Vercel"
                      : node.tools.slice(0, 2).join(" · ")}
                  </text>

                  {/* Selection cue (>= 11px rendered at all widths) */}
                  <text
                    x="16"
                    y="110"
                    fill={isActive ? "#EDE6D8" : "#C4BBAE"}
                    fontSize="13"
                    letterSpacing="0.9"
                    className="font-mono uppercase"
                  >
                    {isActive ? "ACTIVE NODE" : "CLICK TO INSPECT"}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Vertical Schematic (guarantees >= 11px rendered text at 390x844) */}
        <div className="block md:hidden">
          <svg
            viewBox="0 0 350 538"
            role="img"
            aria-label="Interactive AI automation pipeline diagram from Telegram and Webhooks through n8n, Hermes Agent, 9Router fallback with quota failover return to orchestration, and Antigravity CLI, GitHub, and Vercel"
            className="block h-auto w-full"
          >
            <defs>
              <pattern
                id="pipeline-dot-grid-mobile"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="2"
                  cy="2"
                  r="1"
                  fill="#EDE6D8"
                  fillOpacity="0.12"
                />
              </pattern>
              <marker
                id="arrow-terra-mobile"
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M1 2 L10.5 6 L1 10 L3.2 6 Z" fill="#D47B4A" />
              </marker>
              <marker
                id="arrow-teal-mobile"
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
              >
                <path d="M1 1.5 L11 6 L1 10.5 L3.2 6 Z" fill="#3BA398" />
              </marker>
            </defs>

            <rect
              width="350"
              height="538"
              fill="url(#pipeline-dot-grid-mobile)"
            />

            {/* Vertical flowing conduits */}
            {[
              "M162 112 L162 146",
              "M162 242 L162 276",
              "M162 372 L162 418",
            ].map((d) => (
              <g key={d}>
                <path
                  d={d}
                  stroke="#EDE6D8"
                  strokeOpacity={0.22}
                  strokeWidth={2}
                  fill="none"
                />
                <path
                  d={d}
                  stroke="#D47B4A"
                  strokeWidth={2.2}
                  strokeDasharray="8 6"
                  fill="none"
                  markerEnd="url(#arrow-terra-mobile)"
                  className="animate-signal-flow"
                />
              </g>
            ))}

            {/* Visible right-margin failover loop returning to 02 Orchestration */}
            <g>
              <path
                d="M306 326 L332 326 C337 326, 340 323, 340 318 L340 204 C340 199, 337 196, 332 196 L312 196"
                stroke="#3BA398"
                strokeOpacity={0.35}
                strokeWidth={3}
                fill="none"
              />
              <path
                d="M306 326 L332 326 C337 326, 340 323, 340 318 L340 204 C340 199, 337 196, 332 196 L312 196"
                stroke="#3BA398"
                strokeWidth={2.5}
                strokeDasharray="8 6"
                fill="none"
                markerEnd="url(#arrow-teal-mobile)"
                className="animate-signal-flow"
              />
              <rect
                x="18"
                y="381"
                width="288"
                height="26"
                rx="4"
                fill="#17140F"
                stroke="#3BA398"
                strokeWidth={1.1}
              />
              <text
                x="162"
                y="398"
                textAnchor="middle"
                fill="#EDE6D8"
                fontSize="11.5"
                letterSpacing="0.7"
                className="font-mono uppercase"
              >
                ↑ FAILOVER RETURNS TO ORCHESTRATION
              </text>
            </g>

            {PIPELINE_NODES.map((node, index) => {
              const pos = MOBILE_POSITIONS[index];
              const isActive = node.id === activeNode.id;
              const accent = getToneAccent(node.tone);

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Inspect stage ${node.step}: ${node.title}`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => handleKeyDown(e, node.id)}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    width="288"
                    height="92"
                    rx="4"
                    fill={isActive ? "#28221A" : "#211D16"}
                    stroke={isActive ? "#D47B4A" : "#EDE6D8"}
                    strokeOpacity={isActive ? 1 : 0.26}
                    strokeWidth={isActive ? 2 : 1.2}
                  />
                  <rect
                    x="0"
                    y="0"
                    width="4"
                    height="92"
                    rx="2"
                    fill={isActive ? "#D47B4A" : accent}
                  />
                  <text
                    x="16"
                    y="27"
                    fill={accent}
                    fontSize="12"
                    letterSpacing="1.2"
                    className="font-mono uppercase"
                  >
                    {node.step} / {node.stage}
                  </text>
                  <circle
                    cx="270"
                    cy="23"
                    r="4"
                    fill={isActive ? "#D47B4A" : "#3BA398"}
                  />
                  <text
                    x="16"
                    y="54"
                    fill="#EDE6D8"
                    fontSize="15"
                    fontWeight="700"
                    className="font-display"
                  >
                    {node.shortTitle}
                  </text>
                  <text
                    x="16"
                    y="76"
                    fill="#C4BBAE"
                    fontSize="12"
                    className="font-mono"
                  >
                    {node.tools.join(" · ")}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Node Selector Buttons + Live Mono Detail Strip */}
      <div className="grid grid-cols-1 gap-4 border border-[#EDE6D8]/16 bg-[#211D16] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            {PIPELINE_NODES.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "border-[#A85C33] bg-[#A85C33] text-[#FBF7F0]"
                      : "border-[#EDE6D8]/18 bg-[#17140F] text-[#A69D8E] hover:border-[#EDE6D8]/40 hover:text-[#EDE6D8]"
                  }`}
                >
                  {node.step} {node.stage}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
              transition={{
                duration: prefersReducedMotion ? 0 : MOTION_DURATION,
                ease: MOTION_EASE,
              }}
              className="mt-4"
            >
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#EDE6D8] sm:text-2xl">
                {activeNode.title}
              </h3>
              <p className="mt-2 max-w-[62ch] text-base leading-[1.6] text-[#EDE6D8]/80">
                {activeNode.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-[#EDE6D8]/12 pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C08A2E]">
            Stage Components
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {activeNode.tools.map((tool) => (
              <span
                key={tool}
                className="border border-[#EDE6D8]/18 bg-[#17140F] px-2.5 py-1 font-mono text-xs text-[#EDE6D8]"
              >
                {tool}
              </span>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.11em] text-[#B8AFA0] [text-wrap:balance]">
            Self-hosted on Docker + Tailscale mesh
          </p>
        </div>
      </div>
    </div>
  );
}
