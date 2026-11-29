import { EXPERIENCE_LIST, IDENTITY } from "@/lib/data";
import Reveal from "@/components/Reveal";
import SteleCorner from "@/components/svg/SteleCorner";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-x-clip border-t border-[#191412]/16 bg-[#F6EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Column: Chapter IV Header + Education Tablet */}
          <div className="min-w-0 lg:col-span-4">
            <Reveal className="lg:sticky lg:top-20">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-[#BD383F] sm:text-[38px]">
                  IV
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                  Chapter IV · Education &amp; Chronicle
                </p>
              </div>

              <h2 className="mt-3 font-display text-[clamp(29px,3.3vw,46px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#191412]">
                Engineering foundations forged in campus teams.
              </h2>

              <p className="mt-4 max-w-[42ch] text-[16px] leading-[1.62] text-[#3B322C]">
                Shipping student web infrastructure established the engineering
                discipline I now apply to autonomous AI agent pipelines and
                measured machine learning systems.
              </p>

              {/* Verified Education Tablet */}
              <div className="stele-card relative mt-6 p-5">
                <SteleCorner position="tl" className="absolute left-2 top-2" />
                <SteleCorner position="br" className="absolute bottom-2 right-2" />

                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#2B5B51]">
                  Education Tablet
                </p>
                <h3 className="mt-2 font-display text-[21px] font-bold leading-[1.2] text-[#191412]">
                  {IDENTITY.institution}
                </h3>
                <p className="mt-1 font-sans text-[15px] font-medium text-[#3B322C]">
                  {IDENTITY.degreeProgram}
                </p>
                <div className="mt-3 border-t border-[#191412]/14 pt-3 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                  {IDENTITY.location} ({IDENTITY.timezone})
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 5-Entry Verified Chronicle */}
          <div className="min-w-0 lg:col-span-8">
            <ol className="divide-y divide-[#191412]/16 border-y border-[#191412]/16">
              {EXPERIENCE_LIST.map((item, idx) => (
                <li key={item.org}>
                  <Reveal delay={idx * 0.04}>
                    <div
                      tabIndex={0}
                      className="group relative py-6 transition-colors duration-[420ms] hover:bg-[#FBF7F0] focus-visible:bg-[#FBF7F0] sm:px-5 sm:py-7"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                        <div className="min-w-0 sm:col-span-8">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                            <span className="font-mono text-[12px] text-[#BD383F]">
                              {item.index}
                            </span>
                            <h3 className="font-display text-[clamp(21px,1.9vw,27px)] font-bold leading-[1.16] tracking-[-0.015em] text-[#191412] transition-colors duration-[420ms] group-hover:text-[#BD383F]">
                              {item.org}
                            </h3>
                            {item.current && (
                              <span className="inline-flex items-center gap-1.5 border border-[#2B5B51]/30 bg-[#D8E8E4] px-2 py-0.5 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.11em] text-[#2B5B51]">
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-[#2B5B51]"
                                />
                                Active
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-[15px] font-medium text-[#3B322C]">
                            {item.role}
                          </p>
                        </div>

                        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-4 sm:flex-col sm:items-end sm:text-right">
                          <span className="font-mono text-[12px] text-[#191412] tabular-nums">
                            {item.period}
                          </span>
                          <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                            {item.context}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-[16px] leading-[1.6] text-[#3B322C]">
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
