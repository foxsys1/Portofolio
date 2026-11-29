"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/components/Reveal";

interface BrushUnderlineProps {
  className?: string;
}

/**
 * Terracotta gouache ink brush underline for display headline emphasis.
 */
export default function BrushUnderline({
  className = "",
}: BrushUnderlineProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 14"
      fill="none"
      aria-hidden="true"
      data-svg-mark="brush-underline"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[10px] w-full select-none ${className}`}
    >
      <motion.path
        d="M3 10 C56 3.5, 152 3, 237 9"
        stroke="#BD383F"
        strokeWidth="3.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.65,
          delay: prefersReducedMotion ? 0 : 0.16,
          ease: MOTION_EASE,
        }}
      />
    </svg>
  );
}
