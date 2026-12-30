import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import PixelIcon from "@/components/PixelIcon";
import { EXPERIENCE_LIST, IDENTITY, TOOLKIT_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journey & Stack",
  description:
    "Character sheet, UGM leadership timeline, and technical inventory of Muhammad Arifudin Yazid Ata.",
};

export default function JourneyPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
        {/* RPG Character Status Card */}
        <header className="pixel-box p-5 sm:p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="pixel-box-dark flex h-36 w-28 shrink-0 items-center justify-center p-2">
              <img
                src="/pixel/yazid-mascot.gif"
                width={96}
                height={128}
                alt="Yazid Ata animated pixel character sprite"
                className="pixelated h-32 w-24"
              />
            </div>

            <div className="flex-1 space-y-3">
              <p className="font-pixel-ui text-xs text-[var(--accent)]">
                {"// CHARACTER SHEET :: PLAYER 01"}
              </p>
              <h1 className="font-pixel-display text-[clamp(1.05rem,2.1vw,1.55rem)] leading-[1.6] text-[var(--ink)]">
                {IDENTITY.fullName.toUpperCase()}
              </h1>
              <p className="max-w-2xl text-sm text-[var(--ink-muted)]">
                Information Engineering undergraduate at {IDENTITY.institution}: bridging low-RAM
                Linux homelab infrastructure, Go/TypeScript backend contracts, and leak-free ML
                experimentation.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 border-2 border-[var(--accent)] bg-[var(--surface-2)] px-2.5 py-1 font-pixel-ui text-xs text-[var(--accent)]">
                  <PixelIcon name="grad" size={16} />
                  LVL: UGM INFO ENG
                </span>
                <span className="inline-flex items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-pixel-ui text-xs text-[var(--ink)]">
                  <PixelIcon name="pin" size={16} />
                  LOC: YOGYAKARTA
                </span>
                <span className="inline-flex items-center gap-1.5 border-2 border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-pixel-ui text-xs text-[var(--gold-bright)]">
                  <PixelIcon name="clock" size={16} />
                  TZ: UTC+7 (WIB)
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Stepped RPG Quest Chronicle */}
        <section aria-labelledby="chronicle-heading" className="space-y-4">
          <div>
            <p className="font-pixel-ui text-xs text-[var(--accent)]">
              {"// EXPERIENCE & LEADERSHIP LOG"}
            </p>
            <h2
              id="chronicle-heading"
              className="font-pixel-display mt-2 text-base leading-relaxed text-[var(--ink)] sm:text-lg"
            >
              QUEST CHRONICLE (2023 - PRESENT)
            </h2>
          </div>

          <div className="space-y-3">
            {EXPERIENCE_LIST.map((item) => (
              <article
                key={item.index}
                className={`pixel-box p-4 sm:p-5 ${
                  item.current ? "!border-[var(--accent)]" : ""
                }`}
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="border border-[var(--gold)] bg-[var(--surface-2)] px-2 py-0.5 font-pixel-ui text-xs text-[var(--gold-bright)]">
                      #{item.index}
                    </span>
                    <h3 className="font-pixel-ui text-sm text-[var(--ink)]">
                      {item.org} <span className="text-[var(--accent)]">{"//"} {item.role}</span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-pixel-term text-lg text-[var(--gold)]">
                      {item.period}
                    </span>
                    <span className="border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-0.5 font-pixel-ui text-[12px] text-[var(--ink-muted)]">
                      {item.context}
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-sm text-[var(--ink-muted)]">{item.outcome}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="pixel-divider" aria-hidden="true" />

        {/* 3 Equal-Height Inventory / Equipment Panels */}
        <section aria-labelledby="inventory-heading" className="space-y-4">
          <div>
            <p className="font-pixel-ui text-xs text-[var(--accent)]">
              {"// EQUIPMENT & TOOLKIT"}
            </p>
            <h2
              id="inventory-heading"
              className="font-pixel-display mt-2 text-base leading-relaxed text-[var(--ink)] sm:text-lg"
            >
              TECHNICAL INVENTORY
            </h2>
          </div>

          <div
            data-equal-row="stack-grid"
            className="grid grid-cols-1 gap-5 lg:grid-cols-3"
          >
            {TOOLKIT_GROUPS.map((group) => (
              <div
                key={group.id}
                className="pixel-box flex h-full flex-col justify-between p-5"
              >
                <div>
                  <h3 className="font-pixel-ui text-sm text-[var(--gold-bright)]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {group.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <span
                        key={tool.name}
                        className="inline-flex items-center gap-2 border-2 border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1.5 font-pixel-term text-base leading-none text-[var(--ink)]"
                      >
                        {tool.iconSlug && (
                          <img
                            src={`/icons/${tool.iconSlug}.svg`}
                            width={14}
                            height={14}
                            alt=""
                            aria-hidden="true"
                            className="h-3.5 w-3.5 brightness-0 invert opacity-90"
                          />
                        )}
                        <span>{tool.name}</span>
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
