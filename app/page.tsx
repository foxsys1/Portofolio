import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import { IDENTITY, HERO_STATS, WORK_PROJECTS, EXPERIENCE_LIST } from "@/lib/data";

export default function HomePage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured);

  return (
    <PageTransition>
      <TopNav />
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 sm:py-12 lg:py-20">
        {/* Ancient Greece Hero: Papyrus Daylight */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-kraft-sm border border-kraft-matte-200 bg-kraft-matte-50 text-terracotta-8">
              <span className="font-body-mono text-xs font-semibold text-terracotta-8">FORGE OF HEPHAESTUS v2</span>
              <span className="font-body-mono text-xs text-ink-muted">· PORTFOLIO · SUNLIT PAPYRUS DAYLIGHT</span>
            </div>

            <h1 className="font-zodiak text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-ink-antique tracking-tight">
              I engineer resilient AI systems<span className="text-terracotta-8"> &amp; leak-free ML</span>.
            </h1>

            <p className="font-satoshi text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-ink-body max-w-xl">
              {IDENTITY.lead}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/work" className="btn-terracotta">
                Explore Quests →
              </Link>
              <Link href="/lab" className="btn-ghost">
                Open Lab →
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-kraft-matte-150 pt-6">
              <div className="flex-shrink-0 h-12 w-12 rounded-kraft-md bg-kraft-matte-100 border border-kraft-matte-200 flex items-center justify-center">
                <img src="/assets/brand-mark.svg" width={40} height={40} alt="Brand mark" className="text-terracotta-8" />
              </div>
              <div className="space-y-1">
                <p className="font-satoshi text-sm font-medium text-ink-antique">{IDENTITY.shortName.toUpperCase()} · {IDENTITY.location}</p>
                <p className="font-body-mono text-xs text-ink-muted uppercase tracking-wider">{IDENTITY.timezone} · {IDENTITY.availability}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="kraft-mat-card h-[420px] w-full max-w-md rounded-kraft-lg border border-kraft-matte-200 bg-kraft-matte-100 shadow-kraft-sm flex flex-col items-center justify-center p-8">
              <div className="flex items-center gap-2 mb-4 text-terracotta-8 font-body-mono text-xs">
                <span className="w-2 h-2 rounded-full bg-terracotta-8 animate-pulse" /> Live build
              </div>
              <img src="/assets/dioramas/alfred-day.webp" alt="Alfred dual-node diorama" className="max-h-[260px] w-auto object-contain" />
              <p className="mt-4 font-satoshi text-xs text-ink-muted leading-relaxed text-center">Dual-node AI homelab · BGP LLM mesh · $0 default spend</p>
            </div>
          </div>
        </section>

        {/* 4-Bay Proof Strip */}
        <section aria-label="Key verified metrics">
          <div data-equal-row="proof-stats" className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="kraft-mat-card p-6 border border-kraft-matte-200 bg-kraft-matte-50 flex flex-col justify-between h-full">
                <div>
                  <p className="font-satoshi text-xs font-semibold text-ink-muted uppercase tracking-wider">{stat.label}</p>
                  <p className="font-zodiak text-[clamp(1.5rem,2vw,2rem)] leading-none text-ink-antique">{stat.value}</p>
                </div>
                <p className="font-body-mono text-xs text-ink-muted mt-3 leading-relaxed">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-kraft-matte-150" aria-hidden="true" />

        {/* Featured Work Grid */}
        <section aria-labelledby="featured-work-heading" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-body-mono text-xs text-terracotta-8 uppercase tracking-widest">Quest Log 01-04</p>
              <h2 id="featured-work-heading" className="font-zodiak text-xl leading-snug text-ink-antique">Shipped Systems &amp; Benchmarks</h2>
            </div>
            <Link href="/work" className="btn-terracotta">View All Quests →</Link>
          </div>

          <div data-equal-row="home-work" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featured.map((project) => (
              <article key={project.slug} className="kraft-mat-card p-6 border border-kraft-matte-200 bg-kraft-matte-50 hover:border-terracotta-4 transition-colors h-full flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-14 w-14 rounded-kraft-md bg-kraft-matte-100 border border-kraft-matte-200 flex items-center justify-center p-2">
                    <img src={project.spriteSrc} width={40} height={40} alt={project.spriteAlt} className="object-contain" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-body-mono text-[10px] text-ink-muted uppercase tracking-wider">{project.questCode}</span>
                      <span className="font-body-mono text-xs font-semibold bg-terracotta-100 text-terracotta-8 px-2 py-0.5 rounded-sm">{project.statusBadge}</span>
                    </div>
                    <h3 className="font-zodiak text-lg leading-snug text-ink-antique">{project.title}</h3>
                    <p className="font-body-mono text-sm font-semibold text-terracotta-8">{project.keyMetric.value}</p>
                    <p className="mt-2 font-satoshi text-sm text-ink-body leading-relaxed">{project.tagline}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-kraft-matte-150 pt-4">
                  <Link href={`/work/${project.slug}`} className="btn-terracotta">Read Quest →</Link>
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">Repo →</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className="border-kraft-matte-150" aria-hidden="true" />

        {/* Bottom Row: Experience + CTA */}
        <section data-equal-row="home-bottom" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 kraft-mat-card p-8 border border-kraft-matte-200 bg-kraft-matte-50 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <p className="font-body-mono text-xs text-terracotta-8 uppercase tracking-widest">Quest Chronicle</p>
              <h2 className="font-zodiak text-xl leading-snug text-ink-antique">Where I&#39;ve Built</h2>
              <ul className="mt-4 space-y-3">
                {EXPERIENCE_LIST.slice(0, 3).map((item) => (
                  <li key={item.index} className="flex justify-between items-start border-b border-kraft-matte-100 pb-3 last:border-0">
                    <div>
                      <p className="font-satoshi text-sm font-medium text-ink-antique">{item.org} <span className="text-terracotta-8 font-body-mono">· {item.role}</span></p>
                      <p className="mt-1 font-body-mono text-xs text-ink-muted">{item.outcome}</p>
                    </div>
                    <span className="font-body-mono text-xs text-ink-muted">{item.period}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/journey" className="mt-4 inline-block font-body-mono text-xs font-semibold text-terracotta-8 underline-offset-4 hover:underline">Full Quest Log →</Link>
          </div>

          <div className="lg:col-span-5 kraft-mat-card p-8 border border-terracotta-4 bg-terracotta-50 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <p className="font-body-mono text-xs text-terracotta-8 uppercase tracking-widest">Comms Relay</p>
              <h2 className="font-zodiak text-xl leading-snug text-ink-antique">Need an Engineer Who Verifies Everything?</h2>
              <p className="font-satoshi text-sm text-ink-body leading-relaxed">Available for freelance backend/AI builds and paid internships. Direct response from Yogyakarta (UTC+7).</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-terracotta">Open Comms →</Link>
              <Link href="/journey" className="btn-ghost">Character Sheet →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}
