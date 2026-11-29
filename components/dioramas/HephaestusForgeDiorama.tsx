"use client";

import { useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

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
  const prefersReducedMotion = useReducedMotion();
  const [strikes, setStrikes] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleForgeClick = () => {
    setStrikes((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
  };

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="min-w-0">
      <div
        role="button"
        tabIndex={0}
        onClick={handleForgeClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleForgeClick();
          }
        }}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        aria-label="Interactive Forge of Hephaestus cut-paper diorama. Activate to strike the anvil."
        className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-3xl bg-[#2A1C16] shadow-[var(--shadow-card-hover)] select-none"
      >
        {/* Layer 0: Matte gouache & cut-paper Greek forge backdrop */}
        <motion.img
          src="/assets/dioramas/forge-backdrop.jpg"
          alt="Cut-paper ancient Greek stone forge interior with glowing hearth embers"
          animate={{
            x: prefersReducedMotion ? 0 : -tilt.x * 0.6,
            y: prefersReducedMotion ? 0 : -tilt.y * 0.6,
            scale: 1.04,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle warm hearth vignette to blend foreground cutouts */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19110D]/80 via-transparent to-[#19110D]/20"
        />

        {/* Layer 1–4: Articulated Cut-Paper Figurines & Sparks */}
        <motion.svg
          viewBox="0 0 640 480"
          className="pointer-events-none relative z-10 h-full w-full"
          aria-hidden="true"
          animate={{
            x: prefersReducedMotion ? 0 : tilt.x * 0.8,
            y: prefersReducedMotion ? 0 : tilt.y * 0.6,
          }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
        >
          <defs>
            <filter id="hephaestus-paper-shadow" x="-15%" y="-15%" width="130%" height="135%">
              <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#140C08" floodOpacity="0.45" />
            </filter>
            <radialGradient id="hearth-pulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#EC6C32" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#EC6C32" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Pulsing Hearth Light Behind Anvil */}
          <motion.circle
            cx="330"
            cy="245"
            r="155"
            fill="url(#hearth-pulse)"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.55, 0.92, 0.62, 0.55], scale: [0.97, 1.05, 0.99, 0.97] }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Stone Plinth & Anvil (Midground Layer) */}
          <g filter="url(#hephaestus-paper-shadow)">
            {/* Cut-paper stone plinth */}
            <path
              d="M322 368 L478 368 L490 426 L310 426 Z"
              fill="#8D7C6B"
              stroke="#211611"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M326 368 L474 368 L478 384 L322 384 Z"
              fill="#AD9A86"
              stroke="#211611"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* Anvil Base & Body (recoils slightly on beat) */}
            <motion.g
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 0, 3, 0, 0] }
              }
              transition={{
                duration: 1.9,
                times: [0, 0.48, 0.54, 0.68, 1],
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              <path
                d="M348 366 L364 328 L440 328 L454 366 Z"
                fill="#403A38"
                stroke="#181210"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Classic Greek forged anvil silhouette */}
              <path
                d="M316 296 L468 296 C484 296 498 302 508 310 C490 318 470 322 454 322 L446 330 L356 330 L346 318 L302 310 C306 300 310 296 316 296 Z"
                fill="#59504D"
                stroke="#181210"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M324 296 L462 296 L460 306 L326 306 Z"
                fill="#7B706C"
              />

              {/* Glowing Forged Blade / Ingot on Anvil */}
              <motion.path
                d="M352 287 L414 287 L424 296 L346 296 Z"
                stroke="#2B150A"
                strokeWidth="3"
                strokeLinejoin="round"
                animate={
                  prefersReducedMotion
                    ? { fill: "#F59E3D" }
                    : {
                        fill: ["#E76F2E", "#F59E3D", "#FFF099", "#F59E3D", "#E76F2E"],
                      }
                }
                transition={{
                  duration: 1.9,
                  times: [0, 0.45, 0.54, 0.72, 1],
                  repeat: Infinity,
                }}
              />
            </motion.g>
          </g>

          {/* Hephaestus Cut-Paper Puppet Figurine */}
          <g filter="url(#hephaestus-paper-shadow)">
            {/* Back Leg & Greave */}
            <path
              d="M172 342 L198 342 L194 424 L164 424 Z"
              fill="#B97B4A"
              stroke="#211611"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Front Leg & Sandal */}
            <path
              d="M214 340 L246 340 L256 424 L222 424 Z"
              fill="#CE8C57"
              stroke="#211611"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Left Support Arm holding Tongs onto the ingot */}
            <g>
              <path
                d="M236 226 L296 270 L286 286 L224 246 Z"
                fill="#CE8C57"
                stroke="#211611"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Tongs */}
              <path
                d="M286 274 L350 291 L348 296 L284 280 Z"
                fill="#4D4542"
                stroke="#181210"
                strokeWidth="3"
              />
            </g>

            {/* Articulated Torso + Head Group (leans into each strike) */}
            <motion.g
              style={{ transformOrigin: "208px 330px" }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [0, -7, 6, 0, 0] }
              }
              transition={{
                duration: 1.9,
                times: [0, 0.36, 0.53, 0.74, 1],
                repeat: Infinity,
                ease: [0.22, 0.9, 0.3, 1],
              }}
            >
              {/* Terracotta Exomis Tunic */}
              <path
                d="M160 202 L248 214 L264 344 L152 344 Z"
                fill="#BD3E33"
                stroke="#211611"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Tunic fold line */}
              <path
                d="M188 216 L176 340 M216 224 L212 340"
                stroke="#7D241C"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Leather Forge Apron */}
              <path
                d="M174 246 L246 246 L254 352 L168 352 Z"
                fill="#7D4C29"
                stroke="#211611"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Bronze Belt Plate */}
              <rect
                x="166"
                y="264"
                width="84"
                height="16"
                rx="4"
                fill="#D9942A"
                stroke="#211611"
                strokeWidth="3.5"
              />

              {/* Head + Beard + Artisan Headband */}
              <motion.g
                style={{ transformOrigin: "206px 195px" }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: [0, -5, 5, 0, 0] }
                }
                transition={{
                  duration: 1.9,
                  times: [0, 0.36, 0.53, 0.74, 1],
                  repeat: Infinity,
                }}
              >
                {/* Neck & Face Profile */}
                <path
                  d="M182 138 C182 114 226 114 232 142 L238 158 L231 164 L232 182 C226 196 196 202 184 190 Z"
                  fill="#D6945E"
                  stroke="#211611"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Sculpted Beard */}
                <path
                  d="M214 168 L234 172 L240 198 L220 214 L196 202 L192 178 Z"
                  fill="#3B251A"
                  stroke="#1B110C"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Curly Hair */}
                <path
                  d="M174 148 C166 122 188 104 218 110 C236 114 242 132 232 142 C216 134 196 136 184 156 Z"
                  fill="#3B251A"
                  stroke="#1B110C"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Gold Craftsman Fillet / Headband */}
                <path
                  d="M178 134 Q206 124 235 135"
                  fill="none"
                  stroke="#E0A134"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                {/* Eye */}
                <circle cx="222" cy="150" r="3" fill="#1B110C" />
              </motion.g>

              {/* Articulated Hammer Arm + Bronze Hammer (Shoulder Pivot!) */}
              <motion.g
                style={{ transformOrigin: "194px 218px" }}
                animate={
                  prefersReducedMotion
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
                {/* Shoulder Pauldron */}
                <circle
                  cx="194"
                  cy="218"
                  r="19"
                  fill="#D9942A"
                  stroke="#211611"
                  strokeWidth="3.5"
                />
                {/* Upper & Forearm */}
                <path
                  d="M188 214 L268 232 L262 254 L182 238 Z"
                  fill="#D6945E"
                  stroke="#211611"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Hammer Shaft */}
                <path
                  d="M254 248 L368 188 L374 200 L260 260 Z"
                  fill="#6E4424"
                  stroke="#211611"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Heavy Bronze Hammer Head */}
                <path
                  d="M342 158 L392 184 L374 218 L324 192 Z"
                  fill="#C47D27"
                  stroke="#211611"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M348 164 L386 184 L380 194 L342 174 Z"
                  fill="#E8AF4A"
                />
              </motion.g>
            </motion.g>
          </g>

          {/* Synchronized Ambient Anvil Sparks on Beat */}
          {!prefersReducedMotion && (
            <g>
              {SPARK_OFFSETS.map((spark, idx) => (
                <motion.polygon
                  key={`loop-spark-${idx}`}
                  points="0,-7 5,0 0,7 -5,0"
                  fill={idx % 2 === 0 ? "#FFE27A" : "#EE7B66"}
                  stroke="#2B150A"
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

          {/* Extra User-Triggered Spark Burst on Click */}
          {burstKey > 0 && !prefersReducedMotion && (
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
      </div>

      {/* Caption & Interactive Strike Counter Below Frame (Zero image text overlay) */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[var(--ink-secondary)]">
        <span>
          Plate I · Hephaestus at the Forge (click stage to strike the anvil)
        </span>
        {strikes > 0 && (
          <span className="tabular-nums rounded-full bg-[var(--accent-bronze-soft)] px-2.5 py-0.5 font-semibold text-[var(--on-bronze-soft)]">
            {strikes} {strikes === 1 ? "strike" : "strikes"} forged
          </span>
        )}
      </div>
    </div>
  );
}
