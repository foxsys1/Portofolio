import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { WORK_PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return WORK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.tagline };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const sections = [
    { num: "01", label: "Problem", body: project.sections.problem },
    { num: "02", label: "Architecture", body: project.sections.architecture },
    { num: "03", label: "Verification", body: project.sections.verification },
    { num: "04", label: "Outcome", body: project.sections.outcome },
  ];

  return (
    <PageTransition>
      <article className="mx-auto w-full max-w-[980px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all work</span>
        </Link>

        <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[#14110F] p-2">
              <img
                src={project.spriteSrc}
                alt={project.spriteAlt}
                width={48}
                height={48}
                className="pixelated h-12 w-12"
              />
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {project.numeral} · {project.category}
              </span>
              <h1 className="mt-1 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                {project.title}
              </h1>
              <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--ink-muted)]">
                {project.summary}
              </p>
            </div>
          </div>
        </header>

        {/* Key Highlights Bar */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
          {project.highlights.map((h) => (
            <div key={h.label} className="bg-[var(--surface)] p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                {h.label}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--ink)]">{h.value}</div>
            </div>
          ))}
        </div>

        {/* Optional D2 Diagram */}
        {project.diagramBase && (
          <div className="studio-card mt-8 overflow-hidden p-4 sm:p-5">
            <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
              System Diagram · Compiled via D2
            </div>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3">
              <img
                src={`/diagrams/${project.diagramBase}-dark.svg`}
                alt={`${project.title} architecture diagram`}
                className="d2-dark mx-auto h-auto w-full min-w-[620px]"
              />
              <img
                src={`/diagrams/${project.diagramBase}-light.svg`}
                alt={`${project.title} architecture diagram`}
                className="d2-light mx-auto h-auto w-full min-w-[620px]"
              />
            </div>
          </div>
        )}

        {/* 4-Part Engineering Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {sections.map((s) => (
            <section key={s.num} className="studio-card p-6">
              <span className="font-mono text-xs text-[var(--accent)]">
                {s.num} · {s.label.toUpperCase()}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">{s.body}</p>
            </section>
          ))}
        </div>

        {/* Optional Chess Benchmark Bars */}
        {project.chessBars && (
          <section className="studio-card mt-8 p-6">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--sage)]">
              Chronological Hold-out Comparison (3,799 Test Games)
            </span>
            <div className="mt-4 space-y-3">
              {project.chessBars.map((bar) => (
                <div key={bar.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className={bar.best ? "font-bold text-[var(--ink)]" : "text-[var(--ink-muted)]"}>
                      {bar.name}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--gold)]">
                      {bar.score}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <div
                      className={`h-full rounded-full ${bar.best ? "bg-[var(--sage)]" : "bg-[var(--ink-subtle)]/60"}`}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Sub-Projects */}
        {project.subItems && (
          <section className="mt-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-[var(--ink)]">Included Modules</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.subItems.map((sub) => (
                <div key={sub.id} className="studio-card p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--ink)]">{sub.title}</h3>
                    {sub.period && (
                      <span className="font-mono text-xs text-[var(--ink-subtle)]">{sub.period}</span>
                    )}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[var(--accent)]">{sub.role}</div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">{sub.detail}</p>
                  {sub.repoUrl && (
                    <a
                      href={sub.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      <span>View repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer Tags & Source Link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--ink-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:opacity-90"
            >
              <span>Inspect on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </article>
    </PageTransition>
  );
}
