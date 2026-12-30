"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WORK_PROJECTS, type WorkCategory } from "@/lib/data";

const CATEGORIES: WorkCategory[] = ["All", "AI & Systems", "ML Benchmarks", "Backend & Web"];

export default function WorkCatalog() {
  const [filter, setFilter] = useState<WorkCategory>("All");
  const projects =
    filter === "All" ? WORK_PROJECTS : WORK_PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
              filter === cat
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="studio-card studio-card-hover flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[#14110F] p-1.5">
                    <img
                      src={project.spriteSrc}
                      alt={project.spriteAlt}
                      width={44}
                      height={44}
                      className="pixelated h-11 w-11"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {project.numeral} · {project.category}
                    </span>
                    <h2 className="mt-0.5 font-display text-xl font-bold leading-snug text-[var(--ink)]">
                      {project.title}
                    </h2>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.summary}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                {project.highlights.slice(0, 2).map((h) => (
                  <div key={h.label}>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                      {h.label}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--ink)]">{h.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                <span>Read Case Study</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                >
                  <span>Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
