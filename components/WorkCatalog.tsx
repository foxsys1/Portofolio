"use client";

import { useState } from "react";
import Link from "next/link";
import { WORK_PROJECTS, type WorkCategory } from "@/lib/data";

const CATEGORIES: WorkCategory[] = ["All", ...Array.from(new Set(WORK_PROJECTS.map((p) => p.category)))];

export default function WorkCatalog() {
  const [category, setCategory] = useState<WorkCategory>("All");

  const filtered = category === "All" ? WORK_PROJECTS : WORK_PROJECTS.filter((p) => p.category === category);

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border-terrace pb-3 mb-4">
        <div>
          <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Quests :: Engineering Case Studies`}</p>
          <h2 className="mt-2 font-zodiak text-[clamp(1.1rem,2vw,1.6rem)] leading-tight text-ink">
            Verified Engineering Quests
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-sm border px-3 py-1 font-satoshi text-xs tracking-tighter uppercase transition-colors ${
                category === cat
                  ? "border-terracotta bg-terracotta-light text-ink"
                  : "border-border-terrace bg-kraft-mat text-ink-muted hover:border-terracotta"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" data-equal-row="work-grid">
        {filtered.map((project) => (
          <article key={project.slug} className="border border-border-terrace bg-papyrus-light p-5 rounded-sm flex flex-col h-full">
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col gap-3 h-full"
            >
              <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-sm overflow-hidden border border-border-terrace bg-kraft-mat mb-2 group-hover:border-terracotta transition-colors">
                <img
                  src={project.spriteSrc}
                  width={96}
                  height={96}
                  alt={project.spriteAlt}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
                  [{project.questCode}]
                </span>
                <span className="font-zodiak text-lg text-ink group-hover:text-terracotta transition-colors">
                  {project.numeral}. {project.title}
                </span>
              </div>
              <p className="mt-auto text-sm leading-relaxed text-ink-muted">{project.tagline}</p>
              <span className="mt-3 inline-flex items-center gap-2 border border-terracotta bg-terracotta-light px-3 py-1 font-satoshi text-xs text-ink rounded-sm">
                Read Case Study &#x2192;
              </span>
            </Link>
          </article>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className="font-satoshi text-xs text-ink-muted">{filtered.length}</span>
        <span className="font-satoshi text-xs text-terracotta">quests verified</span>
      </div>
    </section>
  );
}
