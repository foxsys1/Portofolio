import Section from "./Section";

const experience = [
  {
    period: "2025 — now",
    role: "Member, Frontend Division",
    org: "FindIT! UGM",
    note: "Competition and participant-facing web for UGM's largest student IT event. React and Next.js, working against a shared design system.",
  },
  {
    period: "2025 — now",
    role: "Hacker Frontend Team",
    org: "Google Developer Groups on Campus UGM",
    note: "Hackathon team. Built KosCheck, a rental-fraud risk tool for the chapter hackathon, and an e-commerce study case in Next.js.",
  },
  {
    period: "2025",
    role: "Head of Frontend Division",
    org: "KPU KMTETI, UGM",
    note: "Led the frontend team for the student association's election site: design through deployment, plus reviewing everything that shipped.",
  },
  {
    period: "2025",
    role: "Web Development & Data Science Training",
    org: "DTETI UGM — Pelatihan Ganjil",
    note: "Departmental intensive covering modern JavaScript frameworks, data processing, and full-stack fundamentals.",
  },
  {
    period: "2022 — 2023",
    role: "Event Organizer",
    org: "Pentas Tunggal, SMA Negeri 2 Yogyakarta",
    note: "Ran planning and cross-team coordination for a school-wide arts event with several hundred attendees.",
  },
];

export default function Experience() {
  return (
    <Section id="experience" index="04" label="Experience" title="Where I've been">
      <ol className="border-t border-rule">
        {experience.map((item) => (
          <li
            key={`${item.role}-${item.org}`}
            className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-rule py-6 sm:grid-cols-[6.5rem_1fr]"
          >
            <span className="label tabular-nums pt-1">{item.period}</span>
            <div>
              <p className="text-[16px] leading-[1.4] font-medium text-ink">
                {item.role}
              </p>
              <p className="text-[15px] leading-[1.5] text-ink-3">{item.org}</p>
              <p className="mt-2 max-w-[46ch] text-pretty text-[15px] leading-[1.6] text-ink-2">
                {item.note}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
