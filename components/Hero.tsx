import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { HERO_METRICS, IDENTITY } from "@/lib/data";
import Reveal from "@/components/Reveal";
import DoricPediment from "@/components/svg/DoricPediment";
import LaurelBracket from "@/components/svg/LaurelBracket";
import BrushUnderline from "@/components/svg/BrushUnderline";
import GreekCoinStamp from "@/components/svg/GreekCoinStamp";

export default function Hero() {
  return (
    <section
      id="intro"
      className="relative overflow-x-clip bg-[#F6EFE4] pb-10 pt-6 sm:pb-12 sm:pt-8 lg:pb-10 lg:pt-6"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 5 cols editorial thesis, CTAs, and laurel-framed verified proof */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#8A5908]">
                  Workshop of Hephaestus · AI/ML &amp; Autonomous Systems
                </p>
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                  {IDENTITY.affiliation}
                </p>
              </div>

              <h1 className="mt-3 font-display text-[clamp(36px,4.4vw,64px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#191412]">
                <span className="block">Autonomous</span>
                <span className="block">
                  <span className="font-normal text-[#BD383F]">AI &amp;</span>{" "}
                  <span className="inline-block">
                    <span>measured</span>
                    <BrushUnderline className="mt-0.5" />
                  </span>
                </span>
                <span className="block">ML systems.</span>
              </h1>

              <p className="mt-4 max-w-[44ch] font-sans text-[clamp(16px,1.35vw,19px)] font-normal leading-[1.5] tracking-[-0.005em] text-[#3B322C]">
                {IDENTITY.positioningSubline}
              </p>

              {/* Primary and secondary pill CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#BD383F] px-5 py-2.5 font-sans text-[14px] font-medium leading-[1.2] text-[#FBF7F0] transition-colors duration-[420ms] hover:bg-[#99262D]"
                >
                  <span>Start a Project</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full border border-[#191412]/25 bg-[#FBF7F0] px-5 py-2.5 font-sans text-[14px] font-medium leading-[1.2] text-[#191412] transition-colors duration-[420ms] hover:border-[#BD383F] hover:text-[#BD383F]"
                >
                  Inspect Flagship Work
                </a>
              </div>

              {/* Availability pill */}
              <div className="mt-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#2B5B51]/30 bg-[#FBF7F0] px-3.5 py-1.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#2B5B51]"
                />
                <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#2B5B51]">
                  {IDENTITY.availability}
                </span>
              </div>
            </Reveal>

            {/* Laurel-framed verified metrics strip */}
            <Reveal
              delay={0.1}
              className="mt-6 border-t border-[#191412]/16 pt-4"
            >
              <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                Verified Hold-out &amp; Lichess Corpus Proof
              </p>

              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {HERO_METRICS.map((metric, idx) => (
                  <div
                    key={metric.id}
                    className={`min-w-0 ${
                      idx > 0
                        ? "border-t border-[#191412]/12 pt-3 sm:border-l sm:border-t-0 sm:pl-3.5 sm:pt-0"
                        : ""
                    }`}
                  >
                    <div className="inline-flex items-center gap-1">
                      {metric.laurelFramed && (
                        <LaurelBracket side="left" delay={0.14 + idx * 0.1} />
                      )}
                      <span className="font-mono text-[20px] leading-none tracking-[-0.02em] text-[#191412] tabular-nums xl:text-[22px]">
                        {metric.value}
                      </span>
                      {metric.laurelFramed && (
                        <LaurelBracket side="right" delay={0.14 + idx * 0.1} />
                      )}
                    </div>
                    <p className="mt-1.5 font-sans text-[13px] font-medium leading-[1.3] text-[#191412]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] leading-[1.4] text-[#625850]">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: 7 cols Doric temple plate + dedicated outer gutter for Greek Coin Stamp */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-end xl:gap-5">
              {/* Doric Pediment + 0px Marble Stele Plate (bottom stays well under 880px on 1440x900) */}
              <figure className="w-full max-w-[500px] lg:mx-auto xl:mx-0">
                <DoricPediment />

                <div className="border-x border-b border-[#191412]/20 bg-[#FBF7F0]">
                  <div className="w-full bg-[#EAE0D0]">
                    <Image
                      src="/assets/hero-temple-talos.png"
                      alt="Cut-paper Greek Doric temple illustration where the bronze automaton Talos orchestrates golden signal lamps above stylized Aegean waves"
                      width={1024}
                      height={1024}
                      priority
                      className="block aspect-square w-full object-cover"
                    />
                  </div>

                  {/* Sibling editorial caption below the plate (zero text overlay on image) */}
                  <figcaption className="flex flex-col justify-between gap-2 border-t border-[#191412]/16 bg-[#FBF7F0] px-4 py-3 sm:flex-row sm:items-center sm:px-5">
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-bold leading-[1.25] text-[#191412]">
                        Plate 00: Talos &amp; the Autonomous Workshop
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                        {IDENTITY.shortName} · {IDENTITY.location} (
                        {IDENTITY.timezone})
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 border border-[#2B5B51]/30 bg-[#D8E8E4] px-2.5 py-1 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.11em] text-[#2B5B51]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#2B5B51]"
                      />
                      n8n · CatBoost
                    </span>
                  </figcaption>
                </div>
              </figure>

              {/* Dedicated non-overlapping outer gutter for the Greek Coin Stamp */}
              <div className="hidden shrink-0 flex-col items-center gap-4 pt-14 xl:flex">
                <GreekCoinStamp />
                <div className="h-24 w-px bg-[#191412]/16" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#625850]">
                  UTC+7
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
