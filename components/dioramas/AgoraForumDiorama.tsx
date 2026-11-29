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
          : "Plate IV · The Agora Stoa: campus election tooling (KPU KMTETI) and FindIT! UGM portals."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/agora-backdrop-v2.webp"
            alt="Sunlit ancient Greek Ionic agora colonnade under warm papyrus light"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.03,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/42 via-transparent to-[#FAF4E8]/12"
          />

          <motion.svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.65,
              y: reducedMotion ? 0 : tilt.y * 0.5,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <defs>
              <filter id="agora-cut-shadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#241A13" floodOpacity="0.34" />
              </filter>
              <linearGradient id="agora-sunbeam" x1="1" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#FAF4E8" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#FAF4E8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Drifting Sunlight Shafts Across the Stoa */}
            <motion.polygon
              points="760,0 920,0 560,600 320,600"
              fill="url(#agora-sunbeam)"
              animate={
                reducedMotion ? undefined : { opacity: [0.45, 0.78, 0.45] }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Carved Limestone Plinth + Terracotta Ballot Urn (KPU KMTETI) */}
            <g filter="url(#agora-cut-shadow)">
              <path
                d="M170 468 L390 468 L404 522 L156 522 Z"
                fill="#E6D8BE"
                stroke="#3A281A"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M196 452 L364 452 L372 468 L188 468 Z"
                fill="#FAF4E8"
                stroke="#3A281A"
                strokeWidth="3"
              />
              {/* Animated Terracotta Ballot Token Dropping Into Urn */}
              <motion.g
                animate={
                  reducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: [-38, 12, 12], opacity: [0, 1, 0] }
                }
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="266"
                  y="246"
                  width="28"
                  height="18"
                  rx="3"
                  fill="#D69A48"
                  stroke="#241A13"
                  strokeWidth="2.5"
                />
              </motion.g>
              {/* Fluted Marble & Clay Ballot Vessel */}
              <path
                d="M214 282 L346 282 L334 316 C362 342 362 414 328 452 L232 452 C198 414 198 342 226 316 Z"
                fill="#A43828"
                stroke="#241A13"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M222 338 L338 338 M216 392 L344 392"
                stroke="#EFE0BE"
                strokeWidth="3"
                opacity="0.7"
              />
              <rect
                x="236"
                y="272"
                width="88"
                height="12"
                rx="4"
                fill="#FAF4E8"
                stroke="#241A13"
                strokeWidth="3"
              />
            </g>

            {/* Unrolling Papyrus Herald Scroll + Olive Branch (FindIT! UGM) */}
            <motion.g
              filter="url(#agora-cut-shadow)"
              style={{ transformOrigin: "650px 260px" }}
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -7, 0], rotate: [-1, 1.4, -1] }
              }
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Scroll Backing Sheet */}
              <path
                d="M520 220 C585 212 720 218 784 226 L770 434 C705 426 575 420 506 428 Z"
                fill="#FAF4E8"
                stroke="#3A281A"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Blueprint Component Grid Marks on Scroll */}
              <rect x="546" y="258" width="84" height="54" rx="6" fill="#D5E0D6" stroke="#355446" strokeWidth="2.5" />
              <rect x="648" y="258" width="96" height="22" rx="4" fill="#EFE0BE" stroke="#9E6818" strokeWidth="2" />
              <rect x="648" y="290" width="76" height="22" rx="4" fill="#EED4CA" stroke="#A43828" strokeWidth="2" />
              <line x1="546" y1="340" x2="736" y2="340" stroke="#544132" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
              <line x1="546" y1="364" x2="710" y2="364" stroke="#544132" strokeWidth="3.5" strokeLinecap="round" opacity="0.4" />
              <line x1="546" y1="388" x2="672" y2="388" stroke="#544132" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />

              {/* Top & Bottom Cedar Scroll Rods */}
              <rect x="498" y="206" width="302" height="22" rx="11" fill="#6E4A2E" stroke="#241A13" strokeWidth="3" />
              <rect x="488" y="420" width="302" height="22" rx="11" fill="#6E4A2E" stroke="#241A13" strokeWidth="3" />
              {/* Terracotta Wax Seal + Ribbon */}
              <circle cx="732" cy="390" r="18" fill="#A43828" stroke="#241A13" strokeWidth="3" />
              <path d="M726 404 L718 446 L732 436 L746 446 L738 404" fill="#CC5A43" stroke="#241A13" strokeWidth="2.5" />
            </motion.g>
          </motion.svg>
        </>
      )}
    </KraftStageFrame>
  );
}
