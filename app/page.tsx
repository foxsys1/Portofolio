import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import PixelHomelabStage from "@/components/PixelHomelabStage";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";
import PixelIcon from "@/components/PixelIcon";
import { EXPERIENCE_LIST, HERO_STATS, IDENTITY, WORK_PROJECTS } from "@/lib/data";

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
        {/* Asymmetric 12-Col CRT Hero */}
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Identity & Boot Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 border-2 border-[var(--accent)] bg-[var(--surface)] px-3 py-1.5">
              <PixelIcon name="status-online" size={16} />
              <span className="font-pixel-ui text-[12px] text-[var(--accent)]">
                &gt; BOOT YAZID.SYS // UGM INFO ENG
              </span>
            </div>

            <h1 className="font-pixel-display text-[clamp(1.15rem,2.2vw,1.75rem)] leading-[1.6] text-[var(--ink)]">
              SELF-HOSTED AI SYSTEMS &amp;{" "}
              <span className="crt-glow-text text-[var(--accent)]">LEAK-FREE ML</span>.
            </h1>

            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
              {IDENTITY.lead}
            </p>

            {/* Primary Stepped Pixel CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link href="/work" className="pixel-btn pixel-btn-primary text-xs">
                <span>EXPLORE QUESTS</span>
                <PixelIcon name="arrow-right" size={16} />
              </Link>
              <Link href="/lab" className="pixel-btn text-xs">
                <PixelIcon name="terminal" size={16} />
                <span>OPEN LAB</span>
              </Link>
            </div>

            {/* Companion Mascot + Social Links Card */}
            <div className="pixel-box flex items-center gap-4 p-3.5">
              <div className="pixel-box-dark flex h-20 w-16 shrink-0 items-center justify-center p-1">
                <img
                  src="/pixel/yazid-mascot.gif"
                  width={48}
                  height={64}
                  alt="Yazid Ata animated pixel mascot"
                  className="pixelated h-16 w-12"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-pixel-ui text-xs text-[var(--gold-bright)]">
                  {IDENTITY.shortName.toUpperCase()} {"//"} {IDENTITY.timezone}
                </p>
                <p className="mt-1 font-pixel-term text-lg leading-tight text-[var(--ink)]">
                  {IDENTITY.availability}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={IDENTITY.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1 font-pixel-ui text-[12px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <PixelIcon name="github" size={16} />
                    <span>GITHUB</span>
                  </a>
                  <a
                    href={IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1 font-pixel-ui text-[12px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <PixelIcon name="linkedin" size={16} />
                    <span>LINKEDIN</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 py-1 font-pixel-ui text-[12px] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <PixelIcon name="mail" size={16} />
                    <span>MAIL</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right CRT Homelab Workbench Monitor */}
          <div className="lg:col-span-7">
            <PixelHomelabStage />
          </div>
        </section>

        {/* 4-Bay CRT Telemetry Proof Strip */}
        <section aria-label="Key verified metrics">
          <div
            data-equal-row="proof-stats"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HERO_STATS.map((stat) => (
              <div
                key={stat.id}
                className="pixel-box flex h-full flex-col justify-between p-4"
              >
                <p className="font-pixel-ui text-[12px] text-[var(--ink-muted)]">
                  {stat.label}
                </p>
                <p className="font-pixel-display crt-glow-text mt-2 text-lg text-[var(--accent)] sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-2 font-pixel-term text-lg leading-tight text-[var(--ink)]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="pixel-divider" aria-hidden="true" />

        {/* 2x2 Quest-Log Featured Work Grid */}
        <section aria-labelledby="featured-work-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-pixel-ui text-xs text-[var(--accent)]">
                {"// QUEST LOG 01-04"}
              </p>
              <h2
                id="featured-work-heading"
                className="font-pixel-display mt-2 text-base leading-relaxed text-[var(--ink)] sm:text-lg"
              >
                SHIPPED SYSTEMS &amp; BENCHMARKS
              </h2>
            </div>
            <Link href="/work" className="pixel-btn text-xs">
              <span>VIEW ALL QUESTS</span>
              <PixelIcon name="arrow-right" size={16} />
            </Link>
          </div>

          <div
            data-equal-row="home-work"
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {featured.map((project) => (
              <article
                key={project.slug}
                className="pixel-box flex h-full flex-col justify-between p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-2.5">
                    <span className="font-pixel-ui text-xs text-[var(--gold-bright)]">
                      [{project.questCode}] // {project.category}
                    </span>
                    <span className="font-pixel-ui text-[12px] text-[var(--accent)]">
                      {project.statusBadge}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-4">
                    <div className="pixel-box-dark flex h-16 w-16 shrink-0 items-center justify-center p-1.5">
                      <img
                        src={project.spriteSrc}
                        width={48}
                        height={48}
                        alt={project.spriteAlt}
                        className="pixelated h-12 w-12"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-pixel-ui text-sm leading-snug text-[var(--ink)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-pixel-term text-lg text-[var(--accent)]">
                        {project.keyMetric.value}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-[var(--ink-muted)]">{project.tagline}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t-2 border-[var(--border-strong)] pt-3.5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="pixel-btn pixel-btn-primary !min-h-[40px] text-xs"
                  >
                    <span>READ LOG</span>
                    <PixelIcon name="arrow-right" size={16} />
                  </Link>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pixel-btn !min-h-[40px] text-xs"
                    >
                      <PixelIcon name="github" size={16} />
                      <span>REPO</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Dual-Node Mesh Topology */}
        <MeshFailoverSim />

        {/* Interactive ML Benchmark Terminal */}
        <MlBenchmarkBench />

        <div className="pixel-divider" aria-hidden="true" />

        {/* Equal-Height Bottom Row: Experience Chronicle + Comms CTA */}
        <section
          data-equal-row="home-bottom"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <div className="pixel-box flex h-full flex-col justify-between p-5 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border-strong)] pb-3">
                <span className="font-pixel-ui text-xs text-[var(--accent)]">
                  {"// QUEST CHRONICLE"}
                </span>
                <Link
                  href="/journey"
                  className="font-pixel-ui text-xs text-[var(--gold-bright)] hover:underline"
                >
                  FULL LOG -&gt;
                </Link>
              </div>
              <ul className="mt-4 space-y-3">
                {EXPERIENCE_LIST.slice(0, 3).map((item) => (
                  <li
                    key={item.index}
                    className="pixel-box-dark flex flex-col justify-between gap-1 p-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-pixel-ui text-xs text-[var(--ink)]">
                        {item.org} <span className="text-[var(--accent)]">{"//"} {item.role}</span>
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.outcome}</p>
                    </div>
                    <span className="shrink-0 font-pixel-term text-lg text-[var(--gold)]">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pixel-box-accent flex h-full flex-col justify-between p-5 lg:col-span-5">
            <div>
              <p className="font-pixel-ui text-xs text-[var(--gold-bright)]">
                {"// BBS COMMS RELAY"}
              </p>
              <h2 className="font-pixel-display mt-3 text-base leading-relaxed text-[var(--ink)]">
                NEED AN ENGINEER WHO VERIFIES EVERYTHING?
              </h2>
              <p className="mt-3 text-sm text-[var(--ink-muted)]">
                Available for freelance backend/AI builds and paid internships. Direct response from
                Yogyakarta (UTC+7).
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="pixel-btn pixel-btn-primary text-xs">
                <PixelIcon name="mail" size={16} />
                <span>OPEN COMMS</span>
              </Link>
              <Link href="/journey" className="pixel-btn text-xs">
                <PixelIcon name="grad" size={16} />
                <span>CHARACTER SHEET</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
