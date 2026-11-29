import { EXPERIENCE_LIST, IDENTITY } from "@/lib/data";
import Reveal from "@/components/Reveal";
import MarginDash from "@/components/svg/MarginDash";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-[#191613]/14 bg-[#F4EFE6] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-24">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl italic leading-none text-[#A85C33] sm:text-4xl">
                  03
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E6B1E]">
                  Experience &amp; Campus Delivery
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#191613]">
                Shipping with campus teams and engineering cohorts.
              </h2>
              <p className="mt-4 max-w-[42ch] text-[17px] leading-[1.62] text-[#433C34]">
                {IDENTITY.affiliation}. Frontend leadership built the habits I
                bring to AI automation and ML: clear interfaces, code review
                discipline, and reliable handoffs.
              </p>
            </Reveal>
          </div>

          {/* Right B-Style Vertical Numbered List (5 MarginDashes) */}
          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#191613]/16 border-y border-[#191613]/16">
              {EXPERIENCE_LIST.map((item, idx) => (
                <li key={item.org}>
                  <Reveal delay={idx * 0.04}>
                    <div
                      tabIndex={0}
                      className="group relative py-6 transition-colors duration-[420ms] hover:bg-[#FBF7F0]/75 focus-visible:bg-[#FBF7F0]/75 sm:px-4 sm:py-7"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                        {/* MarginDash + Number + Sentient 500 Org Name */}
                        <div className="flex items-start gap-3.5 sm:col-span-8">
                          <MarginDash className="mt-2.5" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <span className="font-serif text-base italic text-[#A85C33]">
                                {item.index}
                              </span>
                              <h3 className="font-serif text-[clamp(22px,2.1vw,28px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#191613] transition-colors duration-[420ms] group-hover:text-[#A85C33]">
                                {item.org}
                              </h3>
                              {item.current && (
                                <span className="inline-flex items-center gap-1.5 border border-[#17625B]/30 bg-[#D8E8E5]/60 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#17625B]">
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#17625B]"
                                  />
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-[16px] font-medium text-[#433C34]">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        {/* Mono Date + Context Column */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-12 sm:col-span-4 sm:flex-col sm:items-end sm:pl-0 sm:text-right">
                          <span className="font-mono text-xs text-[#191613] tabular-nums">
                            {item.period}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6257]">
                            {item.context}
                          </span>
                        </div>
                      </div>

                      {/* One-line outcome: always visible on mobile/touch, deepens smoothly on hover/focus */}
                      <p className="mt-3 pl-12 text-[16px] leading-[1.58] text-[#433C34] opacity-100 transition-all duration-[420ms] sm:pl-[52px] lg:translate-y-0.5 lg:opacity-70 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                        {item.outcome}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
