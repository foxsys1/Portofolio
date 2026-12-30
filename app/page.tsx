import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Terminal } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import PixelHomelabStage from "@/components/PixelHomelabStage";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";
import { EXPERIENCE_LIST, HERO_STATS, IDENTITY, WORK_PROJECTS } from "@/lib/data";

export default function HomePage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-8 pb-6 sm:px-8 sm:pt-12">
        {/* === HERO: Asymmetric 12-Col Studio Layout === */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] sm:flex-nowrap">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--sage)]" />
              <span className="whitespace-nowrap">UGM · Information Eng.</span>
              <span className="text-[var(--ink-subtle)]">·</span>
              <span className="whitespace-nowrap text-[var(--sage)]">Open for freelance &amp; internships</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.35rem,4.6vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
              I build{" "}
              <span className="text-[var(--accent)]">self-hosted AI systems</span>{" "}
              &amp; leak-free ML.
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
              {IDENTITY.lead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/lab"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                <Terminal className="h-4 w-4 text-[var(--accent)]" />
                <span>Architecture &amp; ML Lab</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 font-mono text-xs text-[var(--ink-subtle)]">
              <a
                href={IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
              >
                <span>{IDENTITY.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
              >
                <span>linkedin{IDENTITY.linkedinHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{IDENTITY.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PixelHomelabStage />
          </div>
        </section>

        {/* === VERIFIED PROOF TELEMETRY STRIP (Hairline Editorial Bar) === */}
        <section
          aria-label="Verified engineering proof"
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] lg:grid-cols-4"
        >
          {HERO_STATS.map((stat, idx) => (
            <div key={stat.id} className="bg-[var(--surface)] p-5">
              <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                0{idx + 1} · PROOF
              </span>
              <div className="mt-1.5 font-display text-3xl font-bold tabular-nums tracking-tight text-[var(--ink)]">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--ink)]">{stat.label}</div>
              <div className="mt-0.5 text-xs text-[var(--ink-subtle)]">{stat.detail}</div>
            </div>
          ))}
        </section>

        {/* === SELECTED ENGINEERING WORK (Tight 2x2 Editorial Grid with Pixel Emblems) === */}
        <section className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Selected Work · 01–04
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                Systems built to hold up under real constraints.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Filter all work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WORK_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="studio-card studio-card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[#14110F] p-1.5">
                        <img
                          src={project.spriteSrc}
                          alt={project.spriteAlt}
                          width={44}
                          height={44}
                          className="pixelated h-11 w-11"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="text-[var(--accent)]">{project.numeral}</span>
                          <span className="text-[var(--ink-subtle)]">/</span>
                          <span className="text-[var(--ink-subtle)]">{project.category}</span>
                        </div>
                        <h3 className="mt-0.5 font-display text-xl font-bold leading-snug text-[var(--ink)]">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono text-xs">
                    <span className="text-[var(--ink-subtle)]">{project.keyMetric.label}</span>
                    <span className="font-semibold text-[var(--gold)]">{project.keyMetric.value}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                    >
                      <span>{project.repoLabel ?? "GitHub"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* === LIVE SYSTEMS ARCHITECTURE & FAILOVER SIMULATOR === */}
        <section className="mt-16">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--sage)]">
                Homelab Architecture · Alfred v11
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                Dual-node $0 autonomous stack, verified end-to-end.
              </h2>
            </div>
            <Link
              href="/lab"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Full Engineering Lab</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <MeshFailoverSim showDiagram={true} />
        </section>

        {/* === MEASURED ML BENCHMARKS === */}
        <section className="mt-16">
          <MlBenchmarkBench />
        </section>

        {/* === COMPACT EXPERIENCE + DIRECT CONTACT STRIP === */}
        <section className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="studio-card p-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Experience &amp; Leadership
              </span>
              <Link href="/journey" className="font-mono text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)]">
                Full timeline →
              </Link>
            </div>
            <div className="mt-4 divide-y divide-[var(--border)]">
              {EXPERIENCE_LIST.slice(0, 4).map((item) => (
                <div key={item.index} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <span className="font-display text-base font-bold text-[var(--ink)]">{item.org}</span>
                    <span className="mx-2 text-[var(--ink-subtle)]">·</span>
                    <span className="text-sm text-[var(--ink-muted)]">{item.role}</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-subtle)]">{item.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="studio-card flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--sage)]">
                Work With Me
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink)]">
                Available for backend, AI automation &amp; ML roles.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Based in Yogyakarta (UTC+7). Reach out directly for freelance n8n/agent pipelines,
                Go/TypeScript APIs, or paid engineering internships.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <span>Email directly</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
