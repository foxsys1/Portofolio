"use client";

import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function TalosAutomatonDiorama({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <KraftStageFrame
      ratio="16/10"
      caption={
        compact
          ? undefined
          : "Plate II · The Bronze Mechanism & Fates' Thread: multi-provider failover keeps the automaton turning."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/talos-stage-v2.webp"
            alt="TED-Ed cut-paper Greek terracotta arch housing interlocking bronze gears and golden threads"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.03,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Aligned 2.5D animated overlays tracking exact gear hubs and golden threads */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            {/* Central Main Gear Spin Accent */}
            <motion.g
              style={{ transformOrigin: "486px 282px" }}
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="486"
                cy="282"
                r="76"
                fill="none"
                stroke="#D69A48"
                strokeWidth="3.5"
                strokeDasharray="14 22"
                opacity="0.72"
              />
            </motion.g>

            {/* Top Verdigris Gear Counter-Spin Accent */}
            <motion.g
              style={{ transformOrigin: "492px 88px" }}
              animate={reducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="492"
                cy="88"
                r="62"
                fill="none"
                stroke="#F1E6D2"
                strokeWidth="3"
                strokeDasharray="10 20"
                opacity="0.55"
              />
            </motion.g>

            {/* Right Bronze Gear Spin Accent */}
            <motion.g
              style={{ transformOrigin: "640px 180px" }}
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="640"
                cy="180"
                r="52"
                fill="none"
                stroke="#D69A48"
                strokeWidth="3"
                strokeDasharray="8 16"
                opacity="0.65"
              />
            </motion.g>

            {/* Golden Fates' Signal Flow Across the Arch */}
            <motion.path
              d="M 110 295 C 245 292, 345 408, 492 396 C 640 385, 745 340, 845 335"
              fill="none"
              stroke="#FFE082"
              strokeWidth="4"
              strokeDasharray="14 14"
              strokeLinecap="round"
              opacity="0.88"
              animate={
                reducedMotion
                  ? undefined
                  : { strokeDashoffset: [56, 0] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />

            {/* Orbiting Amber Node Pulse along the Fates' Thread */}
            {!reducedMotion && (
              <motion.circle
                r="7"
                fill="#FFE082"
                stroke="#241A13"
                strokeWidth="2.5"
                animate={{
                  cx: [120, 310, 492, 680, 835],
                  cy: [295, 348, 396, 368, 336],
                  opacity: [0.2, 1, 1, 1, 0.2],
                }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </svg>
        </>
      )}
    </KraftStageFrame>
  );
}
