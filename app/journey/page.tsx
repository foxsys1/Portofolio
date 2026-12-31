import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
import { EXPERIENCE_LIST, IDENTITY, TOOLKIT_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journey & UGM",
  description:
    "Yazid Ata's engineering timeline at Universitas Gadjah Mada (UGM): FindIT! UGM, GDGOC UGM, KPU KMTETI, DTETI Training, and Pentas Tunggal.",
};

const COLOR_BAR = {
  blue: "bg-[#4A90E2] text-white",
  mint: "bg-[#50E3C2] text-[#101010]",
  coral: "bg-[#FF554D] text-white",
  yellow: "bg-[#F8E71C] text-[#101010]",
  pink: "bg-[#FF79C6] text-[#101010]",
} as const;

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="nb-box flex h-12 w-12 items-center justify-center bg-[#FF79C6] text-[#101010]">
              <PixelIcon name="calendar" size={26} />
            </div>
            <h1 className="font-display flex flex-wrap items-center gap-3 text-xl leading-relaxed text-[var(--ink)] sm:text-3xl">
              <span>MY</span>{" "}
              <span className="inline-block -rotate-2 border-4 border-[var(--border)] bg-[#FF79C6] px-3 py-1.5 text-[#101010] shadow-[5px_5px_0_var(--shadow-color)]">
                JOURNEY
              </span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
            Building production campus software, teaching student cohorts, and running
            constrained Linux systems out of Yogyakarta.
          </p>
        </header>

        {/* UGM Education Feature Card */}
        <section className="nb-sheet overflow-hidden bg-[var(--paper)]">
          <div className="flex items-center justify-between border-b-4 border-[var(--border)] bg-[#F8E71C] px-4 py-2.5 text-[#101010]">
            <span className="flex items-center gap-2 text-xs font-bold uppercase">
              <PixelIcon name="trophy" size={16} />
              <span>EDUCATION // {IDENTITY.institution}</span>
            </span>
            <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2 py-0.5 text-[10px] font-bold">
              {IDENTITY.timezone}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
            <div>
              <h2 className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                {IDENTITY.affiliation}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Department of Electrical Engineering and Information Technology (DTETI),
                Universitas Gadjah Mada, {IDENTITY.location}. Focused on backend APIs,
                self-hosted Linux infrastructure, and disciplined machine learning.
              </p>
            </div>
            <div className="nb-box flex h-20 w-20 items-center justify-center bg-[#50E3C2] p-2">
              <img
                src="/assets/pixel-pop/mascot-alfred.png"
                width={56}
                height={56}
                alt="Alfred mascot"
                className="pixelated h-14 w-14"
              />
            </div>
          </div>
        </section>

        {/* Timeline Cards */}
        <section aria-labelledby="timeline-heading" className="space-y-5">
          <h2
            id="timeline-heading"
            className="font-display text-sm text-[var(--ink)] sm:text-base"
          >
            EXPERIENCE &amp; CAMPUS LEADERSHIP
          </h2>

          <div className="space-y-5 border-l-4 border-[var(--border)] pl-5 sm:pl-7">
            {EXPERIENCE_LIST.map((item) => (
              <article
                key={item.index}
                className="nb-card relative overflow-hidden bg-[var(--paper)]"
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[var(--border)] px-4 py-2 ${COLOR_BAR[item.color]}`}
                >
                  <span className="text-xs font-bold uppercase">
                    [{item.index}] {item.org}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.current && (
                      <span className="border-2 border-[#101010] bg-[#F8E71C] px-2 py-0.5 text-[10px] font-bold text-[#101010]">
                        CURRENT
                      </span>
                    )}
                    <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2 py-0.5 text-[10px] font-bold text-[#101010]">
                      {item.period}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
                      {item.role}
                    </h3>
                    <span className="text-xs font-bold text-[var(--ink-muted)] uppercase">
                      {item.context}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tech Stack Groups */}
        <section aria-labelledby="stack-heading" className="space-y-5">
          <h2
            id="stack-heading"
            className="font-display text-sm text-[var(--ink)] sm:text-base"
          >
            CORE TOOLKIT
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TOOLKIT_GROUPS.map((group) => (
              <div
                key={group.id}
                className="nb-card flex flex-col overflow-hidden bg-[var(--paper)]"
              >
                <div
                  className={`border-b-[3px] border-[var(--border)] px-4 py-2 text-xs font-bold uppercase ${COLOR_BAR[group.color]}`}
                >
                  {group.title}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="border-2 border-[#101010] bg-[#FFFBE4] px-2 py-0.5 text-[11px] font-bold text-[#101010]"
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
