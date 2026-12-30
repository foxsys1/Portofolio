import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <nav className="flex items-center gap-4 text-sm">
        <Link
          href="/work"
          className="flex items-center gap-2 border border-border-terrace hover:border-terracotta px-3 py-1.5 rounded-sm transition-colors text-ink"
        >
          ← Back to Quests
        </Link>
      </nav>

      <header className="border border-border-terrace bg-papyrus-light p-6 rounded-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border-terrace pb-3 mb-4">
          <span className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
            [{project.questCode}] // {project.category}
          </span>
          <span className="flex items-center gap-1.5 border border-terracotta bg-terracotta-light px-2.5 py-0.5 font-satoshi text-xs text-ink">
            VERIFIED
          </span>
        </div>

        <div className="mt-5 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm overflow-hidden border border-border-terrace bg-kraft-mat">
            <img
              src={project.spriteSrc}
              width={96}
              height={96}
              alt={project.spriteAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="font-zodiak text-[clamp(1.1rem,2vw,1.6rem)] leading-tight text-ink">
              {project.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Telemetry strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3" data-equal-row="project-highlights">
          {project.highlights.map((h) => (
            <div key={h.label} className="border border-border-terrace bg-kraft-mat p-4 rounded-sm flex flex-col justify-between h-full">
              <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
                {h.label}
              </p>
              <p className="mt-1.5 font-zodiak text-xl text-ink">{h.value}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Case study grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2" data-equal-row="case-study-grid">
        {[
          { code: "01 PROBLEM", body: project.sections.problem },
          { code: "02 ARCHITECTURE", body: project.sections.architecture },
          { code: "03 VERIFICATION", body: project.sections.verification },
          { code: "04 OUTCOME", body: project.sections.outcome },
        ].map((block) => (
          <article key={block.code} className="border border-border-terrace bg-papyrus-light p-5 rounded-sm flex flex-col h-full">
            <h2 className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">
              {block.code}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{block.body}</p>
          </article>
        ))}
      </section>

      {/* Architecture diagram */}
      {project.diagramBase && (
        <section className="border border-border-terrace bg-kraft-mat p-5 rounded-sm">
          <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase mb-3">{`// Architecture Diagram: ${project.diagramBase}`}</p>
          <div className="overflow-x-auto">
            <img
              src={`/diagrams/${project.diagramBase}.svg`}
              alt={`${project.title} architecture diagram`}
              className="h-auto w-full min-w-[600px] block mx-auto"
            />
          </div>
        </section>
      )}

      {/* Sub-modules */}
      {project.subItems && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2" data-equal-row="sub-items">
          {project.subItems.map((sub) => (
            <div key={sub.id} className="border border-border-terrace bg-papyrus-light p-5 rounded-sm flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-satoshi text-sm text-ink">{sub.title}</h3>
                  {sub.period && <span className="font-satoshi text-xs text-terracotta">{sub.period}</span>}
                </div>
                <p className="mt-1 font-satoshi text-xs text-terracotta">{sub.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sub.detail}</p>
              </div>
              {sub.repoUrl && (
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={sub.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-terracotta bg-terracotta-light px-3 py-1 font-satoshi text-xs text-ink rounded-sm hover:border-bronze transition-colors"
                  >
                    View Repo →
                  </a>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Tags & repo footer */}
      <footer className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t-2 border-border-terrace pt-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-border-terrace bg-kraft-mat px-2.5 py-1 font-satoshi text-xs leading-none text-ink rounded-sm">
              {tag}
            </span>
          ))}
        </div>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-terracotta bg-terracotta-light px-4 py-1.5 font-satoshi text-xs text-ink rounded-sm hover:border-bronze transition-colors"
          >
            View Source →
          </a>
        )}
      </footer>
    </main>
  );
}
