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
      {/* Monolithic Header (Zero Tilted Comic Stickers) */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="rw-panel-recessed flex h-12 w-12 items-center justify-center text-[var(--accent-ochre)]">
            <PixelIcon name="folder" size={26} />
          </div>
          <h1 className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[0.88] tracking-[0.04em] text-[var(--text-primary)]">
            <span>MY</span>
            <span className="text-[var(--accent-ochre)]">PROJECTS</span>
          </h1>
        </div>

        <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          Real shipped systems, handwritten Go/Gin APIs, and leak-free ML benchmarks.
          Zero empty n8n stubs. Zero vibe coding.
        </p>

        <div className="rw-slot px-3 py-1.5 font-rpg text-xs font-bold text-[var(--accent-ochre)] uppercase">
          <PixelIcon name="zap" size={14} />
          <span>STATUS: BUILDING {"//"} ZERO VIBECODE</span>
        </div>
      </header>

      <hr className="rw-divider-pipe" />

      {/* Category Filter Buttons */}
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
              className={`rw-btn px-3.5 py-2 text-xs ${
                active ? "rw-btn-active" : "rw-btn-stone"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`border px-1.5 py-0.5 text-[10px] leading-none ${
                  active
                    ? "border-[#0A0B0D] bg-[#0A0B0D] text-[#EAE6DF]"
                    : "border-[var(--border-muted)] bg-[var(--bg-recessed)] text-[var(--accent-ochre)]"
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
        <div className="rw-panel-concrete p-8 text-center">
          <p className="font-display text-2xl text-[var(--text-primary)]">
            NO PROJECTS IN {category}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              sfx("click");
            }}
            className="rw-btn rw-btn-moss mt-4 px-4 py-2 text-xs"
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
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-bold tracking-wider text-[var(--text-secondary)] uppercase">
        <span className="rw-slot px-2.5 py-1 text-[var(--accent-ochre)]">[01]</span>
        <span>
          SHOWING {filtered.length} OF {WORK_PROJECTS.length} VERIFIED PROJECTS
        </span>
      </div>
    </div>
  );
}
