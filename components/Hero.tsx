const facts = [
  { term: "Now", value: "Open to internships and freelance work" },
  { term: "Studying", value: "Information Engineering at UGM (since 2025)" },
  { term: "Working in", value: "TypeScript, Next.js, Flutter" },
  { term: "Also", value: "Python for data, Linux for security practice" },
  { term: "Based", value: "Yogyakarta, Indonesia (UTC+7)" },
];

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1180px] px-5 sm:px-8">
      <div className="pt-14 sm:pt-20">
        <p className="label">
          Muhammad Arifudin Yazid Ata — Portfolio, 2026
        </p>

        <h1 className="mt-7 max-w-[20ch] font-serif text-[clamp(2.5rem,7vw,5rem)] font-light leading-[0.98] tracking-[-0.025em] text-balance">
          Frontend engineer. I build interfaces, then{" "}
          <em className="italic text-accent">try to break them.</em>
        </h1>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-rule pt-8 sm:mt-16 md:grid-cols-12 md:pb-24">
        <div className="md:col-span-6">
          <p className="text-[17px] leading-[1.62] text-ink-2">
            Third-semester Information Engineering student at Universitas Gadjah
            Mada. Most of my work is TypeScript: Next.js apps, the unglamorous
            parts of state and typing, and layouts that hold up on a phone.
          </p>
          <p className="mt-4 text-[17px] leading-[1.62] text-ink-2">
            I ship Flutter when a project needs to be held rather than clicked,
            and spend the rest of the week on machine-learning notebooks and
            offensive-security practice.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#work"
              className="group inline-flex items-baseline gap-2 text-[15px] text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-accent"
            >
              Selected work
              <span aria-hidden="true" className="text-ink-3 transition-transform duration-150 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href="https://github.com/foxsys1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-ink-2 underline decoration-rule decoration-1 underline-offset-[6px] transition-colors duration-150 hover:text-ink hover:decoration-accent"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/yazid-ata"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-ink-2 underline decoration-rule decoration-1 underline-offset-[6px] transition-colors duration-150 hover:text-ink hover:decoration-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-y-3 self-start sm:grid-cols-[7.5rem_1fr] md:col-span-5 md:col-start-8">
          {facts.map((fact) => (
            <div key={fact.term} className="contents">
              <dt className="label pt-1">{fact.term}</dt>
              <dd className="mb-3 border-b border-rule/70 pb-3 text-[15px] leading-[1.5] text-ink sm:mb-0">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
