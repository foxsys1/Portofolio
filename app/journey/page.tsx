import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { CraftsmanPortraitFrame } from "@/components/CraftsmanPortrait";
import {
  EXPERIENCE_LIST,
  IDENTITY,
  JOURNEY_ARCS,
  TOOLKIT_GROUPS,
} from "@/lib/data";
import { getLocalIconSvg } from "@/lib/icons";

export const metadata: Metadata = {
  title: "The Chronicle & Tools",
  description:
    "How Yazid Ata grew from UGM campus frontend leadership into audited tabular ML and self-hosted autonomous AI agent pipelines.",
};

function getToolkitChipStyle(tone: "terracotta" | "bronze" | "laurel") {
  if (tone === "terracotta") {
    return "bg-[var(--accent-terracotta-soft)] text-[var(--on-terracotta-soft)]";
  }
  if (tone === "bronze") {
    return "bg-[var(--accent-bronze-soft)] text-[var(--on-bronze-soft)]";
  }
  return "bg-[var(--accent-laurel-soft)] text-[var(--on-laurel-soft)]";
}

function getToneAccent(tone: "terracotta" | "bronze" | "laurel") {
  if (tone === "terracotta") return "text-[var(--accent-terracotta)]";
  if (tone === "bronze") return "text-[var(--accent-bronze)]";
  return "text-[var(--accent-laurel)]";
}

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-11">
        <header className="max-w-[66ch]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--accent-bronze)]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[var(--accent-terracotta)]"
            />
            <span>Chapter III · The Chronicle &amp; Tools</span>
          </div>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
            From campus launch weeks to unattended agent workshops.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            My path did not start inside an AI lab. It began shipping real sites for UGM student elections and events, which built the verification habits I now apply to ML models and autonomous agents.
          </p>
        </header>

        {/* 3-Chapter Origin Story Arc (Equal Height Plaques) */}
        <section
          aria-label="Narrative arc"
          data-equal-row="journey-acts"
          className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3"
        >
          {JOURNEY_ARCS.map((arc) => (
            <div
              key={arc.numeral}
              className="plaque flex h-full min-w-0 flex-col justify-between p-6"
            >
              <div>
                <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
                  {arc.numeral}
                </span>
                <h2 className="mt-1.5 font-display text-xl font-bold text-[var(--ink-primary)]">
                  {arc.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[var(--accent-laurel)]">
                  {arc.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {arc.narrative}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Craftsman Portrait + Academic Home vs Experience Chronicle (Equal Height Row) */}
        <section
          aria-label="Academic home and experience chronicle"
          data-equal-row="journey-chronicle"
          className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Left: Portrait + UGM Academic Home */}
          <div className="min-w-0 lg:col-span-5">
            <div className="plaque flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <CraftsmanPortraitFrame />

                <div className="mt-5 flex items-center gap-2.5 text-[13px] font-semibold text-[var(--accent-laurel)]">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Academic Home · The Craftsman</span>
                </div>

                <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)]">
                  {IDENTITY.institution}
                </h2>
                <p className="mt-1 text-base font-semibold text-[var(--ink-secondary)]">
                  {IDENTITY.degreeProgram}
                </p>
              </div>

              <dl className="mt-5 divide-y divide-[var(--border-bark)] border-t border-[var(--border-bark)] text-sm">
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="font-medium text-[var(--ink-secondary)]">Primary Focus</dt>
                  <dd className="text-right font-bold text-[var(--ink-primary)]">
                    AI Agents &amp; Tabular ML
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="font-medium text-[var(--ink-secondary)]">Workshop Base</dt>
                  <dd className="text-right font-bold text-[var(--ink-primary)]">
                    {IDENTITY.shortLocation} ({IDENTITY.timezone})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-3">
                  <dt className="font-medium text-[var(--ink-secondary)]">Status</dt>
                  <dd className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-laurel)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--accent-laurel)]"
                    />
                    <span>Open for Freelance &amp; Internships</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Hairline-Divided Experience Chronicle */}
          <div className="min-w-0 lg:col-span-7">
            <div className="plaque flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-bark)] pb-4">
                  <div>
                    <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
                      Chronological Ledger
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)]">
                      Experience Chronicle
                    </h2>
                  </div>
                  <span className="tabular-nums text-xs font-semibold text-[var(--ink-subtle)]">
                    2023 to Present
                  </span>
                </div>

                <ol className="divide-y divide-[var(--border-bark)]">
                  {EXPERIENCE_LIST.map((item) => (
                    <li key={item.index} className="py-4 first:pt-5 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="tabular-nums rounded-[6px] border border-[var(--border-bark)] bg-[var(--surface-vellum)] px-2 py-0.5 text-xs font-bold text-[var(--ink-secondary)]">
                            {item.index}
                          </span>
                          <span className="text-base font-bold text-[var(--ink-primary)]">
                            {item.org}
                          </span>
                          <span className="text-sm font-semibold text-[var(--accent-terracotta)]">
                            · {item.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.current && (
                            <span className="rounded-[6px] border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--on-laurel-soft)]">
                              Current
                            </span>
                          )}
                          <span className="tabular-nums text-xs font-semibold text-[var(--ink-subtle)]">
                            {item.period}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {item.outcome}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Workshop Toolkit Ledger: 3 Balanced Full-Width Horizontal Discipline Bands */}
        <section aria-labelledby="toolkit-heading" className="mt-14">
          <div className="mb-5 max-w-[64ch]">
            <span className="text-[13px] font-semibold text-[var(--accent-laurel)]">
              The Craftsman&apos;s Bench
            </span>
            <h2
              id="toolkit-heading"
              className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Tools in active rotation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Grouped across ML modeling, self-hosted agent infrastructure, and typed application interfaces.
            </p>
          </div>

          <div className="plaque divide-y divide-[var(--border-bark)]">
            {TOOLKIT_GROUPS.map((group) => {
              const badgeTone = getToolkitChipStyle(group.tone);
              const headingTone = getToneAccent(group.tone);
              return (
                <div
                  key={group.id}
                  className="grid grid-cols-1 gap-5 p-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="min-w-0 lg:col-span-4">
                    <h3 className={`font-display text-lg font-bold ${headingTone}`}>
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {group.description}
                    </p>
                  </div>

                  <div className="flex min-w-0 flex-wrap gap-2 lg:col-span-8">
                    {group.items.map((tool) => {
                      const svgMarkup = tool.iconSlug
                        ? getLocalIconSvg(tool.iconSlug)
                        : null;
                      return (
                        <span
                          key={tool.name}
                          className={`inline-flex items-center gap-2 rounded-[8px] border border-[var(--border-bark)] px-3 py-1.5 text-xs font-semibold ${badgeTone}`}
                        >
                          {svgMarkup && (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full [&>svg]:fill-current"
                              dangerouslySetInnerHTML={{ __html: svgMarkup }}
                            />
                          )}
                          <span>{tool.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
