"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

const SPARK_OFFSETS = [
  { dx: -44, dy: -66, size: 7, delay: 0 },
  { dx: 38, dy: -74, size: 8, delay: 0.04 },
  { dx: -16, dy: -88, size: 6, delay: 0.02 },
  { dx: 64, dy: -46, size: 6, delay: 0.05 },
  { dx: -68, dy: -38, size: 5, delay: 0.03 },
  { dx: 18, dy: -56, size: 7, delay: 0.06 },
  { dx: -30, dy: -44, size: 5, delay: 0.01 },
];

export default function HephaestusForgeDiorama() {
  const [strikes, setStrikes] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const handleForgeClick = () => {
    setStrikes((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
  };

  return (
    <KraftStageFrame
      ratio="4/3"
      interactive
      onStageClick={handleForgeClick}
      ariaLabel="Interactive Forge of Hephaestus cut-paper diorama. Activate to strike the anvil."
      caption="Plate I · Hephaestus at the Forge (click stage to strike the anvil)"
      badge={
        strikes > 0
          ? `${strikes} ${strikes === 1 ? "strike" : "strikes"} forged`
          : undefined
      }
    >
      {(tilt, reducedMotion) => (
        <>
          {/* Layer 0: Warm sunlit-umber stone forge backdrop */}
          <motion.img
            src="/assets/dioramas/forge-backdrop-v2.webp"
            alt="Cut-paper ancient Greek stone forge interior with glowing kiln hearth"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.6,
              y: reducedMotion ? 0 : -tilt.y * 0.6,
              scale: 1.04,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/68 via-transparent to-[#241A13]/10"
          />

          {/* Layer 1-4: Articulated Cut-Paper Hephaestus Puppet + Anvil + Sparks */}
          <motion.svg
            viewBox="0 0 640 480"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.8,
              y: reducedMotion ? 0 : tilt.y * 0.6,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <defs>
              <filter id="heph-paper-shadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#1A110B" floodOpacity="0.44" />
              </filter>
              <radialGradient id="heph-hearth-pulse" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#CC5A43" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#CC5A43" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Pulsing Kiln Hearth Behind Anvil */}
            <motion.circle
              cx="330"
              cy="245"
              r="155"
              fill="url(#heph-hearth-pulse)"
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: [0.55, 0.92, 0.62, 0.55], scale: [0.97, 1.05, 0.99, 0.97] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Stone Plinth & Forging Anvil */}
            <g filter="url(#heph-paper-shadow)">
              <path
                d="M322 368 L478 368 L490 426 L310 426 Z"
                fill="#9A8873"
                stroke="#241A13"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M336 376 L464 376 L471 416 L329 416 Z"
                fill="#806E5B"
                opacity="0.55"
              />
              <motion.g
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, 0, 2.5, 0, 0] }
                }
                transition={{
                  duration: 1.9,
                  times: [0, 0.49, 0.54, 0.64, 1],
                  repeat: Infinity,
                }}
              >
                <path
                  d="M286 286 L478 286 L456 320 L422 324 L434 368 L340 368 L352 324 L314 316 Z"
                  fill="#4B433D"
                  stroke="#1C1510"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M294 291 L470 291 L460 302 L302 302 Z"
                  fill="#786C61"
                />
                <motion.rect
                  x="348"
                  y="277"
                  width="54"
                  height="10"
                  rx="3"
                  fill="#E8933A"
                  stroke="#4F1810"
                  strokeWidth="2"
                  animate={
                    reducedMotion
                      ? undefined
                      : { fill: ["#D97136", "#FFE078", "#E8933A", "#D97136"] }
                  }
                  transition={{
                    duration: 1.9,
                    times: [0, 0.52, 0.72, 1],
                    repeat: Infinity,
                  }}
                />
              </motion.g>
            </g>

            {/* Articulated Cut-Paper Hephaestus Craftsman */}
            <g filter="url(#heph-paper-shadow)">
              <motion.g
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [0, -2, 3, 0], rotate: [0, -1.5, 2, 0] }
                }
                style={{ transformOrigin: "205px 380px" }}
                transition={{
                  duration: 1.9,
                  times: [0, 0.42, 0.54, 1],
                  repeat: Infinity,
                  ease: [0.22, 0.9, 0.3, 1],
                }}
              >
                <path d="M174 342 L198 342 L192 424 L164 424 Z" fill="#C98A55" stroke="#241A13" strokeWidth="4" strokeLinejoin="round" />
                <path d="M216 342 L242 342 L248 424 L220 424 Z" fill="#B87846" stroke="#241A13" strokeWidth="4" strokeLinejoin="round" />
                <path d="M158 416 L202 416 L202 428 L158 428 Z" fill="#5C3D26" stroke="#241A13" strokeWidth="3.5" />
                <path d="M214 416 L258 416 L258 428 L214 428 Z" fill="#5C3D26" stroke="#241A13" strokeWidth="3.5" />

                <path
                  d="M164 206 L252 206 L262 344 L154 344 Z"
                  fill="#A43828"
                  stroke="#241A13"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M178 232 L244 232 L252 340 L170 340 Z"
                  fill="#6E4A2E"
                  stroke="#241A13"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M160 246 L256 246 L254 260 L162 260 Z"
                  fill="#D69A48"
                  stroke="#241A13"
                  strokeWidth="3"
                />

                <path
                  d="M242 238 L292 276 L282 290 L232 252 Z"
                  fill="#C98A55"
                  stroke="#241A13"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M282 280 L356 282 L356 288 L282 286 Z"
                  fill="#5A5149"
                  stroke="#241A13"
                  strokeWidth="2.5"
                />

                <motion.g
                  style={{ transformOrigin: "208px 195px" }}
                  animate={
                    reducedMotion
                      ? undefined
                      : { rotate: [0, -4, 3, 0] }
                  }
                  transition={{
                    duration: 1.9,
                    times: [0, 0.4, 0.56, 1],
                    repeat: Infinity,
                  }}
                >
                  <circle cx="208" cy="166" r="32" fill="#D4955F" stroke="#241A13" strokeWidth="4" />
                  <path
                    d="M178 164 C178 134 238 130 238 158 C236 144 218 138 198 142 C184 146 180 156 178 164 Z"
                    fill="#3F2D21"
                    stroke="#241A13"
                    strokeWidth="3"
                  />
                  <path
                    d="M180 170 C180 202 202 214 214 214 C232 214 242 196 240 172 C226 178 198 178 180 170 Z"
                    fill="#3F2D21"
                    stroke="#241A13"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M178 136 Q206 126 235 137"
                    fill="none"
                    stroke="#D69A48"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <circle cx="222" cy="152" r="3" fill="#1C1510" />
                </motion.g>

                <motion.g
                  style={{ transformOrigin: "194px 218px" }}
                  animate={
                    reducedMotion
                      ? { rotate: 8 }
                      : { rotate: [-14, -46, 26, 12, -14] }
                  }
                  transition={{
                    duration: 1.9,
                    times: [0, 0.38, 0.52, 0.72, 1],
                    repeat: Infinity,
                    ease: [0.22, 0.9, 0.3, 1],
                  }}
                >
                  <circle cx="194" cy="218" r="19" fill="#D69A48" stroke="#241A13" strokeWidth="3.5" />
                  <path
                    d="M188 214 L268 232 L262 254 L182 238 Z"
                    fill="#D4955F"
                    stroke="#241A13"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M254 248 L368 188 L374 200 L260 260 Z"
                    fill="#6E4424"
                    stroke="#241A13"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M342 158 L392 184 L374 218 L324 192 Z"
                    fill="#B87324"
                    stroke="#241A13"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path d="M348 164 L386 184 L380 194 L342 174 Z" fill="#D69A48" />
                </motion.g>
              </motion.g>
            </g>

            {/* Ambient Anvil Sparks on Beat */}
            {!reducedMotion && (
              <g>
                {SPARK_OFFSETS.map((spark, idx) => (
                  <motion.polygon
                    key={`loop-spark-${idx}`}
                    points="0,-7 5,0 0,7 -5,0"
                    fill={idx % 2 === 0 ? "#FFE27A" : "#CC5A43"}
                    stroke="#241A13"
                    strokeWidth="1.5"
                    initial={{ x: 374, y: 286, opacity: 0, scale: 0.3 }}
                    animate={{
                      x: [374, 374, 374 + spark.dx, 374 + spark.dx * 1.2],
                      y: [286, 286, 286 + spark.dy, 286 + spark.dy + 18],
                      opacity: [0, 0, 1, 0],
                      scale: [0.3, 0.3, spark.size / 6, 0.2],
                    }}
                    transition={{
                      duration: 1.9,
                      times: [0, 0.5, 0.65, 0.9],
                      delay: spark.delay,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </g>
            )}

            {/* User Click Spark Burst */}
            {burstKey > 0 && !reducedMotion && (
              <g key={`click-burst-${burstKey}`}>
                {SPARK_OFFSETS.map((spark, idx) => (
                  <motion.circle
                    key={`burst-${idx}`}
                    cx={374}
                    cy={286}
                    r={spark.size * 0.65}
                    fill="#FFF2A6"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1.2 }}
                    animate={{
                      x: spark.dx * 1.45,
                      y: spark.dy * 1.35,
                      opacity: 0,
                      scale: 0.2,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                ))}
              </g>
            )}
          </motion.svg>
        </>
      )}
    </KraftStageFrame>
  );
}
