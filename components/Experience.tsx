const experience = [
  {
    when: "2025 to now",
    role: "Member, Frontend Division",
    org: "FindIT! UGM",
    note: "Competition and participant-facing web for UGM's largest student IT event, built against a shared design system.",
  },
  {
    when: "2025 to now",
    role: "Hacker Frontend Team",
    org: "Google Developer Groups on Campus UGM",
    note: "Built KosCheck, a rental-fraud risk tool, at the chapter hackathon, plus an e-commerce study case in Next.js.",
  },
  {
    when: "2025",
    role: "Head of Frontend Division",
    org: "KPU KMTETI, UGM",
    note: "Led the frontend team for the student association election site, from design through deployment and review.",
  },
  {
    when: "2025",
    role: "Web Development and Data Science Training",
    org: "DTETI UGM, Pelatihan Ganjil",
    note: "Departmental intensive covering modern JavaScript frameworks, data processing and full-stack fundamentals.",
  },
  {
    when: "2022 to 2023",
    role: "Event Organizer",
    org: "Pentas Tunggal, SMA Negeri 2 Yogyakarta",
    note: "Planning and cross-team coordination for a school-wide arts event with several hundred attendees.",
  },
];

const education = [
  {
    when: "2025 to now",
    role: "Universitas Gadjah Mada",
    org: "Information Engineering, DTETI",
    note: "Coursework in software engineering, computer networks and data.",
  },
  {
    when: "2022 to 2025",
    role: "SMA Negeri 2 Yogyakarta",
    org: "Natural Sciences",
    note: "Event organizer for Pentas Tunggal, the school's arts showcase.",
  },
];

export default function Experience() {
  return (
    <>
      <h2 className="head" id="experience">
        Experience <span className="count">2022 to now</span>
      </h2>
      <div className="rows">
        {experience.map((item) => (
          <div className="row" key={`${item.role}-${item.org}`}>
            <div className="when">{item.when}</div>
            <div className="what">
              <b>{item.role}</b>
              <span className="org"> · {item.org}</span>
              <span className="note-line">{item.note}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="head" id="education">
        Education
      </h2>
      <div className="rows">
        {education.map((item) => (
          <div className="row" key={item.role}>
            <div className="when">{item.when}</div>
            <div className="what">
              <b>{item.role}</b>
              <span className="org"> · {item.org}</span>
              <span className="note-line">{item.note}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
