"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function TalosAutomatonDiorama({
  compact = false,
}: {
  compact?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-w-0">
      <div
        className={`relative w-full overflow-hidden bg-[#291E2A] shadow-[var(--shadow-card)] ${
          compact ? "aspect-[16/10] rounded-2xl" : "aspect-[4/3] rounded-3xl"
        }`}
      >
        <Image
          src="/assets/dioramas/talos-volcano-backdrop.jpg"
          alt="TED-Ed Aegean dusk horizon with glowing volcanic peak"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="pointer-events-none object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191218]/70 via-transparent to-transparent"
        />

        <svg
          viewBox="0 0 640 480"
          className="pointer-events-none relative z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id="talos-paper-shadow" x="-15%" y="-15%" width="130%" height="135%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#150C12" floodOpacity="0.42" />
            </filter>
          </defs>

          {/* Counter-Rotating Cut-Paper Verdigris Gears Behind Column */}
          <g filter="url(#talos-paper-shadow)" opacity="0.92">
            <motion.g
              style={{ transformOrigin: "450px 190px" }}
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="450"
                cy="190"
                r="44"
                fill="#2E6B62"
                stroke="#142C29"
                strokeWidth="3.5"
              />
              {Array.from({ length: 8 }).map((_, i) => (
                <rect
                  key={`g1-${i}`}
                  x="443"
                  y="136"
                  width="14"
                  height="16"
                  rx="3"
                  fill="#2E6B62"
                  stroke="#142C29"
                  strokeWidth="2.5"
                  transform={`rotate(${i * 45} 450 190)`}
                />
              ))}
              <circle
                cx="450"
                cy="190"
                r="16"
                fill="#E8AF4A"
                stroke="#142C29"
                strokeWidth="3"
              />
            </motion.g>

            <motion.g
              style={{ transformOrigin: "518px 245px" }}
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="518"
                cy="245"
                r="28"
                fill="#3E8278"
                stroke="#142C29"
                strokeWidth="3"
              />
              {Array.from({ length: 6 }).map((_, i) => (
                <rect
                  key={`g2-${i}`}
                  x="513"
                  y="209"
                  width="10"
                  height="12"
                  rx="2"
                  fill="#3E8278"
                  stroke="#142C29"
                  strokeWidth="2"
                  transform={`rotate(${i * 60} 518 245)`}
                />
              ))}
              <circle cx="518" cy="245" r="9" fill="#F4EDE0" />
            </motion.g>
          </g>

          {/* Golden Fates' Signal Thread connecting Talos Core to Amphora Column */}
          <motion.path
            d="M278 212 C340 182, 396 226, 466 202"
            fill="none"
            stroke="#F4BE58"
            strokeWidth="3.5"
            strokeDasharray="10 8"
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? undefined
                : { strokeDashoffset: [36, 0] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />

          {/* Right Ionic Column + Terracotta Amphora (channeling ref-4-talos-volcano) */}
          <g filter="url(#talos-paper-shadow)">
            <rect
              x="442"
              y="272"
              width="66"
              height="156"
              rx="4"
              fill="#CBB99F"
              stroke="#241913"
              strokeWidth="3.5"
            />
            <line x1="458" y1="278" x2="458" y2="424" stroke="#8C7B65" strokeWidth="2.5" />
            <line x1="475" y1="278" x2="475" y2="424" stroke="#8C7B65" strokeWidth="2.5" />
            <line x1="492" y1="278" x2="492" y2="424" stroke="#8C7B65" strokeWidth="2.5" />
            <rect
              x="432"
              y="256"
              width="86"
              height="18"
              rx="6"
              fill="#DFCEB4"
              stroke="#241913"
              strokeWidth="3.5"
            />
            {/* Amphora */}
            <path
              d="M454 188 L496 188 L488 202 C508 214 508 242 486 254 L464 254 C442 242 442 214 462 202 Z"
              fill="#9E3B2B"
              stroke="#241913"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M456 202 C436 204 436 232 454 234 M494 202 C514 204 514 232 496 234"
              fill="none"
              stroke="#241913"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>

          {/* Chunky Segmented Bronze Talos Automaton (Channeling ref-4) */}
          <motion.g
            filter="url(#talos-paper-shadow)"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -4, 0] }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Legs / Greaves */}
            <path
              d="M160 326 L208 326 L216 426 L152 426 Z"
              fill="#A84C21"
              stroke="#241209"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M214 326 L264 326 L278 426 L210 426 Z"
              fill="#BF5B28"
              stroke="#241209"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Segmented Bronze Torso */}
            <path
              d="M148 166 C158 134 258 134 274 176 L276 322 L150 322 Z"
              fill="#C7632D"
              stroke="#241209"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Helmeted Head */}
            <motion.g
              style={{ transformOrigin: "238px 146px" }}
              animate={
                prefersReducedMotion ? undefined : { rotate: [0, 3, 0, -2, 0] }
              }
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M210 104 C234 90 278 106 276 146 L252 158 L210 152 Z"
                fill="#D4743A"
                stroke="#241209"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Visor Slit glowing Aegean */}
              <path d="M252 130 L272 132 L268 140 L252 138 Z" fill="#69C5BA" />
            </motion.g>

            {/* Glowing Aegean Automaton Heart Core */}
            <motion.circle
              cx="248"
              cy="220"
              r="14"
              fill="#69C5BA"
              stroke="#19332F"
              strokeWidth="3"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }
              }
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Articulated Wave-Scroll Shoulder & Gauntlet */}
            <motion.g
              style={{ transformOrigin: "194px 192px" }}
              animate={
                prefersReducedMotion ? undefined : { rotate: [0, -7, 0] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M156 196 C156 164 226 164 226 202 C226 230 162 230 156 196 Z"
                fill="#D97B40"
                stroke="#241209"
                strokeWidth="4"
              />
              {/* Wave-scroll engraving */}
              <path
                d="M174 196 C184 182 204 182 204 198 C204 206 192 208 190 200"
                fill="none"
                stroke="#241209"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M168 232 L218 232 L228 310 L172 310 Z"
                fill="#B85625"
                stroke="#241209"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>
        </svg>
      </div>

      {!compact && (
        <p className="mt-3 px-1 text-xs font-medium text-[var(--ink-secondary)]">
          Plate II · Talos Automaton &amp; the Fates&apos; Thread — multi-provider failover keeps the automaton running.
        </p>
      )}
    </div>
  );
}
