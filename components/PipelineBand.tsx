import Reveal from "@/components/Reveal";
import PipelineDiagram from "@/components/svg/PipelineDiagram";
import RegistrationMark from "@/components/svg/RegistrationMark";

export default function PipelineBand() {
  return (
    <section
      id="pipeline"
      className="relative bg-[#17140F] py-20 text-[#EDE6D8] sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Corner editorial crosshairs in cream ink */}
        <RegistrationMark className="absolute left-5 top-0 text-[#EDE6D8] sm:left-8 lg:left-10" />
        <RegistrationMark className="absolute right-5 top-0 text-[#EDE6D8] sm:right-8 lg:right-10" />

        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-10 pt-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C08A2E]">
                Systems Instrument · Self-Hosted Automation Architecture
              </p>
              <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,58px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#EDE6D8]">
                Autonomous agent pipeline with quota failover.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-[54ch] text-[17px] leading-[1.62] text-[#A69D8E]">
                One dark instrument band to show how the stack actually moves
                packets: messaging triggers into n8n and Hermes Agent, resilient
                9Router fallback, and automated code shipping to GitHub and
                Vercel. Select any node to inspect its role.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <PipelineDiagram />
        </Reveal>
      </div>
    </section>
  );
}
