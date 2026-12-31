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
import {
  IDENTITY,
  KARMA_ICONS,
  ROLE_PILLS,
  TECH_ARSENAL,
  WORK_PROJECTS,
} from "@/lib/data";

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-3 sm:px-6 sm:py-5">
        {/* MAIN FRAMED SHELTER SHEET WITH PATROLLING SLUG-BYTE */}
        <div>
          <SlugBytePatrol variant="hero" />
          <section className="rw-panel-concrete p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] lg:items-stretch lg:gap-8">
              {/* LEFT COLUMN: Shelter portrait + affiliation + Karma widget + STATS.JSON */}
              <ProfileLeftRail />

              {/* RIGHT COLUMN: Monolithic Rodondo wordmark + Sentinel + slots + Estranged Deck + Terminal */}
              <div className="flex min-w-0 flex-col gap-5">
                <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h1 className="font-monument hero-shadow-monument text-[clamp(3.6rem,7vw,5.5rem)] leading-[0.86] tracking-[0.04em] text-[var(--text-primary)]">
                      {IDENTITY.firstName}
                    </h1>
                    <h2 className="font-monument hero-shadow-monument mt-1 text-[clamp(3.6rem,7vw,5.5rem)] leading-[0.86] tracking-[0.04em] text-[var(--accent-ochre)]">
                      {IDENTITY.lastName}
                    </h2>
                  </div>

                  <div className="hidden sm:inline-flex">
                    <AlfredSentinelBadge size={72} />
                  </div>
                </div>

                {/* Uniform Recessed Inventory Role Plaques (Zero Rainbow Pills) */}
                <div className="flex flex-wrap gap-2">
                  {ROLE_PILLS.map((label) => (
                    <span
                      key={label}
                      className="rw-slot px-2.5 py-1 font-rpg text-[11px] font-bold tracking-wider uppercase sm:text-xs"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Shelter Audio Terminal (Guns N' Roses Estranged + Synth) */}
                <ChiptuneSynthDeck />

                {/* Industrial Flanged Pipe Divider */}
                <hr className="rw-divider-pipe" />

                {/* Recessed Concrete Terminal Window */}
                <section
                  aria-label="About Yazid terminal window"
                  className="rw-panel-recessed flex flex-1 flex-col overflow-hidden"
                >
                  <div className="rw-header-strip flex items-center justify-between px-4 py-2">
                    <div className="flex items-center gap-2 font-rpg text-xs font-bold text-[var(--text-primary)]">
                      <PixelIcon name="terminal" size={15} />
                      <span>yazid@homelab:~</span>
                    </div>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--border-muted)]" />
                      <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-ochre)]" />
                      <span className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-moss)]" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                    <div className="space-y-3">
                      <div className="rw-slot px-2.5 py-1 text-xs font-bold text-[var(--accent-ochre)]">
                        $ ./yazid --info
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                        {IDENTITY.bio}
                      </p>

                      <div>
                        <p className="mb-2 text-xs font-bold tracking-widest text-[var(--text-secondary)] uppercase">
                          TECH ARSENAL:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {TECH_ARSENAL.map((skill) => (
                            <span
                              key={skill}
                              className="rw-slot justify-center px-2.5 py-1 text-center text-[11px] font-bold whitespace-nowrap"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3">
                      <Link
                        href="/projects"
                        className="rw-btn rw-btn-moss h-10 px-3 text-xs"
                      >
                        <PixelIcon name="folder" size={14} />
                        <span>PROJECTS</span>
                      </Link>
                      <Link
                        href="/lab"
                        className="rw-btn rw-btn-stone h-10 px-3 text-xs"
                      >
                        <PixelIcon name="zap" size={14} />
                        <span>SYSTEMS LAB</span>
                      </Link>
                      <Link
                        href="/contact"
                        className="rw-btn rw-btn-stone h-10 px-3 text-xs"
                      >
                        <PixelIcon name="mail" size={14} />
                        <span>CONTACT</span>
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </div>

        <hr className="rw-divider-pipe" />

        {/* INTERACTIVE 3D VOXEL RELIC CHAMBER */}
        <RelicChamberSection mode="home" />

        <hr className="rw-divider-pipe" />

        {/* BELOW THE FOLD: BALANCED 2-COL VERIFIED BUILDS */}
        <section aria-labelledby="ship-log-heading" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={KARMA_ICONS[5]}
                  width={18}
                  height={18}
                  alt=""
                  aria-hidden="true"
                  className="pixelated h-[18px] w-[18px]"
                />
                <span className="text-xs font-bold tracking-widest text-[var(--text-secondary)] uppercase">
                  FEATURED SHIP LOG
                </span>
              </div>
              <h2
                id="ship-log-heading"
                className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.4rem,4.5vw,3.6rem)] leading-[0.9] tracking-[0.04em] text-[var(--text-primary)]"
              >
                <span>VERIFIED</span>
                <span className="text-[var(--accent-ochre)]">BUILDS</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="rw-btn rw-btn-stone shrink-0 px-4 py-2 text-xs"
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
