import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import HephaestusForgeDiorama from "@/components/dioramas/HephaestusForgeDiorama";
import { HERO_PROOF_STATS, IDENTITY, WORK_PROJECTS } from "@/lib/data";

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((project) => project.featured).slice(0, 2);

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
        {/* Prologue Hero */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta-soft)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--on-terracotta-soft)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prologue · The Forge of Hephaestus</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,4.7vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
              Forging{" "}
              <em className="font-semibold italic text-[var(--accent-terracotta)]">
                autonomous AI
              </em>{" "}
              &amp; measured ML systems.
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
              {IDENTITY.narrationLead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-6 py-3 text-sm font-semibold text-[var(--on-terracotta)] shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Forged Works</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/lab"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-paper)] px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-paper-deep)]"
              >
                <span>Inspect Pipeline &amp; Lab</span>
              </Link>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-aegean)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--accent-aegean)]"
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

        {/* Verified Proof Anchor Strip */}
        <section
          aria-label="Verified engineering proof"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {HERO_PROOF_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl bg-[var(--surface-paper)] p-5"
            >
              <div className="tabular-nums font-display text-3xl font-semibold text-[var(--ink-primary)]">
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
        </section>

        {/* Curated Featured Story Previews */}
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[13px] font-semibold text-[var(--accent-aegean)]">
                Selected Case Studies
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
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

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="paper-card paper-card-interactive group flex min-w-0 flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-bronze-soft)] px-3 py-1 text-xs font-semibold text-[var(--on-bronze-soft)]">
                      {project.numeral} · {project.category}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-[var(--accent-aegean)]">
                      {project.keyMetric.value}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-[var(--ink-primary)]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-terracotta)]">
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
