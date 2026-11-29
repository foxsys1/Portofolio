import Reveal from "@/components/Reveal";
import FatesPipelineDiagram from "@/components/svg/FatesPipelineDiagram";
import SteleCorner from "@/components/svg/SteleCorner";

export default function PipelineBand() {
  return (
    <section
      id="pipeline"
      className="relative overflow-x-clip bg-[#191412] py-20 text-[#F6EFE4] sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Classical architectural bronze corners at band top */}
        <SteleCorner
          position="tl"
          tone="bronze"
          className="absolute left-5 top-0 sm:left-8 lg:left-10"
        />
        <SteleCorner
          position="tr"
          tone="bronze"
          className="absolute right-5 top-0 sm:right-8 lg:right-10"
        />

        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-10 pt-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[32px] font-bold leading-none text-[#EC8870] sm:text-[38px]">
                  II
                </span>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#D58E1A]">
                  Chapter II · The Fates Thread Pipeline
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(29px,3.3vw,46px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F6EFE4]">
                Autonomous agent routing with multi-provider quota failover.
              </h2>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <p className="max-w-[54ch] text-[16px] leading-[1.62] text-[#BEB3A3] sm:text-[17px]">
                Every task enters over Telegram or webhooks, passes through n8n
                and Hermes Agent orchestration, falls back cleanly via 9Router
                when quotas exhaust, and ships verified commits through
                Antigravity CLI, GitHub, and Vercel. Select any stage below.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <FatesPipelineDiagram />
        </Reveal>
      </div>
    </section>
  );
}
