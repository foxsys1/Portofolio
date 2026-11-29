"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Layers, TerminalSquare } from "lucide-react";
import { WORK_PROJECTS, type WorkCategory, type WorkProject } from "@/lib/data";
import TalosAutomatonDiorama from "@/components/dioramas/TalosAutomatonDiorama";
import AthenaBoardDiorama from "@/components/dioramas/AthenaBoardDiorama";

const CATEGORIES: WorkCategory[] = [
  "All",
  "AI & Agents",
  "ML Systems",
  "Campus Platforms",
];

const PAGE_SIZE = 2;

function CardArtwork({ project }: { project: WorkProject }) {
  if (project.dioramaKey === "talos") {
    return <TalosAutomatonDiorama compact />;
  }
  if (project.dioramaKey === "athena") {
    return <AthenaBoardDiorama compact />;
  }
  if (project.dioramaKey === "agora") {
    return (
      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-2xl bg-[var(--surface-paper)] p-5">
        <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-bronze)]">
          <span>The Agora · Production Web</span>
          <Layers className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[var(--surface-paper-high)] p-3 shadow-[var(--shadow-card)]">
            <div className="text-xs font-semibold text-[var(--accent-terracotta)]">
              2025–Present
            </div>
            <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
              FindIT! UGM
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              Frontend &amp; Team Lead
            </div>
          </div>
          <div className="rounded-xl bg-[var(--surface-paper-high)] p-3 shadow-[var(--shadow-card)]">
            <div className="text-xs font-semibold text-[var(--accent-aegean)]">
              2024–2025
            </div>
            <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
              KPU KMTETI
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              Head of Frontend
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-2xl bg-[var(--surface-paper)] p-5">
      <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent-aegean)]">
        <span>Community Systems · Client &amp; API</span>
        <TerminalSquare className="h-4 w-4" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[var(--surface-paper-high)] p-3 shadow-[var(--shadow-card)]">
          <div className="text-xs font-semibold text-[var(--accent-aegean)]">
            Mobile + REST
          </div>
          <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
            KosCheck
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
            Flutter client + API
          </div>
        </div>
        <div className="rounded-xl bg-[var(--surface-paper-high)] p-3 shadow-[var(--shadow-card)]">
          <div className="text-xs font-semibold text-[var(--accent-bronze)]">
            Study Case
          </div>
          <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
            GDGOC UGM
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-secondary)]">
            API &amp; E-Commerce
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") ?? "All";
  const activeCategory: WorkCategory = CATEGORIES.includes(
    rawCategory as WorkCategory
  )
    ? (rawCategory as WorkCategory)
    : "All";

  const filtered =
    activeCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage >= 1
      ? Math.min(parsedPage, totalPages)
      : 1;

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const visibleProjects = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const navigateParams = (nextCategory: WorkCategory, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextCategory !== "All") {
      params.set("category", nextCategory);
    }
    if (nextPage > 1) {
      params.set("page", String(nextPage));
    }
    const qs = params.toString();
    router.push(qs ? `/work?${qs}` : "/work", { scroll: true });
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const selected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => navigateParams(category, 1)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "bg-[var(--accent-aegean)] text-[var(--on-aegean)] shadow-[var(--shadow-card)]"
                    : "bg-[var(--surface-paper)] text-[var(--ink-secondary)] hover:bg-[var(--surface-paper-deep)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="tabular-nums text-sm font-medium text-[var(--ink-secondary)]">
          Showing {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filtered.length)} of{" "}
          {filtered.length} {filtered.length === 1 ? "work" : "works"}
        </p>
      </div>

      {/* 2-Column Paginated Case Study Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="paper-card paper-card-interactive flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-6"
          >
            <div className="min-w-0">
              <CardArtwork project={project} />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--accent-terracotta-soft)] px-3 py-1 text-xs font-semibold text-[var(--on-terracotta-soft)]">
                  {project.numeral} · {project.category}
                </span>
                <span className="tabular-nums text-xs font-semibold text-[var(--accent-aegean)]">
                  {project.keyMetric.value}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-[var(--ink-primary)]">
                {project.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {project.narrationLead}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--surface-paper)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4">
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex w-full items-center justify-between rounded-2xl bg-[var(--surface-paper)] px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-aegean-soft)] hover:text-[var(--on-aegean-soft)]"
              >
                <span>Read 4-Act Case Study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Explicit Pagination Bar */}
      <nav
        aria-label="Work pagination"
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--surface-paper)] px-4 py-3 sm:px-5"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => navigateParams(activeCategory, currentPage - 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-paper-high)] px-4 text-sm font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-card)] transition-colors hover:bg-[var(--surface-paper-deep)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => navigateParams(activeCategory, pageNum)}
                  className={`tabular-nums flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-sm font-bold transition-colors ${
                    isCurrent
                      ? "bg-[var(--accent-terracotta)] text-[var(--on-terracotta)]"
                      : "bg-[var(--surface-paper-high)] text-[var(--ink-primary)] hover:bg-[var(--surface-paper-deep)]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => navigateParams(activeCategory, currentPage + 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-paper-high)] px-4 text-sm font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-card)] transition-colors hover:bg-[var(--surface-paper-deep)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <span className="tabular-nums text-sm font-medium text-[var(--ink-secondary)]">
          Page {currentPage} of {totalPages}
        </span>
      </nav>
    </div>
  );
}
