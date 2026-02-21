export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            Who I Am
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-5">
            <p className="text-slate-300 text-lg leading-relaxed">
              I&apos;m{" "}
              <span className="text-white font-semibold">Muhammad Arifudin Yazid Ata</span>,
              an IT Undergraduate student at{" "}
              <span className="text-cyan-400 font-semibold">Universitas Gadjah Mada</span>{" "}
              (Information Engineering), actively pursuing a dual specialization in{" "}
              <span className="text-indigo-400 font-semibold">Secure Front-End Development</span>{" "}
              and{" "}
              <span className="text-indigo-400 font-semibold">Offensive Security</span>.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I build scalable, design-first web applications using{" "}
              <span className="text-cyan-400">Next.js</span>,{" "}
              <span className="text-cyan-400">React</span>, and{" "}
              <span className="text-cyan-400">TypeScript</span>, with workflows centered
              around Figma and Tailwind CSS. I also conduct network reconnaissance and
              security auditing with Kali Linux, Nmap, and Wireshark.
            </p>
            <p className="text-slate-400 leading-relaxed">
              A proactive communicator and public speaker, I thrive in team-led projects
              and champion{" "}
              <span className="text-white font-medium">&ldquo;Security-by-Design&rdquo;</span>{" "}
              principles in everything I build.
            </p>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: "Location", value: "Yogyakarta, Indonesia", icon: "📍" },
                { label: "Email", value: "yazidata6@gmail.com", icon: "✉️" },
                { label: "Phone", value: "+62-856-4166-7713", icon: "📱" },
                { label: "Availability", value: "Open to work", icon: "✅" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-4">
                  <p className="text-xs text-slate-500 mb-1">{item.icon} {item.label}</p>
                  <p className="text-sm text-white font-medium truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-base">🎓</span>
              Education
            </h3>

            <div className="relative pl-6 border-l border-white/10">
              <div className="absolute -left-2 top-2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 shadow-lg shadow-cyan-500/30" />

              <div className="glass rounded-xl p-6 ml-4">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h4 className="text-white font-semibold text-lg">Universitas Gadjah Mada</h4>
                    <p className="text-cyan-400 text-sm font-medium">Bachelor of Information Engineering</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium whitespace-nowrap">
                    Aug 2025 – Present
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Studying at the Department of Electrical and Information Engineering (DTETI),
                  one of Indonesia&apos;s top engineering universities. Focused on software engineering,
                  web development, and cybersecurity.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Information Engineering", "Web Development", "Cybersecurity", "Data Science"].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* High School */}
            <div className="relative pl-6 border-l border-white/10 mt-6">
              <div className="absolute -left-2 top-2 w-4 h-4 rounded-full bg-white/10 border-2 border-white/20" />

              <div className="glass rounded-xl p-6 ml-4 opacity-80">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-white font-medium">SMA Negeri 2 Yogyakarta</h4>
                    <p className="text-slate-400 text-sm">High School Diploma</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-500 text-xs whitespace-nowrap">
                    Graduated 2025
                  </span>
                </div>
                <p className="text-slate-500 text-sm">
                  Natural Sciences track. Led major events as Event Organizer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
