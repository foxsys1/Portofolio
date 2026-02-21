const skills = {
  "Programming Languages": [
    { name: "TypeScript", level: 85, color: "from-blue-500 to-blue-400" },
    { name: "JavaScript", level: 88, color: "from-yellow-500 to-yellow-400" },
    { name: "Python", level: 78, color: "from-green-500 to-green-400" },
    { name: "HTML / CSS", level: 92, color: "from-orange-500 to-orange-400" },
    { name: "C++", level: 70, color: "from-purple-500 to-purple-400" },
  ],
  "Frameworks & Libraries": [
    { name: "Next.js", level: 85, color: "from-white/60 to-slate-300" },
    { name: "React.js", level: 87, color: "from-cyan-400 to-cyan-300" },
    { name: "Tailwind CSS", level: 90, color: "from-teal-500 to-teal-400" },
  ],
  "Tools & Platforms": [
    { name: "Git & GitHub", level: 85, color: "from-orange-500 to-red-400" },
    { name: "Figma", level: 80, color: "from-pink-500 to-purple-500" },
    { name: "Kali Linux", level: 72, color: "from-blue-600 to-indigo-500" },
    { name: "Wireshark", level: 68, color: "from-cyan-600 to-blue-500" },
  ],
};

const techBadges = [
  { name: "Next.js", icon: "▲", color: "text-white" },
  { name: "React", icon: "⚛️", color: "text-cyan-400" },
  { name: "TypeScript", icon: "TS", color: "text-blue-400" },
  { name: "Tailwind", icon: "🎨", color: "text-teal-400" },
  { name: "Python", icon: "🐍", color: "text-green-400" },
  { name: "C++", icon: "⚙️", color: "text-purple-400" },
  { name: "Git", icon: "🔀", color: "text-orange-400" },
  { name: "Figma", icon: "✏️", color: "text-pink-400" },
  { name: "Kali Linux", icon: "🐉", color: "text-blue-400" },
  { name: "Wireshark", icon: "🦈", color: "text-cyan-400" },
  { name: "Nmap", icon: "🔍", color: "text-yellow-400" },
  { name: "HTML/CSS", icon: "🌐", color: "text-orange-400" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            What I Know
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto" />
        </div>

        {/* Tech badge cloud */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {techBadges.map((badge) => (
            <div
              key={badge.name}
              className="glass px-4 py-2.5 rounded-xl flex items-center gap-2 hover:border-cyan-500/30 hover:bg-white/5 transition-all duration-200 group cursor-default"
            >
              <span className={`text-base ${badge.color} group-hover:scale-110 transition-transform inline-block`}>
                {badge.icon}
              </span>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                {badge.name}
              </span>
            </div>
          ))}
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-cyan-500 to-indigo-500 inline-block" />
                {category}
              </h3>
              <div className="space-y-4">
                {items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
