"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function AthenaBoardDiorama({
  compact = false,
}: {
  compact?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-w-0">
      <div
        className={`relative w-full overflow-hidden bg-[#2E3635] shadow-[var(--shadow-card)] ${
          compact ? "aspect-[16/10] rounded-2xl" : "aspect-[4/3] rounded-3xl"
        }`}
      >
        <Image
          src="/assets/dioramas/athena-colonnade-backdrop.jpg"
          alt="TED-Ed ancient Greek Ionic colonnade interior with parchment light shafts"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="pointer-events-none object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191E1D]/65 via-transparent to-transparent"
        />

        <svg
          viewBox="0 0 640 480"
          className="pointer-events-none relative z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id="athena-paper-shadow" x="-15%" y="-15%" width="130%" height="135%">
              <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#131615" floodOpacity="0.38" />
            </filter>
          </defs>

          {/* Perspective Cut-Paper Chess Board */}
          <g filter="url(#athena-paper-shadow)">
            <polygon
              points="134,306 506,306 566,422 74,422"
              fill="#EFE7D8"
              stroke="#1D1815"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Alternating slate-olive tiles */}
            <polygon points="184,306 244,306 226,342 154,342" fill="#465D5A" />
            <polygon points="304,306 364,306 368,342 296,342" fill="#465D5A" />
            <polygon points="424,306 484,306 504,342 436,342" fill="#465D5A" />

            <polygon points="154,342 226,342 204,380 120,380" fill="#465D5A" />
            <polygon points="296,342 368,342 374,380 286,380" fill="#465D5A" />
            <polygon points="436,342 504,342 532,380 448,380" fill="#465D5A" />

            <polygon points="196,380 282,380 268,420 168,420" fill="#465D5A" />
            <polygon points="374,380 448,380 472,420 384,420" fill="#465D5A" />
          </g>

          {/* Animated Golden Move-20 Trajectory Arc */}
          <motion.path
            d="M214 294 C264 166, 392 162, 434 290"
            fill="none"
            stroke="#E8AF4A"
            strokeWidth="4"
            strokeDasharray="10 7"
            strokeLinecap="round"
            animate={
              prefersReducedMotion ? undefined : { strokeDashoffset: [34, 0] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="434" cy="292" r="7" fill="#E8AF4A" stroke="#1D1815" strokeWidth="2.5" />

          {/* Obsidian King & Rook (Left Side) */}
          <g filter="url(#athena-paper-shadow)">
            <path
              d="M148 258 L178 258 L184 328 L142 328 Z"
              fill="#26211E"
              stroke="#0F0D0B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <rect
              x="144"
              y="240"
              width="38"
              height="18"
              rx="3"
              fill="#26211E"
              stroke="#0F0D0B"
              strokeWidth="3.5"
            />
            <path
              d="M196 206 L232 206 L242 314 L186 314 Z"
              fill="#312B27"
              stroke="#0F0D0B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <circle cx="214" cy="194" r="14" fill="#312B27" stroke="#0F0D0B" strokeWidth="3.5" />
            <path d="M214 168 v14 m-7-7 h14" stroke="#E8AF4A" strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* Animated Terracotta Knight Leaping Along Move-20 Arc */}
          <motion.g
            filter="url(#athena-paper-shadow)"
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0 }
                : {
                    x: [0, 38, 72, 38, 0],
                    y: [0, -34, -6, -34, 0],
                  }
            }
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: [0.22, 0.9, 0.3, 1],
            }}
          >
            <path
              d="M352 344 L362 292 L344 272 L366 244 L394 246 L402 276 L390 344 Z"
              fill="#B83B32"
              stroke="#24120E"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="372" cy="264" r="3" fill="#FCF9F2" />
            <ellipse
              cx="374"
              cy="346"
              rx="28"
              ry="8"
              fill="#912C25"
              stroke="#24120E"
              strokeWidth="3.5"
            />
          </motion.g>
        </svg>
      </div>

      {!compact && (
        <p className="mt-3 px-1 text-xs font-medium text-[var(--ink-secondary)]">
          Plate III · Athena Positional Study — move-20 board geometry tested chronologically.
        </p>
      )}
    </div>
  );
}
