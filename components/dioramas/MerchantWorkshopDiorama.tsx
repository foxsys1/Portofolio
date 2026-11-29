"use client";

import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function MerchantWorkshopDiorama({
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
          : "Plate V · Mediterranean Merchant & Housing Craft: KosCheck Flutter client and GDGOC backend APIs."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/v3/workshop-bg.webp"
            alt="Sun-baked Mediterranean terracotta artisan courtyard overlooking limestone hills"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.04,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Connecting Golden REST Contract Thread */}
          <svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M 380 300 C 460 220, 540 220, 620 295"
              fill="none"
              stroke="#FFE082"
              strokeWidth="4.5"
              strokeDasharray="12 10"
              strokeLinecap="round"
              animate={
                reducedMotion ? undefined : { strokeDashoffset: [44, 0] }
              }
              transition={{ duration: 2.1, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* Left: Levitating KosCheck Architectural Blueprint Tablet */}
          <motion.div
            className="pointer-events-none absolute left-[12%] bottom-[8%] z-20 w-[37%]"
            animate={
              reducedMotion
                ? { x: 0, y: 0 }
                : { x: tilt.x * 0.65, y: [0, -8, 0] }
            }
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/workshop-tablet.webp"
              alt="Terracotta architectural house blueprint tablet"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-auto w-full object-contain"
            />
          </motion.div>

          {/* Right: Trade Amphora & Brass Compass Sprite */}
          <motion.div
            className="pointer-events-none absolute right-[10%] bottom-[7%] z-20 w-[41%]"
            animate={
              reducedMotion
                ? { x: 0, y: 0 }
                : { x: tilt.x * 0.75, y: tilt.y * 0.45, rotate: [-1.5, 1.5, -1.5] }
            }
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/dioramas/v3/sprites/workshop-amphora-compass.webp"
              alt="Classical terracotta amphora and brass merchant compass"
              style={{ filter: "var(--shadow-paper-cut)" }}
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </>
      )}
    </KraftStageFrame>
  );
}
