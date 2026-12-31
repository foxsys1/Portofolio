import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
import { EXPERIENCE_LIST, IDENTITY, TOOLKIT_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journey & UGM",
  description:
    "Yazid Ata's engineering timeline at Universitas Gadjah Mada (UGM): FindIT! UGM, GDGOC UGM, KPU KMTETI, DTETI Training, and Pentas Tunggal.",
};

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-5 sm:px-6 sm:py-6">
        {/* Monolithic Header */}
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="rw-panel-recessed flex h-12 w-12 items-center justify-center text-[var(--accent-ochre)]">
              <PixelIcon name="calendar" size={26} />
            </div>
            <h1 className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[0.88] tracking-[0.04em] text-[var(--text-primary)]">
              <span>MY</span>
              <span className="text-[var(--accent-ochre)]">JOURNEY</span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Building production campus software, teaching student cohorts, and running
            constrained Linux systems out of Yogyakarta.
          </p>
        </header>

        {/* UGM Education Strip */}
        <section className="rw-panel-concrete overflow-hidden">
          <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2">
            <span className="flex items-center gap-2 font-rpg text-xs font-bold uppercase">
              <PixelIcon name="trophy" size={16} />
              <span>EDUCATION {"//"} {IDENTITY.institution}</span>
            </span>
            <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)]">
              {IDENTITY.timezone}
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <h2 className="font-display text-2xl leading-none text-[var(--text-primary)] sm:text-3xl">
              {IDENTITY.affiliation}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Department of Electrical Engineering and Information Technology (DTETI),
              Universitas Gadjah Mada, {IDENTITY.location}. Focused on backend APIs,
              self-hosted Linux infrastructure, and disciplined machine learning.
            </p>
          </div>
        </section>

        {/* Unified Experience & Leadership Sheet */}
        <section
          aria-labelledby="timeline-heading"
          className="rw-panel-concrete overflow-hidden"
        >
          <div className="rw-header-strip px-4 py-2.5">
            <h2
              id="timeline-heading"
              className="font-rpg text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
            >
              EXPERIENCE &amp; CAMPUS LEADERSHIP
            </h2>
          </div>

          <div className="divide-y divide-dashed divide-[var(--border-muted)]/60">
            {EXPERIENCE_LIST.map((item) => (
              <article key={item.index} className="px-4 py-3.5 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-rpg text-xs font-bold uppercase text-[var(--text-primary)] sm:text-sm">
                    [{item.index}] {item.org}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.current && (
                      <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-moss)]">
                        CURRENT
                      </span>
                    )}
                    <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)]">
                      {item.period}
                    </span>
                  </div>
                </div>

                <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="text-xs font-bold text-[var(--accent-rain)] sm:text-sm">
                    {item.role}
                  </h3>
                  <span className="text-[11px] text-[var(--text-muted)] uppercase">
                    {item.context}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Core Toolkit Groups */}
        <section aria-labelledby="stack-heading" className="space-y-4">
          <h2
            id="stack-heading"
            className="font-rpg text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            CORE TOOLKIT
          </h2>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {TOOLKIT_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rw-panel-concrete flex flex-col overflow-hidden"
              >
                <div className="rw-header-strip px-4 py-2 font-rpg text-xs font-bold text-[var(--accent-ochre)] uppercase">
                  {group.title}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-dashed border-[var(--border-muted)]/60 pt-3">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rw-slot px-2 py-0.5 text-[11px] font-bold"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
