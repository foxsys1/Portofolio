import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
import CaseStudyMediaTabs from "@/components/CaseStudyMediaTabs";
import { KARMA_ICONS, WORK_PROJECTS, getRelicById } from "@/lib/data";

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
  const relic = getRelicById(project.relicId);
  const prevProject =
    WORK_PROJECTS[(index - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length];
  const nextProject = WORK_PROJECTS[(index + 1) % WORK_PROJECTS.length];

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-5 sm:px-6 sm:py-6">
        {/* Top Back Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="rw-btn rw-btn-stone px-3.5 py-2 text-xs"
          >
            <PixelIcon name="arrow-left" size={14} />
            <span>BACK TO PROJECTS</span>
          </Link>
        </div>

        {/* Main Shelter Sheet Header + Banner */}
        <article className="rw-panel-concrete overflow-hidden">
          <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <img
                src={KARMA_ICONS[project.karmaLevel]}
                width={18}
                height={18}
                alt=""
                aria-hidden="true"
                className="pixelated h-[18px] w-[18px] shrink-0"
              />
              <span className="font-rpg text-xs font-bold tracking-wider uppercase">
                {project.category}
              </span>
            </div>
            <span className="rw-slot px-2.5 py-0.5 text-[11px] font-bold uppercase">
              APP_ID: {project.appId}
            </span>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="space-y-3">
              <span className="rw-slot px-2.5 py-1 font-rpg text-[11px] font-bold text-[var(--accent-ochre)] uppercase">
                {project.badge}
              </span>
              <h1 className="font-display text-3xl leading-none text-[var(--text-primary)] sm:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.tagline}
              </p>
            </div>

            {/* 640x360 Rain World Pixel Diorama */}
            <div className="overflow-hidden border-2 border-[var(--border-muted)] bg-[#0A0B0D]">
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
              <h2 className="font-rpg mb-3 text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase">
                VERIFIED METRICS
              </h2>
              <div className="rw-panel-recessed overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="rw-header-strip text-[var(--accent-ochre)] uppercase">
                      <th className="px-3.5 py-2.5 font-rpg font-bold">METRIC</th>
                      <th className="px-3.5 py-2.5 font-rpg font-bold">VALUE</th>
                      <th className="px-3.5 py-2.5 font-rpg font-bold">NOTE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-muted)]/40">
                    {project.metrics.map((row) => (
                      <tr key={row.label}>
                        <td className="px-3.5 py-2.5 font-bold text-[var(--text-primary)]">
                          {row.label}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-2.5 font-bold text-[var(--accent-rain)]">
                          {row.value}
                        </td>
                        <td className="px-3.5 py-2.5 text-[var(--text-secondary)]">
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
                  rel="noopener noreferrer"
                  className="rw-btn rw-btn-stone px-4 py-2 text-xs"
                >
                  <PixelIcon name="github" size={15} />
                  <span>{project.repoLabel ?? "VIEW REPO"}</span>
                  <PixelIcon name="external-link" size={13} />
                </a>
              )}
              {project.labLink && (
                <Link
                  href={project.labLink}
                  className="rw-btn rw-btn-moss px-4 py-2 text-xs"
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
                  rel="noopener noreferrer"
                  className="rw-btn rw-btn-stone px-4 py-2 text-xs"
                >
                  <PixelIcon name="git-branch" size={14} />
                  <span>{repo.label}</span>
                  <PixelIcon name="external-link" size={13} />
                </a>
              ))}
            </div>
          </div>
        </article>

        {/* Streamlined Media Tabs: Architecture (default) & Lazy 3D Model */}
        <CaseStudyMediaTabs project={project} relic={relic} />

        {/* 2x2 Narrative Breakdown (Uniform Industrial Headers) */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { tag: "01 // PROBLEM", body: project.sections.problem },
            { tag: "02 // ARCHITECTURE", body: project.sections.architecture },
            { tag: "03 // VERIFICATION", body: project.sections.verification },
            { tag: "04 // OUTCOME", body: project.sections.outcome },
          ].map((block) => (
            <div
              key={block.tag}
              className="rw-panel-concrete flex flex-col overflow-hidden"
            >
              <div className="rw-header-strip px-4 py-2 font-rpg text-xs font-bold text-[var(--accent-ochre)] uppercase">
                {block.tag}
              </div>
              <p className="p-4 text-sm leading-relaxed text-[var(--text-primary)]">
                {block.body}
              </p>
            </div>
          ))}
        </section>

        {/* Honest Failure & Tradeoff Log */}
        <section className="rw-panel-concrete overflow-hidden">
          <div className="rw-header-strip flex items-center gap-2 px-4 py-2.5">
            <PixelIcon
              name="warning"
              size={16}
              className="text-[var(--accent-rust-text)]"
            />
            <h2 className="font-rpg text-xs font-bold tracking-wider text-[var(--accent-rust-text)] uppercase">
              HONEST FAILURE &amp; TRADEOFF NOTES
            </h2>
          </div>
          <ul className="divide-y divide-dashed divide-[var(--border-muted)]/60 p-5">
            {project.honestTradeoffs.map((note, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[var(--text-primary)] first:pt-0 last:pb-0"
              >
                <span className="rw-slot mt-0.5 shrink-0 px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)]">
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
            <h2 className="font-rpg text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase">
              INCLUDED REPOS &amp; SYSTEMS
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.subModules.map((sub) => (
                <div
                  key={sub.id}
                  className="rw-panel-concrete flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-rpg text-sm font-bold text-[var(--text-primary)]">
                        {sub.title}
                      </h3>
                      <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)]">
                        {sub.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[var(--accent-rain)]">
                      {sub.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {sub.detail}
                    </p>
                  </div>
                  {sub.repoUrl && (
                    <div className="mt-4">
                      <a
                        href={sub.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rw-btn rw-btn-stone px-3 py-2 text-[11px]"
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
            className="rw-btn rw-btn-stone flex flex-col items-start gap-1 p-4 text-left"
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold opacity-80">
              <PixelIcon name="arrow-left" size={13} />
              PREV {"//"} APP_ID: {prevProject.appId}
            </span>
            <span className="text-xs font-bold">{prevProject.title}</span>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="rw-btn rw-btn-active flex flex-col items-end gap-1 p-4 text-right"
          >
            <span className="flex items-center gap-1.5 text-[10px] font-bold">
              NEXT {"//"} APP_ID: {nextProject.appId}
              <PixelIcon name="arrow-right" size={13} />
            </span>
            <span className="text-xs font-bold">{nextProject.title}</span>
          </Link>
        </nav>
      </div>
    </PageTransition>
  );
}
