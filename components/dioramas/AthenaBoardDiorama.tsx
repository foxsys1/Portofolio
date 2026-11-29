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
          : "Plate III · Athena Strategic Study: move-20 board geometry benchmarked chronologically."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/v3/athena-bg.webp"
            alt="Sun-dappled olive-stone ancient Greek Ionic colonnade palace floor"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.04,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Layer 1: Minimal Perspective Limestone/Slate Chess Plinth & Golden Move-20 Arc */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <filter id="athena-plinth-shadow" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#241A13" floodOpacity="0.34" />
              </filter>
            </defs>

            <g filter="url(#athena-plinth-shadow)">
              <polygon
                points="170,418 790,418 874,552 86,552"
                fill="#FAF4E8"
                stroke="#3A281A"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* 4 clean alternating olive-slate chess tiles */}
              <polygon points="248,418 394,418 364,482 180,482" fill="#355446" opacity="0.88" />
              <polygon points="566,418 712,418 756,482 596,482" fill="#355446" opacity="0.88" />
              <polygon points="364,482 596,482 624,550 336,550" fill="#355446" opacity="0.88" />
            </g>

            {/* Dotted Golden Trajectory Arc from Knight to King/Rook Square */}
            <motion.path
              d="M 695 370 C 600 175, 420 175, 336 374"
              fill="none"
              stroke="#FFE082"
              strokeWidth="5"
              strokeDasharray="14 10"
              strokeLinecap="round"
              animate={
                reducedMotion ? undefined : { strokeDashoffset: [48, 0] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
            />
            <circle cx="336" cy="382" r="10" fill="#D69A48" stroke="#241A13" strokeWidth="3" />
          </svg>

          {/* Layer 2 Left: Obsidian King & Terracotta Rook Sprite */}
          <motion.div
            className="pointer-events-none absolute left-[15%] bottom-[13%] z-20 h-[56%]"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.55,
              y: reducedMotion ? 0 : tilt.y * 0.45,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/chess-king-rook.webp"
              alt="Obsidian Greek king and terracotta rook sprites"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </motion.div>

          {/* Layer 2 Right: Animated Leaping Terracotta Knight Sprite */}
          <motion.div
            className="pointer-events-none absolute right-[15%] bottom-[11%] z-20 h-[44%]"
            animate={
              reducedMotion
                ? { x: 0, y: 0 }
                : {
                    x: [0, -75, -145, -75, 0],
                    y: [0, -56, -8, -56, 0],
                    rotate: [0, -6, 2, -6, 0],
                  }
            }
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: [0.22, 0.9, 0.3, 1],
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/chess-knight.webp"
              alt="Terracotta Greek knight sprite"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-full w-auto object-contain object-bottom"
            />
          </motion.div>
        </>
      )}
    </KraftStageFrame>
  );
}
