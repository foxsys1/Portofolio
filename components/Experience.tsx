const experiences = [
  {
    title: "Head of Frontend Division",
    org: "KPU KMTETI – Universitas Gadjah Mada",
    period: "Oct 2025 – Dec 2025",
    type: "Leadership",
    color: "from-cyan-500 to-blue-500",
    borderColor: "border-cyan-500/30",
    badgeColor: "bg-cyan-500/10 text-cyan-400",
    description:
      "Led the Frontend Division for KPU (Komisi Pemilihan Umum) of KMTETI, the student association at DTETI UGM. Directed the design and development of the official election website using modern web technologies. Coordinated a team of frontend developers and ensured high-quality, accessible UI delivery within deadlines.",
    tags: ["Leadership", "Next.js", "HTML/CSS", "Team Management"],
  },
  {
    title: "Member – Frontend Division",
    org: "FindIT! UGM – Web Development Team",
    period: "Nov 2025 – Present",
    type: "Active",
    color: "from-indigo-500 to-purple-500",
    borderColor: "border-indigo-500/30",
    badgeColor: "bg-indigo-500/10 text-indigo-400",
    description:
      "Active member of FindIT! – UGM's premier IT competition and event organizer. Contributing to the frontend development team building the official competition website and participant portals. Working with React and Next.js in a collaborative agile environment.",
    tags: ["React", "Next.js", "TypeScript", "Collaboration"],
  },
  {
    title: "Member – Hacker Frontend Team",
    org: "Google Developer Groups on Campus (GDGOC) UGM",
    period: "Dec 2025 – Present",
    type: "Active",
    color: "from-green-500 to-teal-500",
    borderColor: "border-green-500/30",
    badgeColor: "bg-green-500/10 text-green-400",
    description:
      "Part of the GDGOC Hacker Frontend Team at UGM campus chapter. Participating in hackathons, workshops, and collaborative frontend projects. Built a complete e-commerce frontend study case as part of the program, demonstrating proficiency in Next.js, React, and TypeScript.",
    tags: ["Next.js", "React", "Hackathon", "Google Developer"],
  },
  {
    title: "Web Development & Data Science Training",
    org: "DTETI UGM – Pelatihan Ganjil",
    period: "2025",
    type: "Training",
    color: "from-yellow-500 to-orange-500",
    borderColor: "border-yellow-500/30",
    badgeColor: "bg-yellow-500/10 text-yellow-400",
    description:
      "Completed intensive training in Web Development and Data Science organized by the Department of Electrical and Information Engineering (DTETI), Universitas Gadjah Mada. Covered modern JavaScript frameworks, data processing, and full-stack web development concepts.",
    tags: ["Web Development", "Data Science", "JavaScript", "UGM"],
  },
  {
    title: "Lead Event Organizer",
    org: "SMA Negeri 2 Yogyakarta – Pentas Tunggal",
    period: "2022 – 2023",
    type: "Leadership",
    color: "from-pink-500 to-rose-500",
    borderColor: "border-pink-500/30",
    badgeColor: "bg-pink-500/10 text-pink-400",
    description:
      "Led as Event Organizer 2 for \"Pentas Tunggal\" – a major school cultural and arts performance event. Managed event planning, cross-team coordination, and execution for hundreds of attendees. Developed strong communication, leadership, and public speaking skills.",
    tags: ["Leadership", "Event Management", "Public Speaking", "Team Coordination"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            My Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-indigo-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className={`relative flex gap-8 ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 mt-6 -translate-x-1.5">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} shadow-lg`} />
                  <div className={`absolute inset-0 w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} opacity-30 scale-150`} />
                </div>

                {/* Spacer for desktop alternate layout */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <div className="flex-1 ml-12 md:ml-0 md:max-w-lg">
                  <div className={`glass rounded-2xl p-6 border ${exp.borderColor} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium mb-2 ${exp.badgeColor} border border-current/20`}>
                          {exp.type}
                        </span>
                        <h3 className="text-white font-semibold text-lg leading-snug">{exp.title}</h3>
                        <p className="text-slate-400 text-sm mt-0.5">{exp.org}</p>
                      </div>
                      <span className="text-xs text-slate-500 whitespace-nowrap mt-1">
                        📅 {exp.period}
                      </span>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs hover:text-slate-200 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
