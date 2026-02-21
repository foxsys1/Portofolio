const projects = [
  {
    title: "E-Commerce Web App",
    subtitle: "GDGOC Frontend Study Case",
    description:
      "A full-featured e-commerce frontend built as a study case for the Google Developer Groups on Campus (GDGOC) UGM Hacker Frontend Team. Includes product listing, shopping cart, wishlist, blog section, and responsive navigation — all built with Next.js 14 App Router, React, and TypeScript.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Context API"],
    github: "https://github.com/foxsys1/study-case-gdgoc",
    color: "from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-500/20 hover:border-cyan-500/50",
    badgeColor: "bg-cyan-500/10 text-cyan-400",
    features: ["Shopping Cart", "Wishlist", "Blog", "Responsive"],
    icon: "🛒",
  },
  {
    title: "KPU KMTETI Website",
    subtitle: "Head of Frontend Division – UGM",
    description:
      "Designed and developed the header and landing UI for the official KPU (Komisi Pemilihan Umum) website of KMTETI – the student association at DTETI UGM. Led the frontend team, implemented the layout with clean HTML/CSS, and integrated a custom abstract gradient visual identity.",
    tech: ["HTML", "CSS", "UI Design", "Team Lead"],
    github: "https://github.com/foxsys1/mockup-website",
    color: "from-indigo-500/20 to-purple-500/20",
    borderColor: "border-indigo-500/20 hover:border-indigo-500/50",
    badgeColor: "bg-indigo-500/10 text-indigo-400",
    features: ["Custom Design", "Responsive Layout", "Team Project"],
    icon: "🗳️",
  },
  {
    title: "Catatan Belanja",
    subtitle: "Next.js Shopping Notes App",
    description:
      "A lightweight shopping notes (grocery list) application built to explore and experiment with Next.js features. Demonstrates state management, component architecture, and CRUD-style interactions within a Next.js app. A hands-on learning project for mastering the framework.",
    tech: ["Next.js", "React", "JavaScript"],
    github: "https://github.com/foxsys1/catatan-belanja",
    color: "from-green-500/20 to-teal-500/20",
    borderColor: "border-green-500/20 hover:border-green-500/50",
    badgeColor: "bg-green-500/10 text-green-400",
    features: ["CRUD", "State Management", "Next.js App Router"],
    icon: "📝",
  },
  {
    title: "Web Development Training",
    subtitle: "DTETI UGM – Pelatihan Ganjil",
    description:
      "Project developed during the official Web Development & Data Science training program organized by DTETI UGM. Applied concepts from the curriculum including React components, routing, and styling with Tailwind CSS, building a structured multi-page Next.js application.",
    tech: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/foxsys1/pelatihan1-ganjil",
    color: "from-yellow-500/20 to-orange-500/20",
    borderColor: "border-yellow-500/20 hover:border-yellow-500/50",
    badgeColor: "bg-yellow-500/10 text-yellow-400",
    features: ["Training Project", "Multi-page", "DTETI UGM"],
    icon: "🎓",
  },
  {
    title: "C++ Distance Calculator",
    subtitle: "Object-Oriented C++ Program",
    description:
      "A C++ program that calculates the Euclidean distance between two points in 2D space. Demonstrates solid understanding of object-oriented programming, mathematical functions, and clean C++ syntax. Part of a series of programming assignments focused on C++ proficiency.",
    tech: ["C++", "OOP", "Mathematics"],
    github: "https://github.com/foxsys1/SOURCE_CODE_CPP",
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/20 hover:border-purple-500/50",
    badgeColor: "bg-purple-500/10 text-purple-400",
    features: ["C++", "OOP", "Algorithms"],
    icon: "📐",
  },
  {
    title: "C++ Programming Assignments",
    subtitle: "Tarvos TLS25 – DTETI UGM",
    description:
      "A collection of C++ programming assignments and exercises completed as part of the TLS (Tarvos Learning Series) 25 curriculum at DTETI UGM. Covers fundamental programming concepts, algorithms, and data structures implemented in modern C++.",
    tech: ["C++", "Algorithms", "Data Structures"],
    github: "https://github.com/foxsys1/Program-CPP-Muhammad-Arifudin-Yazid-Ata_Tarvos_TLS25",
    color: "from-rose-500/20 to-red-500/20",
    borderColor: "border-rose-500/20 hover:border-rose-500/50",
    badgeColor: "bg-rose-500/10 text-rose-400",
    features: ["Algorithms", "TLS25", "DTETI UGM"],
    icon: "⚙️",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/3 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            My Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-400 max-w-xl mx-auto">
            A collection of real projects from my GitHub repositories, ranging from
            full-stack web apps to security tools and algorithmic programs.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`glass rounded-2xl p-6 border ${project.borderColor} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl group flex flex-col`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className={`inline-block text-2xl mb-2`}>{project.icon}</div>
                  <h3 className="text-white font-semibold text-lg leading-snug group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm mt-0.5">{project.subtitle}</p>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 flex-shrink-0"
                  aria-label="View on GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {/* Feature badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.features.map((feature) => (
                  <span
                    key={feature}
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${project.badgeColor}`}
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/foxsys1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 hover:border-white/20 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View all repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
