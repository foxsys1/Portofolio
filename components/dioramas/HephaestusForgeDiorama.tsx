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
          {/* Layer 0: Warm vaulted Greek stone forge interior */}
          <motion.img
            src="/assets/dioramas/v3/forge-bg.webp"
            alt="Cut-paper ancient Greek vaulted stone blacksmith forge with glowing kiln hearth"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.6,
              y: reducedMotion ? 0 : -tilt.y * 0.6,
              scale: 1.05,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/50 via-transparent to-[#241A13]/10"
          />

          {/* Layer 1: Forged Anvil & Stone Plinth */}
          <motion.div
            className="pointer-events-none absolute left-[43%] bottom-[4%] z-10 w-[44%]"
            animate={
              reducedMotion
                ? undefined
                : { y: [0, 0, 3, 0, 0] }
            }
            transition={{
              duration: 1.9,
              times: [0, 0.49, 0.55, 0.66, 1],
              repeat: Infinity,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/forge-anvil.webp"
              alt=""
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-auto w-full object-contain"
            />
          </motion.div>

          {/* Layer 2: Standing Hephaestus Sprite + Far-Side Articulated Hammer Arm */}
          <motion.div
            className="pointer-events-none absolute left-[19%] bottom-[6%] z-20 h-[78%] w-[46%]"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.75,
              y: reducedMotion ? 0 : tilt.y * 0.5,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <motion.div
              className="relative h-full w-full"
              style={{ transformOrigin: "24% 92%" }}
              animate={
                reducedMotion
                  ? undefined
                  : { rotate: [0, -1.6, 2.0, 0], y: [0, -2, 2, 0] }
              }
              transition={{
                duration: 1.9,
                times: [0, 0.4, 0.53, 1],
                repeat: Infinity,
                ease: [0.22, 0.9, 0.3, 1],
              }}
            >
              {/* Articulated Far-Arm Hammer emerging cleanly behind Hephaestus chest */}
              <motion.div
                className="absolute bottom-[57%] left-[19%] z-0 w-[46%]"
                style={{ transformOrigin: "10% 88%" }}
                animate={
                  reducedMotion
                    ? { rotate: 16 }
                    : { rotate: [12, -8, 36, 22, 12] }
                }
                transition={{
                  duration: 1.9,
                  times: [0, 0.38, 0.52, 0.72, 1],
                  repeat: Infinity,
                  ease: [0.22, 0.9, 0.3, 1],
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/dioramas/v3/sprites/hephaestus-hammer.webp"
                  alt=""
                  style={{ filter: "var(--shadow-paper-cut)" }}
                  className="h-auto w-full object-contain"
                />
              </motion.div>

              {/* Standing Craftsman Body Layer */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/dioramas/v3/sprites/hephaestus-body.webp"
                alt="Hephaestus craftsman sprite"
                style={{ filter: "var(--shadow-paper-cut)" }}
                className="relative z-10 h-full w-auto object-contain object-bottom"
              />
            </motion.div>
          </motion.div>

          {/* Layer 3: Synchronized Anvil Impact Sparks & Interactive Click Burst */}
          <svg
            viewBox="0 0 640 480"
            className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            aria-hidden="true"
          >
            {!reducedMotion && (
              <g>
                {SPARK_OFFSETS.map((spark, idx) => (
                  <motion.polygon
                    key={`loop-spark-${idx}`}
                    points="0,-7 5,0 0,7 -5,0"
                    fill={idx % 2 === 0 ? "#FFE27A" : "#CC5A43"}
                    stroke="#241A13"
                    strokeWidth="1.5"
                    initial={{ x: 392, y: 192, opacity: 0, scale: 0.3 }}
                    animate={{
                      x: [392, 392, 392 + spark.dx, 392 + spark.dx * 1.2],
                      y: [192, 192, 192 + spark.dy, 192 + spark.dy + 18],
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

            {burstKey > 0 && !reducedMotion && (
              <g key={`click-burst-${burstKey}`}>
                {SPARK_OFFSETS.map((spark, idx) => (
                  <motion.circle
                    key={`burst-${idx}`}
                    cx={392}
                    cy={192}
                    r={spark.size * 0.7}
                    fill="#FFF2A6"
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1.2 }}
                    animate={{
                      x: spark.dx * 1.5,
                      y: spark.dy * 1.4,
                      opacity: 0,
                      scale: 0.2,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                ))}
              </g>
            )}
          </svg>
        </>
      )}
    </KraftStageFrame>
  );
}
