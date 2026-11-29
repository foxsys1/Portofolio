"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WORK_PROJECTS, type WorkCategory, type WorkProject } from "@/lib/data";
import TalosAutomatonDiorama from "@/components/dioramas/TalosAutomatonDiorama";
import AthenaBoardDiorama from "@/components/dioramas/AthenaBoardDiorama";
import AgoraForumDiorama from "@/components/dioramas/AgoraForumDiorama";
import MerchantWorkshopDiorama from "@/components/dioramas/MerchantWorkshopDiorama";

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
    return <AgoraForumDiorama compact />;
  }
  return <MerchantWorkshopDiorama compact />;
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
      {/* Category Filter Rail */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-bark)] pb-5">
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
                className={`cursor-pointer rounded-[10px] border px-4 py-2 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-[var(--accent-laurel)] bg-[var(--accent-laurel)] text-[var(--on-laurel)]"
                    : "border-[var(--border-bark)] bg-[var(--surface-plaque)] text-[var(--ink-secondary)] hover:bg-[var(--surface-vellum)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="tabular-nums text-sm font-medium text-[var(--ink-secondary)]">
          Showing {filtered.length === 0 ? 0 : startIdx + 1}-
          {Math.min(startIdx + PAGE_SIZE, filtered.length)} of {filtered.length}{" "}
          works
        </p>
      </div>

      {/* Equal-Height Paginated 2-Up Project Grid */}
      <div
        data-equal-row="work-grid"
        className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="plaque plaque-interactive flex h-full min-w-0 flex-col p-5 sm:p-6"
          >
            <CardArtwork project={project} />

            <div className="mt-5 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-[6px] border border-[var(--border-bark)] bg-[var(--accent-terracotta-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--on-terracotta-soft)]">
                  {project.numeral} · {project.category}
                </span>
                <span className="tabular-nums text-xs font-semibold text-[var(--accent-laurel)]">
                  {project.keyMetric.value}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--ink-primary)]">
                {project.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {project.narrationLead}
              </p>

              {/* Pinned Bottom Tags & Action */}
              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 border-t border-[var(--border-bark)] pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex w-full items-center justify-between rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-terracotta)] hover:bg-[var(--accent-terracotta)] hover:text-[var(--on-terracotta)]"
                  >
                    <span>Read 4-Act Case Study</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Bar */}
      <nav
        aria-label="Work catalog pagination"
        className="plaque flex flex-wrap items-center justify-between gap-4 px-5 py-3.5"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => navigateParams(activeCategory, currentPage - 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-kraft)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              const isCurrent = pageNum === currentPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => navigateParams(activeCategory, pageNum)}
                  className={`tabular-nums h-10 w-10 cursor-pointer rounded-[10px] border text-sm font-bold transition-colors ${
                    isCurrent
                      ? "border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-[var(--on-terracotta)]"
                      : "border-[var(--border-bark)] bg-[var(--surface-vellum)] text-[var(--ink-primary)] hover:bg-[var(--surface-kraft)]"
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
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-kraft)] disabled:cursor-not-allowed disabled:opacity-45"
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
