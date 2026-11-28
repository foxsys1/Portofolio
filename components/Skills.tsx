import Section from "./Section";

const groups = [
  {
    term: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++"],
  },
  {
    term: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    term: "Mobile",
    items: ["Flutter", "Dart"],
  },
  {
    term: "Data",
    items: ["pandas", "scikit-learn", "CatBoost", "Jupyter"],
  },
  {
    term: "Security",
    items: ["Kali Linux", "Nmap", "Wireshark", "Linux administration"],
  },
  {
    term: "Workflow",
    items: ["Git", "GitHub Actions", "ESLint", "Vercel", "Figma"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" index="03" label="Tooling" title="What I use">
      <p className="text-[17px] leading-[1.62] text-ink-2">
        No percentages. These are the tools I have actually shipped something
        with, grouped by where they sit in a project.
      </p>

      <dl className="mt-8 border-t border-rule">
        {groups.map((group) => (
          <div
            key={group.term}
            className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-rule py-5 sm:grid-cols-[7.5rem_1fr]"
          >
            <dt className="label pt-1">{group.term}</dt>
            <dd className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
              {group.items.map((item, i) => (
                <span key={item} className="flex items-baseline gap-2 text-[15px] leading-[1.5] text-ink">
                  {item}
                  {i < group.items.length - 1 ? (
                    <span aria-hidden="true" className="text-ink-3/50">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
