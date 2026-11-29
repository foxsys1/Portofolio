"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface KraftStageFrameProps {
  ratio?: "4/3" | "16/10";
  caption?: string;
  badge?: string;
  interactive?: boolean;
  onStageClick?: () => void;
  ariaLabel?: string;
  children: (tilt: { x: number; y: number }, reducedMotion: boolean) => ReactNode;
}

export default function KraftStageFrame({
  ratio = "16/10",
  caption,
  badge,
  interactive = false,
  onStageClick,
  ariaLabel,
  children,
}: KraftStageFrameProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 6 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const ratioClass = ratio === "4/3" ? "aspect-[4/3]" : "aspect-[16/10]";

  return (
    <div className="min-w-0">
      <div className="kraft-mat">
        <div
          role={interactive ? "button" : undefined}
          tabIndex={interactive ? 0 : undefined}
          onClick={interactive ? onStageClick : undefined}
          onKeyDown={
            interactive
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onStageClick?.();
                  }
                }
              : undefined
          }
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          aria-label={ariaLabel}
          className={`group relative w-full overflow-hidden rounded-[12px] border border-[var(--border-bark)] bg-[#2A1E16] select-none ${ratioClass} ${
            interactive ? "cursor-pointer" : ""
          }`}
        >
          <motion.div
            className="h-full w-full"
            animate={{
              scale: 1.01,
            }}
          >
            {children(tilt, prefersReducedMotion)}
          </motion.div>
        </div>
      </div>

      {(caption || badge) && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[var(--ink-secondary)]">
          {caption && <span>{caption}</span>}
          {badge && (
            <span className="tabular-nums rounded-[6px] border border-[var(--border-bark)] bg-[var(--accent-bronze-soft)] px-2 py-0.5 font-semibold text-[var(--on-bronze-soft)]">
              {badge}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
