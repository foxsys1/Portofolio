import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import ProfileLeftRail from "@/components/ProfileLeftRail";
import ChiptuneSynthDeck from "@/components/ChiptuneSynthDeck";
import ProjectWindowCard from "@/components/ProjectWindowCard";
import PixelIcon from "@/components/PixelIcon";
import { IDENTITY, ROLE_PILLS, TECH_ARSENAL, WORK_PROJECTS } from "@/lib/data";

const PILL_STYLES: Record<(typeof ROLE_PILLS)[number]["color"], string> = {
  pink: "bg-[#FF79C6] text-[#101010]",
  blue: "bg-[#4A90E2] text-white",
  coral: "bg-[#FF554D] text-white",
  yellow: "bg-[#F8E71C] text-[#101010]",
  mint: "bg-[#50E3C2] text-[#101010]",
};

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-4 sm:px-6 sm:py-6">
        {/* MAIN FRAMED PAPER SHEET (inspired by oqexip_desktop_top.png) */}
        <section className="nb-sheet p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[35%_1fr] lg:gap-8">
            {/* LEFT COLUMN (~35%): Halftone portrait + banner + ASCII loader + STATS.JSON */}
            <ProfileLeftRail />

            {/* RIGHT COLUMN (~65%): Giant 2-tone name + pills + Mint ZzFX deck + Terminal */}
            <div className="flex min-w-0 flex-col gap-5">
              {/* Hero Name + Pixel Mascot */}
              <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <h1 className="font-display hero-shadow-dark text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.08] text-[var(--ink)]">
                    {IDENTITY.firstName}
                  </h1>
                  <h2 className="font-display hero-shadow-blue mt-1 text-[clamp(2.25rem,5.2vw,4rem)] leading-[1.08] text-[#4A90E2]">
                    {IDENTITY.lastName}
                  </h2>
                </div>

                <div className="nb-box flex h-20 w-20 shrink-0 items-center justify-center bg-[#F8E71C] p-2 sm:h-24 sm:w-24">
                  <img
                    src="/assets/pixel-pop/mascot-alfred.png"
                    width={72}
                    height={72}
                    alt="Alfred pixel mascot emblem"
                    className="pixelated h-16 w-16 sm:h-[72px] sm:w-[72px]"
                  />
                </div>
              </div>

              {/* Role Sticker Pills */}
              <div className="flex flex-wrap gap-2.5">
                {ROLE_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`nb-chip px-3 py-1.5 text-[11px] font-bold tracking-wide uppercase sm:text-xs ${PILL_STYLES[pill.color]}`}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>

              {/* Mint-Green Interactive ZzFX Chiptune & Homelab Deck */}
              <ChiptuneSynthDeck />

              {/* Dashed Divider */}
              <hr className="border-t-[3px] border-dashed border-[var(--border)]/35" />

              {/* Blue-Header Terminal Window */}
              <section
                aria-label="About Yazid terminal window"
                className="nb-card overflow-hidden bg-[var(--paper)]"
              >
                <div className="flex items-center justify-between border-b-[3px] border-[var(--border)] bg-[#4A90E2] px-4 py-2 text-white">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <PixelIcon name="terminal" size={15} />
                    <span>root@laptopold:~</span>
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#50E3C2]" />
                    <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#F8E71C]" />
                    <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#FF554D]" />
                  </div>
                </div>

                <div className="space-y-3 p-4 sm:p-4">
                  <div className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#F8E71C] px-3 py-1 text-xs font-bold text-[#101010] shadow-[3px_3px_0_#101010]">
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
                          className="nb-chip bg-[var(--paper-alt)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink)]"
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

        {/* BELOW THE FOLD: COMPACT FEATURED SHIP LOG */}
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
                <span className="inline-block -rotate-2 border-[3px] border-[var(--border)] bg-[#F8E71C] px-2.5 py-1 text-[#101010] shadow-[4px_4px_0_var(--shadow-color)]">
                  BUILDS
                </span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="nb-btn shrink-0 bg-[#4A90E2] px-4 py-2.5 text-xs text-white"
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
