"use client";

import { motion } from "framer-motion";
import type { MlExperiment } from "@/lib/data";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function OracleScaleDiorama({
  experiment,
}: {
  experiment: MlExperiment;
}) {
  return (
    <div className="space-y-3">
      <KraftStageFrame ratio="4/3">
        {(tilt, reducedMotion) => {
          const beamRotation = reducedMotion ? 0 : experiment.scaleTiltDeg;
          return (
            <>
              <motion.img
                src="/assets/dioramas/oracle-stage-v2.webp"
                alt="TED-Ed cut-paper Delphic stone arch framing hammered bronze balance scales"
                animate={{
                  x: reducedMotion ? 0 : -tilt.x * 0.45,
                  y: reducedMotion ? 0 : -tilt.y * 0.45,
                  scale: 1.03,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 22 }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              {/* Subtle Interactive Tilting Calibration Beam Over the Sanctuary Fulcrum */}
              <svg
                viewBox="0 0 960 720"
                className="pointer-events-none relative z-10 h-full w-full"
                aria-label={`Balance scale comparing ${experiment.primaryLabel} (${experiment.primaryMetric}) against ${experiment.baselineLabel} (${experiment.baselineMetric})`}
              >
                {/* Live Responsive Spring-Pivoted Equilibrium Needle at Arch Crown */}
                <g transform="translate(480, 128)">
                  <motion.g
                    style={{ transformOrigin: "0px 0px" }}
                    animate={{ rotate: beamRotation * 1.3 }}
                    transition={{ type: "spring", stiffness: 110, damping: 14 }}
                  >
                    <line
                      x1="-120"
                      y1="0"
                      x2="120"
                      y2="0"
                      stroke="#D69A48"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="-120" cy="0" r="8" fill="#355446" stroke="#FAF4E8" strokeWidth="2.5" />
                    <circle cx="120" cy="0" r="8" fill="#A43828" stroke="#FAF4E8" strokeWidth="2.5" />
                  </motion.g>
                  <circle cx="0" cy="0" r="9" fill="#FFE082" stroke="#241A13" strokeWidth="3" />
                </g>

                {/* Drifting Golden Laurel Motes */}
                {!reducedMotion && (
                  <motion.g
                    animate={{ y: [0, 8, 0], opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ellipse cx="645" cy="215" rx="9" ry="4" transform="rotate(-24 645 215)" fill="#FFE082" />
                    <ellipse cx="595" cy="246" rx="8" ry="3.5" transform="rotate(18 595 246)" fill="#D69A48" />
                  </motion.g>
                )}
              </svg>
            </>
          );
        }}
      </KraftStageFrame>

      {/* Clean Single-Row Metric Comparison Strip (No double-wrapped inner boxes) */}
      <div className="grid grid-cols-2 divide-x divide-[var(--border-bark)] overflow-hidden rounded-[12px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] text-xs">
        <div className="px-3.5 py-2.5">
          <div className="font-semibold text-[var(--accent-laurel)]">
            {experiment.primaryLabel}
          </div>
          <div className="tabular-nums mt-0.5 text-base font-bold text-[var(--ink-primary)]">
            {experiment.primaryMetric}
          </div>
        </div>
        <div className="px-3.5 py-2.5">
          <div className="font-semibold text-[var(--accent-terracotta)]">
            {experiment.baselineLabel}
          </div>
          <div className="tabular-nums mt-0.5 text-base font-bold text-[var(--ink-primary)]">
            {experiment.baselineMetric}
          </div>
        </div>
      </div>
    </div>
  );
}
