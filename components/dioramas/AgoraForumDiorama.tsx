"use client";

import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function AgoraForumDiorama({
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
          : "Plate IV · The Agora Stoa: campus election systems (KPU KMTETI) and FindIT! UGM portals."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/v3/agora-bg.webp"
            alt="Sunlit ancient Greek Agora marble stoa and Doric temple plaza"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.04,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Sunlight Rays & Animated Ballot Tokens Dropping Into Urn */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="agora-beam-v3" x1="1" y1="0" x2="0.1" y2="1">
                <stop offset="0%" stopColor="#FAF4E8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FAF4E8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <motion.polygon
              points="720,0 920,0 520,600 280,600"
              fill="url(#agora-beam-v3)"
              animate={reducedMotion ? undefined : { opacity: [0.4, 0.75, 0.4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Animated Terracotta Ballot Token Falling Into Left Urn */}
            {!reducedMotion && (
              <motion.rect
                x="238"
                y="145"
                width="34"
                height="20"
                rx="4"
                fill="#A43828"
                stroke="#241A13"
                strokeWidth="2.5"
                animate={{ y: [0, 56, 72], opacity: [0, 1, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeIn" }}
              />
            )}
          </svg>

          {/* Left: Carved Limestone & Terracotta Ballot Urn */}
          <motion.div
            className="pointer-events-none absolute left-[15%] bottom-[6%] z-20 h-[62%]"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.6,
              y: reducedMotion ? 0 : tilt.y * 0.45,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/agora-urn.webp"
              alt="Carved limestone and terracotta Greek ballot urn"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </motion.div>

          {/* Right: Swaying Unrolled Papyrus Herald Scroll */}
          <motion.div
            className="pointer-events-none absolute right-[10%] top-[16%] z-20 w-[44%]"
            animate={
              reducedMotion
                ? { x: 0, y: 0 }
                : { x: tilt.x * 0.8, y: [0, -7, 0], rotate: [-1.2, 1.2, -1.2] }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/agora-scroll.webp"
              alt="Unrolled papyrus herald scroll with terracotta wax seal"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </>
      )}
    </KraftStageFrame>
  );
}
