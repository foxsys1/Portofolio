"use client";

import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function AthenaBoardDiorama({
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
          : "Plate III · Athena Strategic Study: move-20 board structure tested without temporal leakage."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/athena-stage-v2.webp"
            alt="TED-Ed cut-paper chess plinth with Ionic column, obsidian and terracotta pieces, and golden tactical arcs"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.03,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Aligned 2.5D animated tactical arc & move-20 marker */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M 785 292 C 742 135, 520 112, 362 232"
              fill="none"
              stroke="#FFE082"
              strokeWidth="4.5"
              strokeDasharray="12 10"
              strokeLinecap="round"
              opacity="0.9"
              animate={
                reducedMotion
                  ? undefined
                  : { strokeDashoffset: [44, 0] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
            />

            {/* Gliding Tactical Focus Beacon along Upper Arc */}
            {!reducedMotion && (
              <motion.g
                animate={{
                  x: [785, 695, 575, 455, 368],
                  y: [290, 175, 134, 160, 228],
                  scale: [0.85, 1.15, 1.2, 1.1, 0.9],
                  opacity: [0.25, 1, 1, 1, 0.25],
                }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: [0.22, 0.9, 0.3, 1],
                }}
              >
                <circle r="11" fill="#A43828" stroke="#FAF4E8" strokeWidth="3" />
                <circle r="4.5" fill="#FFE082" />
              </motion.g>
            )}

            {/* Pulsing Tactical Target Ring near King */}
            <motion.circle
              cx="362"
              cy="232"
              r="18"
              fill="none"
              stroke="#D69A48"
              strokeWidth="3"
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [0.85, 1.35, 0.85], opacity: [0.8, 0.2, 0.8] }
              }
              style={{ transformOrigin: "362px 232px" }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </>
      )}
    </KraftStageFrame>
  );
}
