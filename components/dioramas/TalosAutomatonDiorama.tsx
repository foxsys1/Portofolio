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
          : "Plate II · Talos Automaton & Fates' Thread: multi-provider failover keeps the guardian running."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/v3/talos-bg.webp"
            alt="TED-Ed cut-paper Cretan volcanic dusk bay and travertine coastal pier"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.04,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/48 via-transparent to-transparent"
          />

          {/* Layer 1: Counter-rotating bronze gears + flowing Fates' signal thread */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <g opacity="0.88">
              <motion.g
                style={{ transformOrigin: "695px 255px" }}
                animate={reducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              >
                <circle cx="695" cy="255" r="56" fill="#355446" stroke="#241A13" strokeWidth="3.5" />
                <circle cx="695" cy="255" r="50" fill="none" stroke="#D69A48" strokeWidth="7" strokeDasharray="12 10" />
                <circle cx="695" cy="255" r="20" fill="#D69A48" stroke="#241A13" strokeWidth="3" />
              </motion.g>

              <motion.g
                style={{ transformOrigin: "782px 325px" }}
                animate={reducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <circle cx="782" cy="325" r="36" fill="#9E6818" stroke="#241A13" strokeWidth="3" />
                <circle cx="782" cy="325" r="31" fill="none" stroke="#FAF4E8" strokeWidth="5" strokeDasharray="8 9" />
                <circle cx="782" cy="325" r="12" fill="#241A13" />
              </motion.g>
            </g>

            {/* Golden Fates' Signal Thread connecting Talos to Amphora Core */}
            <motion.path
              d="M 290 250 C 425 182, 540 285, 695 255"
              fill="none"
              stroke="#FFE082"
              strokeWidth="4.5"
              strokeDasharray="12 10"
              strokeLinecap="round"
              animate={
                reducedMotion
                  ? undefined
                  : { strokeDashoffset: [44, 0] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* Layer 2: Fresh Cut-Paper Talos Bronze Guardian & Ionic Amphora Column */}
          <motion.div
            className="pointer-events-none absolute left-[12%] bottom-[4%] z-20 h-[84%]"
            animate={
              reducedMotion
                ? { x: 0, y: 0 }
                : { x: tilt.x * 0.7, y: [0, -4, 0] }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/talos-figure.webp"
              alt="Sculpted bronze Talos automaton cut-paper sprite"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute right-[13%] bottom-[4%] z-20 h-[68%]"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.55,
              y: reducedMotion ? 0 : tilt.y * 0.45,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/talos-amphora-column.webp"
              alt=""
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </motion.div>
        </>
      )}
    </KraftStageFrame>
  );
}
