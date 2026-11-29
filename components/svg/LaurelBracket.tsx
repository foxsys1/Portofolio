"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/Reveal";

interface LaurelBracketProps {
  side: "left" | "right";
  delay?: number;
  className?: string;
}

/**
 * Hand-authored Greek olive-laurel sprig framing verified Hero metrics.
 * Lives in its own flex slot beside the metric so it never overlaps text.
 */
export default function LaurelBracket({
  side,
  delay = 0.12,
  className = "",
}: LaurelBracketProps) {
  const prefersReducedMotion = useReducedMotion();
  const isRight = side === "right";

  return (
    <svg
      viewBox="0 0 22 44"
      width={18}
      height={36}
      fill="none"
      aria-hidden="true"
      data-svg-mark={`laurel-${side}`}
      className={`pointer-events-none shrink-0 select-none ${
        isRight ? "-scale-x-100" : ""
      } ${className}`}
    >
      {/* Curved stem */}
      <motion.path
        d="M17 40 C7 32, 6 14, 15 4"
        stroke="#3D6C61"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.65,
          delay: prefersReducedMotion ? 0 : delay,
          ease: MOTION_EASE,
        }}
      />
      {/* Stylized cut-paper olive leaves */}
      <motion.g
        initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.42,
          delay: prefersReducedMotion ? 0 : delay + 0.15,
          ease: MOTION_EASE,
        }}
        fill="#3D6C61"
      >
        <path d="M10 31 C4 29, 2 25, 4 23 C8 24, 10 27, 10 31 Z" />
        <path d="M9 21 C3 19, 2 14, 5 12 C9 14, 10 18, 9 21 Z" />
        <path d="M12 12 C7 9, 7 5, 11 3 C14 6, 14 9, 12 12 Z" />
        <path d="M14 27 C17 25, 19 21, 17 19 C14 21, 13 24, 14 27 Z" />
        <path d="M13 17 C16 15, 18 11, 16 9 C13 11, 12 14, 13 17 Z" />
      </motion.g>
      {/* Small bronze-gold berry accent */}
      <circle cx="15" cy="36" r="1.8" fill="#D58E1A" />
    </svg>
  );
}
