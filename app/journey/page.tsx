import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import PageTransition from "@/components/PageTransition";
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

function getToolkitChipStyle(tone: "terracotta" | "bronze" | "aegean") {
  if (tone === "terracotta") {
    return "bg-[var(--accent-terracotta-soft)] text-[var(--on-terracotta-soft)]";
  }
  if (tone === "bronze") {
    return "bg-[var(--accent-bronze-soft)] text-[var(--on-bronze-soft)]";
  }
  return "bg-[var(--accent-aegean-soft)] text-[var(--on-aegean-soft)]";
}

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
        <header className="max-w-[66ch]">
          <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
            Chapter III · The Chronicle &amp; Tools
          </span>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
            From campus launch weeks to unattended agent workshops.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            My path did not start inside an AI lab—it started shipping real websites for UGM student elections and events, which taught me the verification habits I now apply to ML models and autonomous agents.
          </p>
        </header>

        {/* 3-Chapter Origin Story Arc */}
        <section
          aria-label="Narrative arc"
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {JOURNEY_ARCS.map((arc) => (
            <div
              key={arc.numeral}
              className="paper-card min-w-0 rounded-3xl p-6"
            >
              <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
                {arc.numeral}
              </span>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[var(--ink-primary)]">
                {arc.title}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[var(--accent-aegean)]">
                {arc.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {arc.narrative}
              </p>
            </div>
          ))}
        </section>

        {/* Education + Chronological Experience */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <div className="rounded-3xl bg-[var(--surface-paper)] p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-aegean-soft)] text-[var(--on-aegean-soft)]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="mt-4 block text-[13px] font-semibold text-[var(--accent-aegean)]">
                Academic Home
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {IDENTITY.institution}
              </h2>
              <p className="mt-2 text-base font-medium text-[var(--ink-secondary)]">
                {IDENTITY.degreeProgram}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Based in {IDENTITY.location} ({IDENTITY.timezone}), balancing university coursework with open-source ML studies and self-hosted automation systems.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-3xl bg-[var(--surface-paper)] p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Experience Chronicle
              </h2>
              <ol className="mt-5 space-y-3">
                {EXPERIENCE_LIST.map((item) => (
                  <li
                    key={item.index}
                    className="rounded-2xl bg-[var(--surface-paper-high)] p-4 shadow-[var(--shadow-card)] sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="tabular-nums rounded-full bg-[var(--surface-paper)] px-2.5 py-0.5 text-xs font-bold text-[var(--ink-secondary)]">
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
                          <span className="rounded-full bg-[var(--accent-aegean-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--on-aegean-soft)]">
                            Current
                          </span>
                        )}
                        <span className="tabular-nums text-xs font-semibold text-[var(--ink-secondary)]">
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
        </section>

        {/* Toolkit Groups with Local Monochrome SVGs */}
        <section aria-labelledby="toolkit-heading" className="mt-14">
          <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
            Workshop Instruments
          </span>
          <h2
            id="toolkit-heading"
            className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
          >
            Tools in active rotation
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TOOLKIT_GROUPS.map((group) => {
              const chipClass = getToolkitChipStyle(group.tone);
              return (
                <div
                  key={group.id}
                  className="paper-card min-w-0 rounded-3xl p-6"
                >
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tool) => {
                      const svgMarkup = tool.iconSlug
                        ? getLocalIconSvg(tool.iconSlug)
                        : null;
                      return (
                        <span
                          key={tool.name}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${chipClass}`}
                        >
                          {svgMarkup && (
                            <span
                              className="inline-flex shrink-0"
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
