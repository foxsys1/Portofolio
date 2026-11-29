"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PIPELINE_NODES, type PipelineNode } from "@/lib/data";
import { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";

const DESKTOP_POSITIONS = [
  { x: 24, y: 44 },
  { x: 308, y: 44 },
  { x: 592, y: 44 },
  { x: 876, y: 44 },
] as const;

const MOBILE_POSITIONS = [
  { x: 16, y: 20 },
  { x: 16, y: 152 },
  { x: 16, y: 284 },
  { x: 16, y: 428 },
] as const;

function getToneAccent(tone: PipelineNode["tone"]): string {
  if (tone === "terracotta") return "#EC8870";
  if (tone === "aegean") return "#63BDBB";
  return "#D58E1A";
}

/**
 * The Fates' Thread / Daedalus Blueprint animated pipeline schematic on obsidian.
 * Desktop schematic renders at >= lg (min 944px width -> scale >= 0.843, min fontSize 14.5 -> >= 12.2px rendered).
 * Mobile schematic renders at < lg (350px viewBox -> scale ~1.0, min fontSize 12 -> >= 11.8px rendered).
 */
export default function FatesPipelineDiagram() {
  const [selectedId, setSelectedId] = useState<string>(PIPELINE_NODES[1].id);
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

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

  const desktopGridId = `fates-grid-desktop-${safeId}`;
  const desktopArrowBronzeId = `fates-arrow-bronze-d-${safeId}`;
  const desktopArrowAegeanId = `fates-arrow-aegean-d-${safeId}`;

  const mobileGridId = `fates-grid-mobile-${safeId}`;
  const mobileArrowBronzeId = `fates-arrow-bronze-m-${safeId}`;
  const mobileArrowAegeanId = `fates-arrow-aegean-m-${safeId}`;

  return (
    <div className="space-y-6">
      {/* Diagram Frame (strict 0px outer frame, 4px SVG node rects per contract) */}
      <div className="relative border border-[#F6EFE4]/16 bg-[#241D1A]">
        {/* Desktop Horizontal Blueprint (>= lg) */}
        <div className="hidden lg:block">
          <svg
            viewBox="0 0 1120 298"
            role="img"
            aria-label="Interactive Fates thread AI automation pipeline from Telegram and Webhooks through n8n, Hermes Agent, 9Router fallback with quota failover loop returning to orchestration, and Antigravity CLI, GitHub, and Vercel"
            className="block h-auto w-full"
          >
            <defs>
              <pattern
                id={desktopGridId}
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="#F6EFE4"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="1.2"
                  fill="#D58E1A"
                  fillOpacity="0.22"
                />
              </pattern>
              <marker
                id={desktopArrowBronzeId}
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="8"
                markerHeight="8"
                orient="auto"
              >
                <path d="M1 2 L10.5 6 L1 10 L3.2 6 Z" fill="#D58E1A" />
              </marker>
              <marker
                id={desktopArrowAegeanId}
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="9"
                markerHeight="9"
                orient="auto"
              >
                <path d="M1 1.5 L11 6 L1 10.5 L3.2 6 Z" fill="#63BDBB" />
              </marker>
            </defs>

            <rect
              width="1120"
              height="298"
              fill={`url(#${desktopGridId})`}
            />

            {/* Primary forward golden Fates thread conduits */}
            {[
              "M244 108 L302 108",
              "M528 108 L586 108",
              "M812 108 L870 108",
            ].map((d, idx) => (
              <g key={d}>
                <path
                  d={d}
                  stroke="#F6EFE4"
                  strokeOpacity={0.2}
                  strokeWidth={2}
                  fill="none"
                />
                <motion.path
                  d={d}
                  stroke="#D58E1A"
                  strokeWidth={2.4}
                  strokeDasharray="10 8"
                  fill="none"
                  markerEnd={`url(#${desktopArrowBronzeId})`}
                  className="animate-thread-flow"
                  initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion ? 0 : idx * 0.1,
                    ease: MOTION_EASE,
                  }}
                />
              </g>
            ))}

            {/* Aegean Failover Return Loop: 03 9Router -> returns to 02 Orchestration */}
            <g>
              <path
                d="M702 172 L702 232 C702 242, 694 248, 684 248 L436 248 C426 248, 418 242, 418 232 L418 180"
                stroke="#63BDBB"
                strokeOpacity={0.32}
                strokeWidth={3}
                fill="none"
              />
              <motion.path
                d="M702 172 L702 232 C702 242, 694 248, 684 248 L436 248 C426 248, 418 242, 418 232 L418 180"
                stroke="#63BDBB"
                strokeWidth={2.6}
                strokeDasharray="12 8"
                fill="none"
                markerEnd={`url(#${desktopArrowAegeanId})`}
                className="animate-thread-flow"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: MOTION_EASE,
                }}
              />
              <circle cx="702" cy="172" r="4" fill="#63BDBB" />

              <rect
                x="358"
                y="231"
                width="404"
                height="34"
                rx="4"
                fill="#191412"
                stroke="#63BDBB"
                strokeWidth={1.3}
              />
              <text
                x="560"
                y="253"
                textAnchor="middle"
                fill="#F6EFE4"
                fontSize="14.5"
                letterSpacing="0.8"
                className="font-mono uppercase"
              >
                QUOTA FAILOVER: RETURN TO ORCHESTRATION
              </text>
            </g>

            {/* Interactive Pipeline Nodes (rx=4 per DESIGN.md) */}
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
                    height="128"
                    rx="4"
                    fill={isActive ? "#191412" : "#1F1916"}
                    stroke={isActive ? "#EC8870" : "#F6EFE4"}
                    strokeOpacity={isActive ? 1 : 0.24}
                    strokeWidth={isActive ? 2 : 1.2}
                  />

                  <rect
                    x="0"
                    y="0"
                    width="220"
                    height="5"
                    rx="2"
                    fill={isActive ? "#BD383F" : accent}
                  />

                  <text
                    x="16"
                    y="32"
                    fill={accent}
                    fontSize="14.5"
                    letterSpacing="1.2"
                    className="font-mono uppercase"
                  >
                    {node.roman} / {node.stage}
                  </text>

                  <circle
                    cx="198"
                    cy="27"
                    r="4"
                    fill={isActive ? "#FFB5B6" : "#63BDBB"}
                  />

                  <text
                    x="16"
                    y="64"
                    fill="#F6EFE4"
                    fontSize="17"
                    fontWeight="700"
                    className="font-display"
                  >
                    {node.shortTitle}
                  </text>

                  <text
                    x="16"
                    y="88"
                    fill="#BEB3A3"
                    fontSize="14.5"
                    className="font-mono"
                  >
                    {node.id === "execution"
                      ? "GitHub / Vercel"
                      : node.tools.slice(0, 2).join(" · ")}
                  </text>

                  <text
                    x="16"
                    y="114"
                    fill={isActive ? "#EC8870" : "#BEB3A3"}
                    fontSize="14.5"
                    letterSpacing="0.8"
                    className="font-mono uppercase"
                  >
                    {isActive ? "INSPECTING NODE" : "SELECT NODE"}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile / Tablet Vertical Blueprint (< lg) */}
        <div className="block lg:hidden">
          <svg
            viewBox="0 0 350 556"
            role="img"
            aria-label="Interactive Fates thread AI automation pipeline from Telegram and Webhooks through n8n, Hermes Agent, 9Router fallback with quota failover loop returning to orchestration, and Antigravity CLI, GitHub, and Vercel"
            className="mx-auto block h-auto w-full max-w-[460px]"
          >
            <defs>
              <pattern
                id={mobileGridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#F6EFE4"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              </pattern>
              <marker
                id={mobileArrowBronzeId}
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M1 2 L10.5 6 L1 10 L3.2 6 Z" fill="#D58E1A" />
              </marker>
              <marker
                id={mobileArrowAegeanId}
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="8"
                markerHeight="8"
                orient="auto"
              >
                <path d="M1 1.5 L11 6 L1 10.5 L3.2 6 Z" fill="#63BDBB" />
              </marker>
            </defs>

            <rect
              width="350"
              height="556"
              fill={`url(#${mobileGridId})`}
            />

            {/* Vertical Fates thread conduits */}
            {[
              "M160 116 L160 148",
              "M160 248 L160 280",
              "M160 380 L160 424",
            ].map((d) => (
              <g key={d}>
                <path
                  d={d}
                  stroke="#F6EFE4"
                  strokeOpacity={0.2}
                  strokeWidth={2}
                  fill="none"
                />
                <path
                  d={d}
                  stroke="#D58E1A"
                  strokeWidth={2.2}
                  strokeDasharray="8 6"
                  fill="none"
                  markerEnd={`url(#${mobileArrowBronzeId})`}
                  className="animate-thread-flow"
                />
              </g>
            ))}

            {/* Right-margin Aegean failover return loop */}
            <g>
              <path
                d="M304 332 L332 332 C337 332, 340 329, 340 324 L340 208 C340 203, 337 200, 332 200 L310 200"
                stroke="#63BDBB"
                strokeOpacity={0.34}
                strokeWidth={3}
                fill="none"
              />
              <path
                d="M304 332 L332 332 C337 332, 340 329, 340 324 L340 208 C340 203, 337 200, 332 200 L310 200"
                stroke="#63BDBB"
                strokeWidth={2.4}
                strokeDasharray="8 6"
                fill="none"
                markerEnd={`url(#${mobileArrowAegeanId})`}
                className="animate-thread-flow"
              />
              <rect
                x="16"
                y="387"
                width="288"
                height="28"
                rx="4"
                fill="#191412"
                stroke="#63BDBB"
                strokeWidth={1.1}
              />
              <text
                x="160"
                y="405"
                textAnchor="middle"
                fill="#F6EFE4"
                fontSize="12"
                letterSpacing="0.5"
                className="font-mono uppercase"
              >
                FAILOVER RETURNS TO ORCHESTRATION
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
                    height="96"
                    rx="4"
                    fill={isActive ? "#191412" : "#1F1916"}
                    stroke={isActive ? "#EC8870" : "#F6EFE4"}
                    strokeOpacity={isActive ? 1 : 0.24}
                    strokeWidth={isActive ? 2 : 1.2}
                  />
                  <rect
                    x="0"
                    y="0"
                    width="4"
                    height="96"
                    rx="2"
                    fill={isActive ? "#BD383F" : accent}
                  />
                  <text
                    x="16"
                    y="28"
                    fill={accent}
                    fontSize="12.5"
                    letterSpacing="1.1"
                    className="font-mono uppercase"
                  >
                    {node.roman} / {node.stage}
                  </text>
                  <circle
                    cx="270"
                    cy="24"
                    r="4"
                    fill={isActive ? "#FFB5B6" : "#63BDBB"}
                  />
                  <text
                    x="16"
                    y="56"
                    fill="#F6EFE4"
                    fontSize="16"
                    fontWeight="700"
                    className="font-display"
                  >
                    {node.shortTitle}
                  </text>
                  <text
                    x="16"
                    y="80"
                    fill="#BEB3A3"
                    fontSize="12.5"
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

      {/* Node Inspector Panel */}
      <div className="grid grid-cols-1 gap-5 border border-[#F6EFE4]/16 bg-[#241D1A] p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            {PIPELINE_NODES.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors ${
                    isActive
                      ? "border-[#BD383F] bg-[#BD383F] text-[#FBF7F0]"
                      : "border-[#F6EFE4]/18 bg-[#191412] text-[#BEB3A3] hover:border-[#F6EFE4]/45 hover:text-[#F6EFE4]"
                  }`}
                >
                  {node.roman} · {node.stage}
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
              <h3 className="font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#F6EFE4]">
                {activeNode.title}
              </h3>
              <p className="mt-2 max-w-[62ch] text-[16px] leading-[1.62] text-[#BEB3A3]">
                {activeNode.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-w-0 border-t border-[#F6EFE4]/14 pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#D58E1A]">
            Stage Components
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {activeNode.tools.map((tool) => (
              <span
                key={tool}
                className="border border-[#F6EFE4]/18 bg-[#191412] px-2.5 py-1 font-mono text-[12px] text-[#F6EFE4]"
              >
                {tool}
              </span>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase leading-[1.45] tracking-[0.11em] text-[#63BDBB]">
            Self-hosted on Docker + Tailscale mesh
          </p>
        </div>
      </div>
    </div>
  );
}
