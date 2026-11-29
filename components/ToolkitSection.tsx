import { Crown, Layers } from "lucide-react";
import { TOOLKIT_GROUPS, type ToolkitGroup } from "@/lib/data";
import { getLocalIconSvg } from "@/lib/icons";
import Reveal from "@/components/Reveal";
import SteleCorner from "@/components/svg/SteleCorner";

const PILL_STYLES: Record<ToolkitGroup["pillTone"], string> = {
  terra: "bg-[#F4DFD8] border-[#191412]/16 text-[#191412]",
  bronze: "bg-[#F5E7CC] border-[#191412]/16 text-[#191412]",
  teal: "bg-[#D8E8E4] border-[#191412]/16 text-[#191412]",
};

function FallbackToolIcon({ name }: { name: string }) {
  if (name === "python-chess") {
    return (
      <Crown
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#191412]"
        strokeWidth={1.75}
      />
    );
  }
  return (
    <Layers
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#191412]"
      strokeWidth={1.75}
    />
  );
}

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative overflow-x-clip border-t border-[#191412]/16 bg-[#F6EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Chapter V Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-[#191412]/16 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-[#BD383F] sm:text-[38px]">
                  V
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                  Chapter V · Workshop Instruments &amp; Stack
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(29px,3.3vw,46px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#191412]">
                Tools deployed across notebooks, agents, and servers.
              </h2>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <p className="max-w-[54ch] text-[16px] leading-[1.62] text-[#3B322C] sm:text-[17px]">
                A verified stack spanning Python machine learning, self-hosted
                automation infrastructure, and typed web and mobile interfaces.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Three Grouped Pill Steles with all 21 Local Monochrome SVG Icons */}
        <div className="mt-8 space-y-6">
          {TOOLKIT_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.05}>
              <div className="stele-card relative p-6 sm:p-8">
                <SteleCorner position="tr" className="absolute right-2.5 top-2.5" />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="min-w-0 lg:col-span-4">
                    <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#BD383F]">
                      Group {group.roman}
                    </p>
                    <h3 className="mt-1.5 font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#191412]">
                      {group.label}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.58] text-[#3B322C]">
                      {group.description}
                    </p>
                  </div>

                  <div className="min-w-0 lg:col-span-8">
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((item) => {
                        const svgMarkup = item.iconSlug
                          ? getLocalIconSvg(item.iconSlug)
                          : null;

                        return (
                          <span
                            key={item.name}
                            className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 font-sans text-[14px] font-medium leading-[1.2] transition-colors duration-[420ms] hover:border-[#BD383F] ${PILL_STYLES[group.pillTone]}`}
                          >
                            {svgMarkup ? (
                              <span
                                aria-hidden="true"
                                className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[#191412]"
                                dangerouslySetInnerHTML={{ __html: svgMarkup }}
                              />
                            ) : (
                              <FallbackToolIcon name={item.name} />
                            )}
                            <span>{item.name}</span>
                          </span>
                        );
                      })}
                    </div>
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
