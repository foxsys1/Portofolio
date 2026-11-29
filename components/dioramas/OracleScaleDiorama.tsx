"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MlExperiment } from "@/lib/data";

export default function OracleScaleDiorama({
  experiment,
}: {
  experiment: MlExperiment;
}) {
  const prefersReducedMotion = useReducedMotion();
  const beamRotation = prefersReducedMotion ? 0 : experiment.scaleTiltDeg;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[var(--surface-paper)] p-5 shadow-[var(--shadow-card)]">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-secondary)]">
        <span>The Oracle&apos;s Scale</span>
        <span className="text-[var(--accent-aegean)]">{experiment.shortLabel}</span>
      </div>

      <svg
        viewBox="0 0 360 220"
        className="w-full"
        aria-label={`Balance scale comparing ${experiment.primaryLabel} (${experiment.primaryMetric}) against ${experiment.baselineLabel} (${experiment.baselineMetric})`}
      >
        <defs>
          <filter id="scale-paper-shadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#191412" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Central Pedestal */}
        <g filter="url(#scale-paper-shadow)">
          <path
            d="M132 192 L228 192 L218 206 L142 206 Z"
            fill="#A66814"
            stroke="#24180A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect
            x="173"
            y="58"
            width="14"
            height="134"
            rx="4"
            fill="#C7882A"
            stroke="#24180A"
            strokeWidth="3"
          />
          <circle
            cx="180"
            cy="58"
            r="11"
            fill="#E8AF4A"
            stroke="#24180A"
            strokeWidth="3"
          />
        </g>

        {/* Pivoting Balance Beam */}
        <motion.g
          style={{ transformOrigin: "180px 58px" }}
          animate={{ rotate: beamRotation }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          <rect
            x="64"
            y="52"
            width="232"
            height="11"
            rx="5.5"
            fill="#D9942A"
            stroke="#24180A"
            strokeWidth="3"
          />

          {/* Left Pan: Verified ML Model (heavier proof) */}
          <g transform="translate(76, 58)">
            <line x1="0" y1="0" x2="-24" y2="72" stroke="#534A42" strokeWidth="2.5" />
            <line x1="0" y1="0" x2="24" y2="72" stroke="#534A42" strokeWidth="2.5" />
            <path
              d="M-32 72 L32 72 C24 88 -24 88 -32 72 Z"
              fill="#246057"
              stroke="#142C29"
              strokeWidth="3"
            />
            <circle
              cx="0"
              cy="61"
              r="11"
              fill="#69C5BA"
              stroke="#142C29"
              strokeWidth="2.5"
            />
          </g>

          {/* Right Pan: Zero-ML / Linear Baseline */}
          <g transform="translate(284, 58)">
            <line x1="0" y1="0" x2="-24" y2="72" stroke="#534A42" strokeWidth="2.5" />
            <line x1="0" y1="0" x2="24" y2="72" stroke="#534A42" strokeWidth="2.5" />
            <path
              d="M-32 72 L32 72 C24 88 -24 88 -32 72 Z"
              fill="#B83B32"
              stroke="#24120E"
              strokeWidth="3"
            />
            <rect
              x="-9"
              y="52"
              width="18"
              height="18"
              rx="4"
              fill="#F6DDD8"
              stroke="#24120E"
              strokeWidth="2.5"
            />
          </g>
        </motion.g>
      </svg>

      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-[var(--accent-aegean-soft)] px-3 py-2 text-[var(--on-aegean-soft)]">
          <div className="font-medium opacity-85">{experiment.primaryLabel}</div>
          <div className="tabular-nums text-base font-bold">{experiment.primaryMetric}</div>
        </div>
        <div className="rounded-xl bg-[var(--accent-terracotta-soft)] px-3 py-2 text-[var(--on-terracotta-soft)]">
          <div className="font-medium opacity-85">{experiment.baselineLabel}</div>
          <div className="tabular-nums text-base font-bold">{experiment.baselineMetric}</div>
        </div>
      </div>
    </div>
  );
}
