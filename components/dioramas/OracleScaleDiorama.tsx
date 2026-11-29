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
                src="/assets/dioramas/v3/oracle-bg.webp"
                alt="Delphic travertine limestone sanctuary arch with golden olive leaves"
                animate={{
                  x: reducedMotion ? 0 : -tilt.x * 0.45,
                  y: reducedMotion ? 0 : -tilt.y * 0.45,
                  scale: 1.04,
                }}
                transition={{ type: "spring", stiffness: 120, damping: 22 }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              {/* Central Sculpted Bronze Fulcrum Pillar */}
              <motion.div
                className="pointer-events-none absolute bottom-[7%] left-1/2 z-10 h-[66%] -translate-x-1/2"
                animate={{
                  x: reducedMotion ? 0 : tilt.x * 0.55,
                }}
                transition={{ type: "spring", stiffness: 140, damping: 22 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/dioramas/v3/sprites/oracle-pillar.webp"
                  alt=""
                  style={{ filter: "var(--shadow-paper-cut)" }}
                  className="h-full w-auto object-contain object-bottom"
                />
              </motion.div>

              {/* Spring-Pivoted Brass Crossbar & Hanging Scale Pans Aligned Over Pillar Finial */}
              <svg
                viewBox="0 0 960 720"
                className="pointer-events-none relative z-20 h-full w-full"
                aria-label={`Balance scale comparing ${experiment.primaryLabel} (${experiment.primaryMetric}) against ${experiment.baselineLabel} (${experiment.baselineMetric})`}
              >
                <defs>
                  <filter id="oracle-beam-shadow" x="-15%" y="-15%" width="130%" height="135%">
                    <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#241A13" floodOpacity="0.35" />
                  </filter>
                </defs>

                <g transform="translate(480, 272)" filter="url(#oracle-beam-shadow)">
                  <motion.g
                    style={{ transformOrigin: "0px 0px" }}
                    animate={{ rotate: beamRotation }}
                    transition={{ type: "spring", stiffness: 110, damping: 14 }}
                  >
                    {/* Hammered Bronze Crossbar */}
                    <rect
                      x="-215"
                      y="-7"
                      width="430"
                      height="14"
                      rx="7"
                      fill="#D69A48"
                      stroke="#241A13"
                      strokeWidth="3.5"
                    />
                    <circle cx="0" cy="0" r="14" fill="#FFE082" stroke="#241A13" strokeWidth="3.5" />

                    {/* Left Pan: Verified ML Score (static translate wrapper prevents CSS rotate from overwriting SVG translate) */}
                    <g transform="translate(-195, 0)">
                      <motion.g
                        style={{ transformOrigin: "0px 0px" }}
                        animate={{ rotate: -beamRotation }}
                        transition={{ type: "spring", stiffness: 110, damping: 14 }}
                      >
                        <line x1="0" y1="0" x2="-46" y2="145" stroke="#544132" strokeWidth="3" />
                        <line x1="0" y1="0" x2="46" y2="145" stroke="#544132" strokeWidth="3" />
                        <path
                          d="M-60 145 L60 145 C46 178 -46 178 -60 145 Z"
                          fill="#355446"
                          stroke="#241A13"
                          strokeWidth="3.5"
                        />
                        <circle cx="0" cy="126" r="20" fill="#7BA38D" stroke="#241A13" strokeWidth="3" />
                      </motion.g>
                    </g>

                    {/* Right Pan: Baseline Rule */}
                    <g transform="translate(195, 0)">
                      <motion.g
                        style={{ transformOrigin: "0px 0px" }}
                        animate={{ rotate: -beamRotation }}
                        transition={{ type: "spring", stiffness: 110, damping: 14 }}
                      >
                        <line x1="0" y1="0" x2="-46" y2="145" stroke="#544132" strokeWidth="3" />
                        <line x1="0" y1="0" x2="46" y2="145" stroke="#544132" strokeWidth="3" />
                        <path
                          d="M-60 145 L60 145 C46 178 -46 178 -60 145 Z"
                          fill="#A43828"
                          stroke="#241A13"
                          strokeWidth="3.5"
                        />
                        <rect
                          x="-16"
                          y="111"
                          width="32"
                          height="32"
                          rx="6"
                          fill="#EED4CA"
                          stroke="#241A13"
                          strokeWidth="3"
                        />
                      </motion.g>
                    </g>
                  </motion.g>
                </g>
              </svg>
            </>
          );
        }}
      </KraftStageFrame>

      {/* Clean Single-Row Metric Comparison Strip */}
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
