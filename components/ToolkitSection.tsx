import { Crown, Layers } from "lucide-react";
import { TOOLKIT_GROUPS, type ToolkitGroup } from "@/lib/data";
import { getLocalIconSvg } from "@/lib/icons";
import Reveal from "@/components/Reveal";
import RegistrationMark from "@/components/svg/RegistrationMark";

const PILL_STYLES: Record<ToolkitGroup["pillTone"], string> = {
  terra: "bg-[#F1E0D6] border-[#191613]/14 text-[#191613]",
  amber: "bg-[#F3E8D0] border-[#191613]/14 text-[#191613]",
  teal: "bg-[#D8E8E5] border-[#191613]/14 text-[#191613]",
};

const GROUP_GRID_CLASS: Record<ToolkitGroup["id"], string> = {
  languages: "grid grid-cols-2 gap-2.5 sm:grid-cols-4",
  ml: "grid grid-cols-1 gap-2.5 sm:grid-cols-3",
  infra: "flex flex-wrap gap-2.5 sm:grid sm:grid-cols-4",
};

function FallbackToolIcon({ name }: { name: string }) {
  if (name === "python-chess") {
    return (
      <Crown
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#191613]"
        strokeWidth={1.75}
      />
    );
  }
  return (
    <Layers
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#191613]"
      strokeWidth={1.75}
    />
  );
}

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative border-t border-[#191613]/14 bg-[#F4EFE6] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#191613]/16 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl italic leading-none text-[#A85C33] sm:text-4xl">
                  04
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E6B1E]">
                  Toolkit · Languages, ML &amp; Infra
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,58px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#191613]">
                Tools used across production services and notebooks.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[54ch] text-[17px] leading-[1.62] text-[#433C34]">
                A focused stack spanning Python modeling, TypeScript web
                delivery, and self-hosted automation infrastructure.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Editorial Grouped Pastel Pill Rows */}
        <div className="mt-8 space-y-6">
          {TOOLKIT_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.05}>
              <div className="relative border border-[#191613]/16 bg-[#FBF7F0] p-6 sm:p-8">
                <RegistrationMark className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 text-[#191613]" />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A85C33]">
                      0{idx + 1} · Category
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[#191613]">
                      {group.label}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.55] text-[#433C34]">
                      {group.description}
                    </p>
                  </div>

                  <div className={`lg:col-span-8 ${GROUP_GRID_CLASS[group.id]}`}>
                    {group.items.map((item) => {
                      const svgMarkup = item.iconSlug
                        ? getLocalIconSvg(item.iconSlug)
                        : null;

                      return (
                        <span
                          key={item.name}
                          className={`inline-flex items-center justify-start gap-2.5 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors duration-[420ms] hover:border-[#A85C33] ${PILL_STYLES[group.pillTone]}`}
                        >
                          {svgMarkup ? (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[#191613]"
                              dangerouslySetInnerHTML={{ __html: svgMarkup }}
                            />
                          ) : (
                            <FallbackToolIcon name={item.name} />
                          )}
                          <span className="truncate">{item.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
