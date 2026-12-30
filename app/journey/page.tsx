import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { EXPERIENCE_LIST, IDENTITY, TOOLKIT_GROUPS } from "@/lib/data";
import { getLocalIconSvg } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Background & Stack",
  description:
    "Engineering background, UGM campus leadership, DTETI teaching, and technical toolkit of Yazid Ata.",
};

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12">
        <header className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Background &amp; Toolkit
            </span>
            <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
              From UGM launch weeks to self-hosted AI infrastructure.
            </h1>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--ink-muted)]">
              I started by shipping production campus election and IT event platforms at Universitas
              Gadjah Mada—learning strict code review and zero-drama deploys before expanding into
              chronologically audited tabular ML, Go/TypeScript APIs, and dual-node Linux agent ops.
            </p>
          </div>

          <div className="studio-card flex items-center gap-4 p-5 lg:col-span-4">
            <img
              src="/pixel/yazid-avatar.gif"
              alt="Animated pixel avatar of Yazid Ata"
              width={72}
              height={72}
              className="pixelated h-[72px] w-[72px] shrink-0 rounded-xl border border-[var(--border-strong)] bg-[#14110F]"
            />
            <div>
              <div className="font-display text-lg font-bold text-[var(--ink)]">{IDENTITY.shortName}</div>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{IDENTITY.affiliation}</span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--sage)]">
                {IDENTITY.location} · {IDENTITY.timezone}
              </div>
            </div>
          </div>
        </header>

        {/* Experience Timeline */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[var(--ink)]">Experience</h2>
          <div className="mt-5 space-y-3">
            {EXPERIENCE_LIST.map((item) => (
              <div
                key={item.index}
                className="studio-card grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="font-mono text-xs text-[var(--ink-subtle)] sm:col-span-3">
                  <span className="text-[var(--accent)]">{item.index}</span> · {item.period}
                </div>
                <div className="sm:col-span-4">
                  <div className="font-display text-lg font-bold text-[var(--ink)]">{item.org}</div>
                  <div className="text-xs font-medium text-[var(--sage)]">
                    {item.role} · {item.context}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:col-span-5">
                  {item.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Toolkit Grid */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[var(--ink)]">Technical Stack</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TOOLKIT_GROUPS.map((group) => (
              <div key={group.id} className="studio-card p-6">
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const svg = item.iconSlug ? getLocalIconSvg(item.iconSlug) : null;
                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
                      >
                        {svg && (
                          <span
                            aria-hidden="true"
                            className="inline-flex h-3.5 w-3.5 items-center justify-center opacity-80 [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:fill-current"
                            dangerouslySetInnerHTML={{ __html: svg }}
                          />
                        )}
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
