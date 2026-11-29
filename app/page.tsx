import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import HephaestusForgeDiorama from "@/components/dioramas/HephaestusForgeDiorama";
import { HERO_PROOF_STATS, IDENTITY, WORK_PROJECTS } from "@/lib/data";

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((project) => project.featured).slice(0, 2);

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-11">
        {/* Prologue Hero */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--accent-terracotta)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 bg-[var(--accent-bronze)]"
              />
              <span>Prologue · The Forge of Hephaestus</span>
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.35rem,4.7vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
              Forging{" "}
              <span className="text-[var(--accent-terracotta)]">
                autonomous AI
              </span>{" "}
              &amp; measured ML systems.
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
              {IDENTITY.narrationLead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-[10px] bg-[var(--accent-terracotta)] px-6 py-3 text-sm font-semibold text-[var(--on-terracotta)] shadow-[var(--shadow-plaque)] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Forged Works</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/lab"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)]"
              >
                <span>Inspect Pipeline &amp; Lab</span>
              </Link>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-laurel)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-laurel)]"
              />
              <span>
                {IDENTITY.affiliation} · {IDENTITY.availability}
              </span>
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HephaestusForgeDiorama />
          </div>
        </section>

        {/* Unified Carved Travertine Proof Ledger (Replaces 3 generic stat tiles) */}
        <section aria-label="Verified engineering proof" className="mt-12">
          <div className="plaque grid grid-cols-1 divide-y divide-[var(--border-bark)] overflow-hidden sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_PROOF_STATS.map((stat, idx) => (
              <div key={stat.id} className="min-w-0 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--accent-bronze)]">
                    0{idx + 1} · Verified Proof
                  </span>
                </div>
                <div className="tabular-nums mt-2 font-display text-3xl font-bold text-[var(--ink-primary)]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Curated Featured Story Plaques (Equal Height Row) */}
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[13px] font-semibold text-[var(--accent-laurel)]">
                Selected Case Studies
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Two stories from the workshop
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-terracotta)] transition-opacity hover:opacity-80"
            >
              <span>Browse all {WORK_PROJECTS.length} works</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            data-equal-row="home-featured"
            className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
          >
            {featured.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="plaque plaque-interactive group flex h-full min-w-0 flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-[6px] border border-[var(--border-bark)] bg-[var(--accent-bronze-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--on-bronze-soft)]">
                      {project.numeral} · {project.category}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-[var(--accent-laurel)]">
                      {project.keyMetric.value}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[var(--ink-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-bark)] pt-4 text-sm font-semibold text-[var(--accent-terracotta)]">
                  <span>Open 4-Act Story</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
