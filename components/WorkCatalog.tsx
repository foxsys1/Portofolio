"use client";

import { useState } from "react";
import Link from "next/link";
import { WORK_PROJECTS, type WorkCategory } from "@/lib/data";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

const CATEGORIES: WorkCategory[] = ["All", "AI & Systems", "ML Benchmarks", "Backend & Web"];

export default function WorkCatalog() {
  const [category, setCategory] = useState<WorkCategory>("All");
  const { triggerSfx } = useCrt();

  const filtered =
    category === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((p) => p.category === category);

  return (
    <div>
      {/* RPG Quest-Log Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setCategory(cat);
                triggerSfx("select");
              }}
              className={`pixel-btn !min-h-[42px] text-xs ${
                active ? "pixel-btn-primary" : ""
              }`}
            >
              {active ? `▶ ${cat}` : cat}
            </button>
          );
        })}
      </div>

      {/* Explicit Empty State Guard */}
      {filtered.length === 0 ? (
        <div className="pixel-box-dark p-6 text-center">
          <p className="font-pixel-ui text-sm text-[var(--warm)]">
            NO QUESTS MATCHED FILTER: {category}
          </p>
          <button
            type="button"
            onClick={() => setCategory("All")}
            className="pixel-btn mt-4 text-xs"
          >
            RESET FILTER
          </button>
        </div>
      ) : (
        <div
          data-equal-row="work-catalog"
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="pixel-box flex h-full flex-col justify-between p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                {/* Quest Header Strip */}
                <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-3">
                  <span className="font-pixel-ui text-xs text-[var(--gold-bright)]">
                    [{project.questCode}] // {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--surface-2)] px-2 py-0.5 font-pixel-ui text-[12px] text-[var(--accent)]">
                    <PixelIcon name="status-online" size={16} />
                    {project.statusBadge}
                  </span>
                </div>

                {/* Emblem Well + Title */}
                <div className="mt-4 flex items-start gap-4">
                  <div className="pixel-box-dark flex h-16 w-16 shrink-0 items-center justify-center p-1.5">
                    <img
                      src={project.spriteSrc}
                      width={48}
                      height={48}
                      alt={project.spriteAlt}
                      className="pixelated h-12 w-12"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-pixel-ui text-sm leading-snug text-[var(--ink)] sm:text-base">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 font-pixel-term text-lg text-[var(--accent)]">
                      {project.keyMetric.label}: {project.keyMetric.value}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[var(--ink-muted)]">{project.summary}</p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 6).map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-0.5 font-pixel-term text-base leading-tight text-[var(--ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t-2 border-[var(--border-strong)] pt-4">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={() => triggerSfx("select")}
                  className="pixel-btn pixel-btn-primary text-xs"
                >
                  <span>INSPECT LOG</span>
                  <PixelIcon name="arrow-right" size={16} />
                </Link>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => triggerSfx("select")}
                    className="pixel-btn text-xs"
                  >
                    <PixelIcon name="github" size={16} />
                    <span>SOURCE</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
