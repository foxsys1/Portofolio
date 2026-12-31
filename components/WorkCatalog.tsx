"use client";

import { useState } from "react";
import {
  WORK_CATEGORIES,
  WORK_PROJECTS,
  type WorkCategory,
} from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import ProjectWindowCard from "@/components/ProjectWindowCard";

export default function WorkCatalog() {
  const [category, setCategory] = useState<WorkCategory>("ALL");
  const { sfx } = useTheme();

  const filtered =
    category === "ALL"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((p) => p.category === category);

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="rpg-box flex h-12 w-12 items-center justify-center bg-[#0F1820] text-[#E6B83A]">
            <PixelIcon name="folder" size={28} />
          </div>
          <h1 className="font-display flex flex-wrap items-center gap-3 text-xl leading-relaxed text-[var(--ink)] sm:text-3xl">
            <span>MY</span>{" "}
            <span className="inline-block -rotate-2 border-4 border-[#09101A] bg-[#E6B83A] px-3 py-1.5 text-[#16120B] shadow-[5px_5px_0_var(--shadow-hard)]">
              PROJECTS
            </span>
          </h1>
        </div>

        <p className="max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
          Real shipped systems, handwritten Go/Gin APIs, and leak-free ML benchmarks.
          Zero empty n8n stubs. Zero vibe coding.
        </p>

        <div className="rpg-chip inline-flex items-center gap-2 border-[#8A6210] bg-[#E6B83A] px-3 py-1.5 text-xs font-bold text-[#16120B] uppercase">
          <PixelIcon name="zap" size={14} />
          <span>STATUS: BUILDING // ZERO VIBECODE</span>
        </div>
      </header>

      <hr className="rpg-divider-chain" />

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5"
      >
        {WORK_CATEGORIES.map((cat) => {
          const active = cat === category;
          const count =
            cat === "ALL"
              ? WORK_PROJECTS.length
              : WORK_PROJECTS.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setCategory(cat);
                sfx("toggle");
              }}
              className={`rpg-btn px-3.5 py-2 text-xs ${
                active ? "rpg-btn-cyan" : "rpg-btn-surface"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`border border-[#09101A] px-1.5 py-0.5 text-[10px] leading-none ${
                  active
                    ? "bg-[#E6B83A] text-[#16120B]"
                    : "bg-[#0F1820] text-[#34D5FF]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Balanced 2-Column Window Catalog */}
      {filtered.length === 0 ? (
        <div className="rpg-frame-shelter p-8 text-center">
          <p className="font-display text-xs text-[var(--ink)]">
            NO PROJECTS IN {category}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              sfx("click");
            }}
            className="rpg-btn rpg-btn-gold mt-4 px-4 py-2 text-xs"
          >
            SHOW ALL ({WORK_PROJECTS.length})
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectWindowCard key={project.slug} project={project} />
          ))}
        </div>
      )}

      {/* Footer Telemetry Line */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
        <span className="rpg-chip border-[#8A6210] bg-[#E6B83A] px-2.5 py-1 text-[#16120B]">
          [01]
        </span>
        <span>
          SHOWING {filtered.length} OF {WORK_PROJECTS.length} VERIFIED PROJECTS
        </span>
      </div>
    </div>
  );
}
