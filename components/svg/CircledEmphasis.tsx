"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";

interface CircledEmphasisProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function CircledEmphasis({
  children,
  className = "",
  delay = 0.14,
}: CircledEmphasisProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span
      data-svg-mark="circled-emphasis"
      className={`relative inline-block px-2 py-0.5 ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 180 68"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] -rotate-[3deg] overflow-visible select-none"
      >
        {/* Primary hand-drawn fountain-pen loop */}
        <motion.path
          d="M24 14 C62 3, 132 4, 162 19 C179 29, 176 50, 150 58 C114 68, 42 66, 16 51 C-2 41, 4 19, 34 11"
          stroke="#A85C33"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0 : MOTION_DURATION,
            delay: prefersReducedMotion ? 0 : delay,
            ease: MOTION_EASE,
          }}
        />
        {/* Secondary offset ink overlap */}
        <motion.path
          d="M32 10 C78 5, 140 8, 166 23 C181 33, 174 52, 144 60 C106 67, 46 63, 21 49 C6 40, 10 22, 42 14"
          stroke="#A85C33"
          strokeOpacity={0.55}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: prefersReducedMotion ? 0 : MOTION_DURATION,
            delay: prefersReducedMotion ? 0 : delay + 0.08,
            ease: MOTION_EASE,
          }}
        />
      </svg>
    </span>
  );
}
