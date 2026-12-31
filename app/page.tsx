import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import ProfileLeftRail from "@/components/ProfileLeftRail";
import ChiptuneSynthDeck from "@/components/ChiptuneSynthDeck";
import ProjectWindowCard from "@/components/ProjectWindowCard";
import RelicChamberSection from "@/components/RelicChamberSection";
import PixelIcon from "@/components/PixelIcon";
import {
  AlfredSentinelBadge,
  SlugBytePatrol,
} from "@/components/WanderingRpgCompanion";
import { IDENTITY, ROLE_PILLS, TECH_ARSENAL, WORK_PROJECTS } from "@/lib/data";

const PILL_STYLES: Record<(typeof ROLE_PILLS)[number]["color"], string> = {
  pink: "bg-[#C86DF2] text-[#120B19] border-[#6D2A8E]",
  blue: "bg-[#34D5FF] text-[#09101A] border-[#117FA3]",
  coral: "bg-[#B0441E] text-white border-[#5E210C]",
  yellow: "bg-[#E6B83A] text-[#16120B] border-[#8A6210]",
  mint: "bg-[#3EB489] text-[#09101A] border-[#1D694D]",
};

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-3 sm:px-6 sm:py-5">
        {/* MAIN FRAMED SHELTER SHEET WITH PATROLLING SLUG-BYTE */}
        <div>
          <SlugBytePatrol variant="hero" />
          <section className="rpg-frame-shelter p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[36%_1fr] lg:gap-8">
              {/* LEFT COLUMN (~36%): Rain World portrait + banner + cycle gauge + STATS.JSON */}
              <ProfileLeftRail />

              {/* RIGHT COLUMN (~64%): Giant 2-tone name + Alfred Sentinel + pills + Estranged Deck + Terminal */}
              <div className="flex min-w-0 flex-col gap-5">
                <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h1 className="font-display hero-shadow-ink text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.08] text-[var(--ink)]">
                      {IDENTITY.firstName}
                    </h1>
                    <h2 className="font-display hero-shadow-cyan mt-1 text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.08] text-[var(--accent-cyan)]">
                      {IDENTITY.lastName}
                    </h2>
                  </div>

                  <AlfredSentinelBadge size={72} />
                </div>

                {/* Role Sticker Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {ROLE_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={`rpg-chip px-3 py-1.5 text-[11px] font-bold tracking-wide uppercase sm:text-xs ${PILL_STYLES[pill.color]}`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>

                {/* Rain World Outskirts-Emerald Estranged & ZzFX Audio Deck */}
                <ChiptuneSynthDeck />

                {/* Industrial Karma Chain Divider */}
                <hr className="rpg-divider-chain" />

                {/* Recessed Slate Terminal Window */}
                <section
                  aria-label="About Yazid terminal window"
                  className="rpg-frame-inset overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b-[3px] border-[var(--border-stone)] bg-[#09101A] px-4 py-2 text-[#34D5FF]">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <PixelIcon name="terminal" size={15} />
                      <span>root@laptopold:~</span>
                    </div>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="inline-block h-2.5 w-2.5 border border-[#09101A] bg-[#3EB489]" />
                      <span className="inline-block h-2.5 w-2.5 border border-[#09101A] bg-[#E6B83A]" />
                      <span className="inline-block h-2.5 w-2.5 border border-[#09101A] bg-[#C9243C]" />
                    </div>
                  </div>

                  <div className="space-y-3 p-4">
                    <div className="rpg-chip inline-flex items-center gap-2 border-[#8A6210] bg-[#E6B83A] px-3 py-1 text-xs font-bold text-[#16120B]">
                      $ ./yazid --info
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--ink)]">
                      {IDENTITY.bio}
                    </p>

                    <div>
                      <p className="mb-2 text-xs font-bold tracking-widest text-[var(--ink-muted)] uppercase">
                        TECH ARSENAL:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {TECH_ARSENAL.map((skill) => (
                          <span
                            key={skill}
                            className="rpg-chip bg-[var(--surface-card)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </div>

        <hr className="rpg-divider-chain" />

        {/* INTERACTIVE 3D VOXEL RELIC CHAMBER */}
        <RelicChamberSection mode="home" />

        <hr className="rpg-divider-chain" />

        {/* BELOW THE FOLD: BALANCED 2-COL VERIFIED BUILDS */}
        <section aria-labelledby="ship-log-heading" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/pixel-pop/sprite-star.png"
                  width={18}
                  height={18}
                  alt=""
                  aria-hidden="true"
                  className="pixelated h-[18px] w-[18px]"
                />
                <span className="text-xs font-bold tracking-widest text-[var(--ink-muted)] uppercase">
                  FEATURED SHIP LOG
                </span>
              </div>
              <h2
                id="ship-log-heading"
                className="font-display flex flex-wrap items-center gap-3 text-lg leading-relaxed text-[var(--ink)] sm:text-2xl"
              >
                <span>VERIFIED</span>
                <span className="inline-block -rotate-2 border-[3px] border-[#09101A] bg-[#E6B83A] px-2.5 py-1 text-[#16120B] shadow-[4px_4px_0_var(--shadow-hard)]">
                  BUILDS
                </span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="rpg-btn rpg-btn-cyan shrink-0 px-4 py-2.5 text-xs"
            >
              <span>ALL {WORK_PROJECTS.length} PROJECTS</span>
              <PixelIcon name="arrow-right" size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectWindowCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
