import Section from "./Section";

type Project = {
  name: string;
  slug: string;
  year: string;
  description: string;
  stack: string[];
  href: string;
};

const projects: Project[] = [
  {
    name: "KosCheck",
    slug: "hackathon-frontend",
    year: "2026",
    description:
      "Rental-fraud screening for boarding-house listings. A guided assessment scores a listing's risk before anyone pays a deposit — built at the GDGOC UGM hackathon.",
    stack: ["Flutter", "Dart"],
    href: "https://github.com/foxsys1/hackathon-frontend",
  },
  {
    name: "Chess analysis",
    slug: "chess_analysis",
    year: "2026",
    description:
      "My own dataset out of Lichess games: parsing PGN exports, engineering features from the position stream, then modelling on top of it.",
    stack: ["Python", "pandas", "CatBoost"],
    href: "https://github.com/foxsys1/chess_analysis",
  },
  {
    name: "GDGOC UGM API",
    slug: "gdgoc-ugm-api",
    year: "2026",
    description:
      "Content API for the GDGOC UGM chapter — one typed route handler per content type, so the chapter's copy lives in data instead of inside components.",
    stack: ["TypeScript", "Next.js"],
    href: "https://github.com/foxsys1/gdgoc-ugm-api",
  },
  {
    name: "Ames housing",
    slug: "ames_housing_dataset",
    year: "2026",
    description:
      "Kaggle's Ames housing set, worked feature by feature. Less about the leaderboard, more about what a validation split is actually telling you.",
    stack: ["Python", "scikit-learn", "Jupyter"],
    href: "https://github.com/foxsys1/ames_housing_dataset",
  },
  {
    name: "Titanic",
    slug: "titanic_dataset",
    year: "2026",
    description:
      "Six submitted variants of the Titanic problem, each one an exercise in finding the leak rather than the trick.",
    stack: ["Python", "scikit-learn", "Jupyter"],
    href: "https://github.com/foxsys1/titanic_dataset",
  },
  {
    name: "GDGOC study case",
    slug: "study-case-gdgoc",
    year: "2025",
    description:
      "E-commerce frontend study case: catalogue, cart and checkout state held in React context, with the layout built on Tailwind and server components.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://github.com/foxsys1/study-case-gdgoc",
  },
];

const years = [...new Set(projects.map((project) => project.year))];

export default function Projects() {
  let counter = 0;

  return (
    <Section id="work" index="05" label="Selected work" title="Work">
      <p className="max-w-[46ch] text-[17px] leading-[1.62] text-ink-2">
        Most of these are public repositories rather than live sites. Open the
        source if you want to see how something was built.
      </p>

      {years.map((year) => (
        <section key={year} aria-label={`Projects from ${year}`} className="mt-10">
          <h3 className="label flex items-baseline gap-3 border-b border-rule pb-2 text-ink">
            {year}
          </h3>
          <ol>
            {projects
              .filter((project) => project.year === year)
              .map((project) => {
                counter += 1;
                return (
                  <li key={project.slug} className="border-b border-rule">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} — ${project.slug} on GitHub`}
                      className="group grid grid-cols-[1.75rem_1fr] gap-x-4 py-6 sm:grid-cols-[2rem_1fr]"
                    >
                      <span className="label tabular-nums pt-2">
                        {String(counter).padStart(2, "0")}
                      </span>

                      <div>
                        <h4 className="flex items-baseline gap-2 font-serif text-[25px] font-normal leading-[1.15] tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-accent">
                          {project.name}
                          <span
                            aria-hidden="true"
                            className="text-[14px] text-ink-3 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:text-accent"
                          >
                            ↗
                          </span>
                        </h4>
                        <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.6] text-ink-2">
                          {project.description}
                        </p>
                        <p className="mt-3 font-mono text-[12px] leading-[1.5] tracking-[0.03em] text-ink-3">
                          {project.slug} · {project.stack.join(" · ")}
                        </p>
                      </div>
                    </a>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}

      <p className="mt-8 text-[15px] leading-[1.6] text-ink-2">
        Everything else — coursework, older experiments, the C++ assignments — is
        on{" "}
        <a
          href="https://github.com/foxsys1?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-accent"
        >
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}
