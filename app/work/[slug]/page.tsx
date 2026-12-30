import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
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
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        {/* Back Nav + Command Prompt */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/work" className="pixel-btn !min-h-[40px] text-xs">
            <PixelIcon name="arrow-left" size={16} />
            <span>BACK TO QUESTS</span>
          </Link>
          <span className="font-pixel-term text-lg text-[var(--accent)]">
            $ cat /var/log/projects/{project.slug}.log
          </span>
        </div>

        {/* Header Cartridge */}
        <header className="pixel-box p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-3">
            <span className="font-pixel-ui text-xs text-[var(--gold-bright)]">
              [{project.questCode}] // {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--surface-2)] px-2.5 py-0.5 font-pixel-ui text-xs text-[var(--accent)]">
              <PixelIcon name="status-online" size={16} />
              {project.statusBadge}
            </span>
          </div>

          <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row">
            <div className="pixel-box-dark flex h-20 w-20 shrink-0 items-center justify-center p-2">
              <img
                src={project.spriteSrc}
                width={64}
                height={64}
                alt={project.spriteAlt}
                className="pixelated h-16 w-16"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="font-pixel-display text-[clamp(1rem,2vw,1.45rem)] leading-[1.6] text-[var(--ink)]">
                {project.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* 3-Bay Telemetry Strip */}
          <div
            data-equal-row="project-highlights"
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {project.highlights.map((h) => (
              <div key={h.label} className="pixel-box-dark flex h-full flex-col justify-between p-3.5">
                <p className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">{h.label}</p>
                <p className="mt-1.5 font-pixel-term text-xl text-[var(--accent)]">{h.value}</p>
              </div>
            ))}
          </div>
        </header>

        {/* Optional CRT D2 Diagram */}
        {project.diagramBase && (
          <section className="pixel-box p-4 sm:p-5">
            <p className="mb-3 font-pixel-ui text-xs text-[var(--accent)]">
              {`// ARCHITECTURE DIAGRAM: ${project.diagramBase.toUpperCase()}-CRT.SVG`}
            </p>
            <div className="pixel-box-dark overflow-x-auto p-3">
              <img
                src={`/diagrams/${project.diagramBase}-crt.svg`}
                alt={`${project.title} CRT architecture diagram`}
                className="h-auto w-full min-w-[600px]"
              />
            </div>
          </section>
        )}

        {/* 2x2 Equal-Height System Log Breakdown */}
        <section
          data-equal-row="case-study-grid"
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {[
            { code: "[01:PROBLEM]", body: project.sections.problem },
            { code: "[02:ARCHITECTURE]", body: project.sections.architecture },
            { code: "[03:VERIFICATION]", body: project.sections.verification },
            { code: "[04:OUTCOME]", body: project.sections.outcome },
          ].map((block) => (
            <article key={block.code} className="pixel-box flex h-full flex-col p-5">
              <h2 className="font-pixel-ui text-xs text-[var(--gold-bright)]">{block.code}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">{block.body}</p>
            </article>
          ))}
        </section>

        {/* Optional Chess Hold-Out Segmented Bars */}
        {project.chessBars && (
          <section className="pixel-box p-5">
            <h2 className="font-pixel-ui text-xs text-[var(--accent)]">
              {"// CHRONOLOGICAL HOLD-OUT COMPARISON (3,799 LOCKED GAMES)"}
            </h2>
            <div className="mt-4 space-y-3.5">
              {project.chessBars.map((bar) => (
                <div key={bar.name} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel-ui text-xs text-[var(--ink)]">{bar.name}</span>
                    <span
                      className={`font-pixel-term text-xl ${
                        bar.best ? "text-[var(--accent)]" : "text-[var(--gold)]"
                      }`}
                    >
                      {bar.score}
                    </span>
                  </div>
                  <div className="pixel-bar-track" aria-hidden="true">
                    <div
                      className={bar.best ? "pixel-bar-fill" : "pixel-bar-fill-muted"}
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Sub-Modules */}
        {project.subItems && (
          <section className="space-y-4">
            <h2 className="font-pixel-ui text-xs text-[var(--accent)]">
              {"// INCLUDED SUB-MODULES"}
            </h2>
            <div
              data-equal-row="sub-items"
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {project.subItems.map((sub) => (
                <div
                  key={sub.id}
                  className="pixel-box flex h-full flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-pixel-ui text-xs text-[var(--ink)]">{sub.title}</h3>
                      {sub.period && (
                        <span className="font-pixel-term text-base text-[var(--gold)]">
                          {sub.period}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-pixel-ui text-[12px] text-[var(--accent)]">
                      {sub.role}
                    </p>
                    <p className="mt-2.5 text-sm text-[var(--ink-muted)]">{sub.detail}</p>
                  </div>
                  {sub.repoUrl && (
                    <div className="mt-4">
                      <a
                        href={sub.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pixel-btn !min-h-[38px] text-xs"
                      >
                        <PixelIcon name="github" size={16} />
                        <span>VIEW REPO</span>
                        <PixelIcon name="arrow-up-right" size={16} />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tags & Repo Footer */}
        <footer className="pixel-box flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-pixel-term text-base leading-none text-[var(--ink)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="pixel-btn pixel-btn-primary shrink-0 text-xs"
            >
              <PixelIcon name="github" size={16} />
              <span>{project.repoLabel ?? "VIEW SOURCE"}</span>
              <PixelIcon name="arrow-up-right" size={16} />
            </a>
          )}
        </footer>
      </div>
    </PageTransition>
  );
}
