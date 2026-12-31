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
      {/* oqexip_projects.png-inspired Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="nb-box flex h-12 w-12 items-center justify-center bg-[#FFFBE4] text-[#F5A623]">
            <PixelIcon name="folder" size={28} />
          </div>
          <h1 className="font-display flex flex-wrap items-center gap-3 text-xl leading-relaxed text-[var(--ink)] sm:text-3xl">
            <span>MY</span>{" "}
            <span className="inline-block -rotate-2 border-4 border-[var(--border)] bg-[#F8E71C] px-3 py-1.5 text-[#101010] shadow-[5px_5px_0_var(--shadow-color)]">
              PROJECTS
            </span>
          </h1>
        </div>

        <p className="max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
          Real shipped systems, handwritten Go/Gin APIs, and leak-free ML benchmarks.
          Zero empty n8n stubs. Zero vibe coding.
        </p>

        <div className="inline-flex items-center gap-2 border-[3px] border-[var(--border)] bg-[#F8E71C] px-3 py-1.5 text-xs font-bold text-[#101010] uppercase shadow-[4px_4px_0_var(--shadow-color)]">
          <PixelIcon name="zap" size={14} />
          <span>STATUS: BUILDING // ZERO VIBECODE</span>
        </div>
      </header>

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
              className={`nb-btn px-3.5 py-2 text-xs ${
                active
                  ? "bg-[#4A90E2] text-white"
                  : "bg-[var(--paper)] text-[var(--ink)]"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`border border-[#101010] px-1.5 py-0.5 text-[10px] leading-none ${
                  active ? "bg-[#F8E71C] text-[#101010]" : "bg-[#FFFBE4] text-[#101010]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Retro OS Window Catalog */}
      {filtered.length === 0 ? (
        <div className="nb-card bg-[var(--paper)] p-8 text-center">
          <p className="font-display text-xs text-[var(--ink)]">
            NO PROJECTS IN {category}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              sfx("click");
            }}
            className="nb-btn mt-4 bg-[#F8E71C] px-4 py-2 text-xs text-[#101010]"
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
        <span className="border-2 border-[var(--border)] bg-[#F8E71C] px-2.5 py-1 text-[#101010]">
          [01]
        </span>
        <span>
          SHOWING {filtered.length} OF {WORK_PROJECTS.length} VERIFIED PROJECTS
        </span>
      </div>
    </div>
  );
}
