"use client";

import { useState } from "react";
import { WORK_PROJECTS } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import ProjectWindowCard from "@/components/ProjectWindowCard";

const PAGE_SIZE = 4;

export default function WorkCatalog() {
  const [page, setPage] = useState(1);
  const { sfx } = useTheme();

  const totalPages = Math.ceil(WORK_PROJECTS.length / PAGE_SIZE);
  const pageItems = WORK_PROJECTS.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    sfx("toggle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      {/* Monolithic Header */}
      <header className="space-y-2">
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
          Shipped systems, layered Go/Gin APIs, and leak-free ML benchmarks with full
          validation notes.
        </p>
      </header>

      <hr className="rw-divider-pipe" />

      {/* Balanced 2x2 Window Catalog */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {pageItems.map((project, idx) => (
          <ProjectWindowCard
            key={project.slug}
            project={project}
            wide={pageItems.length % 2 === 1 && idx === pageItems.length - 1}
          />
        ))}
      </div>

      {/* Pagination Bar */}
      <nav
        aria-label="Projects pagination"
        className="flex flex-wrap items-center justify-between gap-3 pt-1"
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
            className="rw-btn rw-btn-stone px-3 py-2 text-xs disabled:pointer-events-none disabled:opacity-40"
          >
            &lt; PREV
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
            const active = p === page;
            return (
              <button
                key={p}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => goToPage(p)}
                className={`rw-btn px-3 py-2 text-xs tabular-nums ${
                  active ? "rw-btn-active" : "rw-btn-stone"
                }`}
              >
                [0{p}]
              </button>
            );
          })}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
            className="rw-btn rw-btn-stone px-3 py-2 text-xs disabled:pointer-events-none disabled:opacity-40"
          >
            NEXT &gt;
          </button>
        </div>

        <span className="text-xs font-bold tracking-wider text-[var(--text-secondary)] uppercase tabular-nums">
          PAGE {page} OF {totalPages} {"//"} {WORK_PROJECTS.length} PROJECTS
        </span>
      </nav>
    </div>
  );
}
