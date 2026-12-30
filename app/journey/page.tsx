import type { Metadata } from "next";
import { EXPERIENCE_LIST, IDENTITY, TOOLKIT_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journey & Stack",
  description:
    "Character sheet, UGM leadership timeline, and technical inventory of Muhammad Arifudin Yazid Ata.",
};

export default function JourneyPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Character Sheet :: Player 01`}</p>
        <h1 className="mt-3 font-zodiak text-[clamp(1.1rem,2.1vw,1.6rem)] leading-tight text-ink">
          {IDENTITY.fullName.toUpperCase()}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Information Engineering undergraduate at {IDENTITY.institution}: bridging low-RAM Linux
          homelab infrastructure, Go/TypeScript backend contracts, and leak-free ML experimentation.
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <span className="inline-flex items-center gap-1.5 border border-terracotta bg-terracotta-light px-2.5 py-1 font-satoshi text-xs text-ink rounded-sm">
            LVL: UGM INFO ENG
          </span>
          <span className="inline-flex items-center gap-1.5 border border-border-terrace bg-kraft-mat px-2.5 py-1 font-satoshi text-xs text-ink-muted rounded-sm">
            LOC: YOGYAKARTA
          </span>
          <span className="inline-flex items-center gap-1.5 border border-border-terrace bg-kraft-mat px-2.5 py-1 font-satoshi text-xs text-ink-muted rounded-sm">
            TZ: UTC+7 (WIB)
          </span>
        </div>
      </header>

      <section aria-labelledby="chronicle-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div>
            <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Experience & Leadership Log`}</p>
            <h2 id="chronicle-heading" className="mt-2 font-zodiak text-base leading-relaxed text-ink sm:text-lg">
              Quest Chronicle (2023 - Present)
            </h2>
          </div>
        </div>

        <div className="space-y-3 mt-4">
          {EXPERIENCE_LIST.map((item) => (
            <article
              key={item.index}
              className={`border border-border-terrace bg-papyrus-light p-4 sm:p-5 rounded-sm ${item.current ? "border-terracotta" : ""}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="border border-terracotta bg-terracotta-light px-2 py-0.5 font-satoshi text-xs text-terracotta rounded-sm">
                    #{item.index}
                  </span>
                  <h3 className="font-satoshi text-sm text-ink">{`${item.org} // ${item.role}`}</h3>
                </div>
                <div className="flex items-center gap-2 sm:ml-2">
                  <span className="font-satoshi text-lg text-terracotta">{item.period}</span>
                  <span className="border border-border-terrace bg-kraft-mat px-2 py-0.5 font-satoshi text-[12px] text-ink-muted rounded-sm">
                    {item.context}
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink">{item.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="inventory-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div>
            <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Equipment & Toolkit`}</p>
            <h2 id="inventory-heading" className="mt-2 font-zodiak text-base leading-relaxed text-ink sm:text-lg">
              Technical Inventory
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3" data-equal-row="stack-grid">
          {TOOLKIT_GROUPS.map((group) => (
            <div key={group.id} className="border border-border-terrace bg-kraft-mat p-5 rounded-sm flex flex-col h-full justify-between">
              <div>
                <h3 className="font-satoshi text-sm text-terracotta">{group.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <span
                      key={tool.name}
                      className="inline-flex items-center gap-1.5 border border-border-terrace bg-papyrus-light px-2.5 py-1 font-satoshi text-xs text-ink rounded-sm"
                    >
                      {tool.iconSlug && (
                        <img
                          src={`/icons/${tool.iconSlug}.svg`}
                          width={14}
                          height={14}
                          alt=""
                          aria-hidden="true"
                          className="block"
                        />
                      )}
                      {tool.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
