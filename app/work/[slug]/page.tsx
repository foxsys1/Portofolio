import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
import { WORK_PROJECTS } from "@/lib/data";

const BAR_STYLES = {
  blue: "bg-[#4A90E2] text-white",
  coral: "bg-[#FF554D] text-white",
  pink: "bg-[#FF79C6] text-[#101010]",
  yellow: "bg-[#F8E71C] text-[#101010]",
  mint: "bg-[#50E3C2] text-[#101010]",
} as const;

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
  const index = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = WORK_PROJECTS[index];
  const prevProject =
    WORK_PROJECTS[(index - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length];
  const nextProject = WORK_PROJECTS[(index + 1) % WORK_PROJECTS.length];

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Back Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="nb-btn bg-[#4A90E2] px-3.5 py-2 text-xs text-white"
          >
            <PixelIcon name="arrow-left" size={14} />
            <span>BACK TO PROJECTS</span>
          </Link>

          <span className="border-2 border-[var(--border)] bg-[#FFFBE4] px-3 py-1 text-xs font-bold text-[#101010] shadow-[3px_3px_0_var(--shadow-color)]">
            $ cat /builds/{project.slug}.md
          </span>
        </div>

        {/* Retro OS Header Window + Pixel Banner */}
        <article className="nb-sheet overflow-hidden bg-[var(--paper)]">
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-b-4 border-[var(--border)] px-4 py-2.5 ${BAR_STYLES[project.barColor]}`}
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#FFFEFA]" />
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#F8E71C]" />
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#50E3C2]" />
              </div>
              <span className="ml-2 text-xs font-bold uppercase">
                {project.category}
              </span>
            </div>
            <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2.5 py-0.5 text-[11px] font-bold text-[#101010]">
              APP_ID: {project.appId}
            </span>
          </div>

          <div className="space-y-6 p-5 sm:p-8">
            <div className="space-y-3">
              <span className="inline-block border-2 border-[#101010] bg-[#F8E71C] px-2.5 py-1 text-[11px] font-bold text-[#101010] uppercase shadow-[3px_3px_0_#101010]">
                {project.badge}
              </span>
              <h1 className="font-display text-lg leading-relaxed text-[var(--ink)] sm:text-2xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {project.tagline}
              </p>
            </div>

            {/* 640x360 Pixel Banner */}
            <div className="overflow-hidden border-[3px] border-[var(--border)] bg-[#101010] shadow-[6px_6px_0_var(--shadow-color)]">
              <img
                src={project.bannerSrc}
                width={640}
                height={360}
                alt={project.bannerAlt}
                className="pixelated aspect-video w-full object-cover"
              />
            </div>

            {/* Verified Metrics Table */}
            <div>
              <h2 className="font-display mb-3 text-xs text-[var(--ink)] sm:text-sm">
                VERIFIED METRICS
              </h2>
              <div className="overflow-x-auto border-[3px] border-[var(--border)] shadow-[4px_4px_0_var(--shadow-color)]">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-[3px] border-[var(--border)] bg-[#101010] text-[#F8E71C] uppercase">
                      <th className="px-3.5 py-2.5 font-bold">METRIC</th>
                      <th className="px-3.5 py-2.5 font-bold">VALUE</th>
                      <th className="px-3.5 py-2.5 font-bold">NOTE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-[var(--border)]/20 bg-[var(--paper)]">
                    {project.metrics.map((row) => (
                      <tr key={row.label}>
                        <td className="px-3.5 py-2.5 font-bold text-[var(--ink)]">
                          {row.label}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-2.5 font-bold text-[#1D5FB8] dark:text-[#63A8FF]">
                          {row.value}
                        </td>
                        <td className="px-3.5 py-2.5 text-[var(--ink-muted)]">
                          {row.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Primary Links */}
            <div className="flex flex-wrap gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-btn bg-[#334155] px-4 py-2.5 text-xs text-white"
                >
                  <PixelIcon name="github" size={15} />
                  <span>{project.repoLabel ?? "VIEW REPO"}</span>
                  <PixelIcon name="external-link" size={13} />
                </a>
              )}
              {project.labLink && (
                <Link
                  href={project.labLink}
                  className="nb-btn bg-[#50E3C2] px-4 py-2.5 text-xs text-[#101010]"
                >
                  <PixelIcon name="zap" size={15} />
                  <span>OPEN INTERACTIVE MESH SIM</span>
                </Link>
              )}
              {project.extraRepos?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-btn bg-[#FFFBE4] px-4 py-2.5 text-xs text-[#101010]"
                >
                  <PixelIcon name="git-branch" size={14} />
                  <span>{repo.label}</span>
                  <PixelIcon name="external-link" size={13} />
                </a>
              ))}
            </div>
          </div>
        </article>

        {/* Neo-Brutalist D2 Architecture Diagram */}
        <section className="nb-card overflow-hidden bg-[var(--paper)]">
          <div className="flex items-center justify-between border-b-[3px] border-[var(--border)] bg-[#50E3C2] px-4 py-2 text-[#101010]">
            <span className="flex items-center gap-2 text-xs font-bold uppercase">
              <PixelIcon name="cpu" size={15} />
              <span>ARCHITECTURE DIAGRAM (D2)</span>
            </span>
            <span className="text-[11px] font-bold">{project.diagramSrc}</span>
          </div>
          <div className="overflow-x-auto bg-[#FFFEFA] p-4">
            <img
              src={project.diagramSrc}
              alt={project.diagramAlt}
              className="h-auto w-full min-w-[660px]"
            />
          </div>
        </section>

        {/* 2x2 Narrative Breakdown */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { tag: "01 // PROBLEM", bg: "bg-[#FF554D] text-white", body: project.sections.problem },
            { tag: "02 // ARCHITECTURE", bg: "bg-[#4A90E2] text-white", body: project.sections.architecture },
            { tag: "03 // VERIFICATION", bg: "bg-[#F8E71C] text-[#101010]", body: project.sections.verification },
            { tag: "04 // OUTCOME", bg: "bg-[#50E3C2] text-[#101010]", body: project.sections.outcome },
          ].map((block) => (
            <div key={block.tag} className="nb-card flex flex-col overflow-hidden bg-[var(--paper)]">
              <div className={`border-b-[3px] border-[var(--border)] px-4 py-2 text-xs font-bold uppercase ${block.bg}`}>
                {block.tag}
              </div>
              <p className="p-4 text-sm leading-relaxed text-[var(--ink)]">
                {block.body}
              </p>
            </div>
          ))}
        </section>

        {/* Honest Failure & Tradeoff Log */}
        <section className="nb-card overflow-hidden bg-[var(--paper)]">
          <div className="flex items-center gap-2 border-b-[3px] border-[var(--border)] bg-[#FF554D] px-4 py-2.5 text-white">
            <PixelIcon name="warning" size={16} />
            <h2 className="text-xs font-bold tracking-wider uppercase">
              HONEST FAILURE &amp; TRADEOFF NOTES
            </h2>
          </div>
          <ul className="divide-y-2 divide-dashed divide-[var(--border)]/25 p-5">
            {project.honestTradeoffs.map((note, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[var(--ink)] first:pt-0 last:pb-0"
              >
                <span className="mt-0.5 shrink-0 border-2 border-[#101010] bg-[#F8E71C] px-1.5 py-0.5 text-[10px] font-bold text-[#101010]">
                  0{idx + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Optional Sub-Modules */}
        {project.subModules && (
          <section className="space-y-4">
            <h2 className="font-display text-xs text-[var(--ink)] sm:text-sm">
              INCLUDED REPOS &amp; SYSTEMS
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.subModules.map((sub) => (
                <div
                  key={sub.id}
                  className="nb-card flex flex-col justify-between bg-[var(--paper)] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--ink)]">{sub.title}</h3>
                      <span className="border-2 border-[#101010] bg-[#FFFBE4] px-2 py-0.5 text-[10px] font-bold text-[#101010]">
                        {sub.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#1D5FB8] dark:text-[#63A8FF]">{sub.role}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                      {sub.detail}
                    </p>
                  </div>
                  {sub.repoUrl && (
                    <div className="mt-4">
                      <a
                        href={sub.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="nb-btn bg-[#334155] px-3 py-2 text-[11px] text-white"
                      >
                        <PixelIcon name="github" size={14} />
                        <span>OPEN REPO</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Adjacent project navigation"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="nb-btn flex flex-col items-start gap-1 bg-[var(--paper)] p-4 text-left text-[var(--ink)]"
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--ink-muted)]">
              <PixelIcon name="arrow-left" size={13} />
              PREV // APP_ID: {prevProject.appId}
            </span>
            <span className="text-xs font-bold">{prevProject.title}</span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="nb-btn flex flex-col items-end gap-1 bg-[#F8E71C] p-4 text-right text-[#101010]"
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold">
              NEXT // APP_ID: {nextProject.appId}
              <PixelIcon name="arrow-right" size={13} />
            </span>
            <span className="text-xs font-bold">{nextProject.title}</span>
          </Link>
        </nav>
      </div>
    </PageTransition>
  );
}
