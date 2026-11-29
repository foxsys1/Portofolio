import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { HERO_METRICS, IDENTITY } from "@/lib/data";
import Reveal from "@/components/Reveal";
import MarginDash from "@/components/svg/MarginDash";
import CircledEmphasis from "@/components/svg/CircledEmphasis";
import CalloutArrow from "@/components/svg/CalloutArrow";
import DashedRainbowArc from "@/components/svg/DashedRainbowArc";
import RotatingStamp from "@/components/svg/RotatingStamp";

export default function Hero() {
  return (
    <section
      id="intro"
      className="relative overflow-x-clip bg-[#F4EFE6] pb-8 pt-4 sm:pb-10 sm:pt-6 lg:pb-10 lg:pt-5"
    >
      {/* 9-row warm dashed arc clipped cleanly to Hero right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-6 z-0 w-[360px] sm:-right-24 sm:-top-4 sm:w-[540px] lg:-right-24 lg:-top-10 lg:w-[680px]"
      >
        <DashedRainbowArc className="h-auto w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1.18fr)] lg:items-center lg:gap-10">
          {/* Left Column (editorial spine) */}
          <div className="min-w-0 max-w-[560px]">
            <Reveal>
              {/* Balanced 2-line 11px eyebrow: full text visible at 390px and desktop */}
              <p
                data-hero-eyebrow
                className="max-w-full font-mono text-[11px] uppercase leading-[1.5] tracking-[0.1em] text-[#9E6B1E]"
              >
                <span className="block">AI/ML + Automation Engineer</span>
                <span className="block text-[#6B6257]">
                  {IDENTITY.affiliation}
                </span>
              </p>

              {/* Big calm Cabinet Grotesk display H1: explicit 3 balanced lines */}
              <h1 className="mt-3 font-display text-[clamp(42px,5.5vw,88px)] font-bold leading-[0.94] tracking-[-0.035em] text-[#191613]">
                <span className="block whitespace-nowrap">AI agents</span>
                <span className="block whitespace-nowrap">
                  <span className="font-medium text-[#A85C33]">and</span>{" "}
                  <span className="relative inline-block pb-1">
                    measured
                    <svg
                      viewBox="0 0 240 16"
                      fill="none"
                      aria-hidden="true"
                      data-svg-mark="headline-underline"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-0.5 left-0 h-3 w-full overflow-visible select-none"
                    >
                      <path
                        d="M3 11 C58 4, 152 3, 237 10"
                        stroke="#A85C33"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </span>
                </span>
                <span className="block whitespace-nowrap">ML systems.</span>
              </h1>

              {/* Sentient 400 italic editorial sub-line with MarginDash + curved terracotta callout arrow toward metric strip */}
              <div className="relative mt-4">
                <div className="flex items-start gap-3">
                  <MarginDash className="mt-2" />
                  <p className="max-w-[44ch] font-serif text-[clamp(17px,1.45vw,21px)] italic leading-[1.38] tracking-[-0.01em] text-[#433C34]">
                    {IDENTITY.positioningSubline}
                  </p>
                </div>

                {/* Curved terracotta 2.5px callout arrow sweeping from sub-line toward metric strip */}
                <CalloutArrow
                  direction="subline-curve"
                  className="absolute -bottom-[112px] right-1 hidden h-[110px] w-12 sm:block lg:right-2"
                />

                {/* Action pills (max 2 CTAs) + availability status pill */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 pr-10 sm:pr-14">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A85C33] px-5 py-2.5 text-[15px] font-medium text-[#FBF7F0] transition-colors duration-[420ms] hover:bg-[#8F4B26]"
                  >
                    <span>Start a Project</span>
                    <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <a
                    href="#work"
                    className="inline-flex items-center justify-center rounded-full border border-[#191613]/25 bg-[#FBF7F0] px-5 py-2.5 text-[15px] font-medium text-[#191613] transition-colors duration-[420ms] hover:border-[#A85C33] hover:text-[#A85C33]"
                  >
                    View Flagship Work
                  </a>
                </div>

                <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#17625B]/25 bg-[#FBF7F0] px-3.5 py-1">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#17625B]"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#17625B]">
                    {IDENTITY.availability}
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Verified proof strip with CalloutArrow & CircledEmphasis on 0.7491 and 38,148 ONLY */}
            <Reveal delay={0.12} className="mt-5 border-t border-[#191613]/16 pt-4">
              <div className="flex items-end justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#6B6257]">
                  Verified hold-out &amp; Lichess dataset proof
                </p>
                <CalloutArrow
                  direction="down-left"
                  className="h-6 w-11 shrink-0 sm:hidden"
                />
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                {HERO_METRICS.map((metric, idx) => (
                  <div
                    key={metric.id}
                    className={
                      idx === 2
                        ? "col-span-2 border-t border-[#191613]/12 pt-3 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0"
                        : ""
                    }
                  >
                    <div className="font-mono text-[22px] leading-none tracking-[-0.02em] text-[#191613] tabular-nums sm:text-[24px]">
                      {metric.circled ? (
                        <CircledEmphasis delay={0.18 + idx * 0.12}>
                          {metric.value}
                        </CircledEmphasis>
                      ) : (
                        <span className="inline-block py-0.5">
                          {metric.value}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] font-medium text-[#191613]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] leading-[1.4] text-[#6B6257]">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column (focal dashed-border cream card + rotating stamp) */}
          <Reveal delay={0.08} className="relative min-w-0">
            <div className="relative pb-2 sm:pb-4 sm:pl-5">
              {/* Signature Direction D 26px dashed card with full-bleed landscape desk plate */}
              <figure
                data-hero-card
                className="hero-dashed-card relative z-10 overflow-hidden"
              >
                <div className="relative w-full overflow-hidden bg-[#FBF7F0]">
                  <Image
                    src="/assets/hero-desk-plate.png"
                    alt="Warm flat-ink overhead desk illustration with a notebook node graph, chess piece, terracotta planters, teal mug, and laptop on cream paper"
                    width={1600}
                    height={1125}
                    priority
                    className="block h-auto w-full object-cover"
                  />
                </div>

                {/* Caption strip cleanly below the plate inside the dashed card */}
                <figcaption className="flex flex-col justify-between gap-2.5 border-t border-[#191613]/14 bg-[#FBF7F0] px-5 py-3.5 sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
                  <div>
                    <p className="font-serif text-[16px] italic leading-[1.32] text-[#191613]">
                      Workbench: agent graph, move-20 chess study, daily build notes.
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#6B6257]">
                      {IDENTITY.shortName} · {IDENTITY.location} ({IDENTITY.timezone})
                    </p>
                  </div>
                  <div className="inline-flex shrink-0 items-center gap-2 border border-[#17625B]/30 bg-[#D8E8E5]/55 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.11em] text-[#17625B]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#17625B]"
                    />
                    <span>n8n · CatBoost · Next.js</span>
                  </div>
                </figcaption>
              </figure>

              {/* Rotating circular textPath stamp overlapping bottom-left corner */}
              <RotatingStamp className="absolute -bottom-4 left-0 z-20 hidden sm:block" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
