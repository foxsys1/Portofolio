import PageTransition from "@/components/PageTransition";
import ProfileLeftRail from "@/components/ProfileLeftRail";
import ChiptuneSynthDeck from "@/components/ChiptuneSynthDeck";
import PixelIcon from "@/components/PixelIcon";
import { SlugBytePatrol } from "@/components/WanderingRpgCompanion";
import { IDENTITY, ROLE_PILLS, TECH_ARSENAL } from "@/lib/data";

export default function HomePage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6 sm:py-5">
        {/* MAIN FRAMED SHELTER SHEET WITH PATROLLING SLUG-BYTE */}
        <div>
          <SlugBytePatrol variant="hero" />
          <section className="rw-panel-concrete p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] lg:items-stretch lg:gap-8">
              {/* LEFT COLUMN: Shelter portrait + affiliation + Karma widget + STATS.JSON */}
              <ProfileLeftRail />

              {/* RIGHT COLUMN: Monolithic Rodondo wordmark + slots + Estranged Deck + Terminal */}
              <div className="flex min-w-0 flex-col gap-5">
                <div className="min-w-0">
                  <h1 className="font-monument hero-shadow-monument text-[clamp(3.6rem,7vw,5.5rem)] leading-[0.86] tracking-[0.04em] text-[var(--text-primary)]">
                    {IDENTITY.firstName}
                  </h1>
                  <h2 className="font-monument hero-shadow-monument mt-1 text-[clamp(3.6rem,7vw,5.5rem)] leading-[0.86] tracking-[0.04em] text-[var(--accent-ochre)]">
                    {IDENTITY.lastName}
                  </h2>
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

                  <div className="flex flex-1 flex-col justify-center gap-3 p-4 sm:p-5">
                    <div className="rw-slot w-fit px-2.5 py-1 text-xs font-bold text-[var(--accent-ochre)]">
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
                </section>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
