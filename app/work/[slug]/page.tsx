import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import TalosAutomatonDiorama from "@/components/dioramas/TalosAutomatonDiorama";
import AthenaBoardDiorama from "@/components/dioramas/AthenaBoardDiorama";
import { WORK_PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) return { title: "Work Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = WORK_PROJECTS.findIndex((item) => item.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const project = WORK_PROJECTS[idx];
  const prevProject =
    WORK_PROJECTS[(idx - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length];
  const nextProject = WORK_PROJECTS[(idx + 1) % WORK_PROJECTS.length];

  const actCards = [
    { label: "Act I · The Spark", title: "Context & Problem", body: project.acts.spark },
    { label: "Act II · At the Anvil", title: "Key Engineering Decisions", body: project.acts.anvil },
    { label: "Act III · The Mechanism", title: "How It Works", body: project.acts.mechanism },
    { label: "Act IV · The Proof", title: "Measured Outcome", body: project.acts.proof },
  ];

  return (
    <PageTransition>
      <article className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-paper)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Forged Works</span>
        </Link>

        {/* Case Study Header */}
        <header className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--accent-terracotta-soft)] px-3 py-1 text-xs font-semibold text-[var(--on-terracotta-soft)]">
                Case Study {project.numeral} · {project.category}
              </span>
              <span className="rounded-full bg-[var(--accent-aegean-soft)] px-3 py-1 text-xs font-semibold text-[var(--on-aegean-soft)]">
                {project.keyMetric.value}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)]">
              {project.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
              {project.narrationLead}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--surface-paper)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <div className="mt-6">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-aegean)] px-5 py-2.5 text-sm font-semibold text-[var(--on-aegean)] transition-transform hover:-translate-y-0.5"
                >
                  <span>Inspect {project.repoLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-6">
            {project.dioramaKey === "talos" && <TalosAutomatonDiorama />}
            {project.dioramaKey === "athena" && <AthenaBoardDiorama />}
            {(project.dioramaKey === "agora" ||
              project.dioramaKey === "community") && (
              <div className="rounded-3xl bg-[var(--surface-paper)] p-6 shadow-[var(--shadow-card)] sm:p-7">
                <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
                  System Highlights
                </span>
                <div className="mt-4 space-y-3">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[var(--surface-paper-high)] p-4"
                    >
                      <div className="text-xs font-semibold text-[var(--ink-subtle)]">
                        {item.label}
                      </div>
                      <div className="mt-1 text-base font-bold text-[var(--ink-primary)]">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* 4-Act Narrated Breakdown */}
        <section aria-label="Four-act engineering story" className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {actCards.map((act) => (
            <div
              key={act.label}
              className="paper-card min-w-0 rounded-3xl p-6 sm:p-7"
            >
              <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
                {act.label}
              </span>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                {act.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                {act.body}
              </p>
            </div>
          ))}
        </section>

        {/* Optional Chess Benchmark Bars */}
        {project.chessBars && (
          <section className="mt-10 rounded-3xl bg-[var(--surface-paper)] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Chronological Hold-out Scoreboard
              </h2>
              <span className="tabular-nums text-xs font-semibold text-[var(--ink-secondary)]">
                38,148 train / 3,799 test
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {project.chessBars.map((bar) => (
                <div
                  key={bar.name}
                  className="rounded-2xl bg-[var(--surface-paper-high)] p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-sm font-bold">
                    <span className="text-[var(--ink-primary)]">{bar.name}</span>
                    <span
                      className={`tabular-nums ${
                        bar.best
                          ? "text-[var(--accent-aegean)]"
                          : "text-[var(--ink-secondary)]"
                      }`}
                    >
                      {bar.score}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-paper-deep)]">
                    <div
                      style={{ width: `${bar.pct}%` }}
                      className={`h-full rounded-full ${
                        bar.best
                          ? "bg-[var(--accent-aegean)]"
                          : "bg-[var(--accent-bronze)]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Platform Sub-Items */}
        {project.subItems && (
          <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.subItems.map((sub) => (
              <div
                key={sub.id}
                className="rounded-3xl bg-[var(--surface-paper)] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {sub.title}
                  </h2>
                  {sub.period && (
                    <span className="tabular-nums text-xs font-semibold text-[var(--accent-bronze)]">
                      {sub.period}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-[var(--accent-aegean)]">
                  {sub.roleOrScope}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {sub.detail}
                </p>
                {sub.metrics && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sub.metrics.map((m) => (
                      <span
                        key={m.k}
                        className="rounded-full bg-[var(--surface-paper-high)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        {m.k}: {m.v}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Chapter Turner Pagination (Prev / Next Case Study) */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="paper-card paper-card-interactive group flex min-w-0 flex-col justify-between rounded-2xl p-5"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Previous Work</span>
            </span>
            <span className="mt-2 font-display text-lg font-semibold text-[var(--ink-primary)]">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="paper-card paper-card-interactive group flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
              <span>Next Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 font-display text-lg font-semibold text-[var(--ink-primary)]">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
