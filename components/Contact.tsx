const contactLinks = [
  {
    label: "Email",
    value: "yazidata6@gmail.com",
    href: "mailto:yazidata6@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "from-cyan-500 to-blue-500",
    borderColor: "border-cyan-500/20 hover:border-cyan-500/50",
    textColor: "text-cyan-400",
  },
  {
    label: "Phone",
    value: "+62-856-4166-7713",
    href: "tel:+6285641667713",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    color: "from-green-500 to-teal-500",
    borderColor: "border-green-500/20 hover:border-green-500/50",
    textColor: "text-green-400",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yazid-ata",
    href: "https://linkedin.com/in/yazid-ata",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-500",
    borderColor: "border-blue-500/20 hover:border-blue-500/50",
    textColor: "text-blue-400",
  },
  {
    label: "GitHub",
    value: "github.com/foxsys1",
    href: "https://github.com/foxsys1",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: "from-slate-500 to-slate-400",
    borderColor: "border-white/10 hover:border-white/30",
    textColor: "text-slate-300",
  },
  {
    label: "Location",
    value: "Yogyakarta, Indonesia",
    href: "https://maps.google.com/?q=Yogyakarta,Indonesia",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "from-rose-500 to-pink-500",
    borderColor: "border-rose-500/20 hover:border-rose-500/50",
    textColor: "text-rose-400",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contact Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-400 max-w-xl mx-auto">
            I&apos;m currently open for freelance projects, internship opportunities, and
            collaborative work. Feel free to reach out through any of the channels below!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact cards */}
          <div className="space-y-4">
            {contactLinks.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`flex items-center gap-4 glass rounded-xl p-5 border ${contact.borderColor} transition-all duration-200 hover:-translate-x-1 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.color} p-0.5 flex-shrink-0`}
                >
                  <div className="w-full h-full rounded-[10px] bg-[#0a0a0f] flex items-center justify-center">
                    <span className={contact.textColor}>{contact.icon}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">{contact.label}</p>
                  <p className={`font-medium ${contact.textColor} group-hover:underline`}>
                    {contact.value}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-slate-600 ml-auto group-hover:text-slate-400 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>

          {/* CTA Card */}
          <div className="glass rounded-2xl p-8 border border-cyan-500/10">
            <div className="text-4xl mb-4">👋</div>
            <h3 className="text-white text-2xl font-bold mb-3">Let&apos;s Work Together</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Whether you need a high-quality frontend built from the ground up, a
              security-conscious codebase review, or a passionate developer to join your
              team — I&apos;m here for it. Let&apos;s build something great together.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:yazidata6@gmail.com"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold hover:from-cyan-400 hover:to-indigo-400 transition-all duration-200 shadow-lg shadow-cyan-500/25"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Send me an email
              </a>
              <a
                href="https://linkedin.com/in/yazid-ata"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-all duration-200"
              >
                Connect on LinkedIn
              </a>
            </div>

            {/* Fun fact */}
            <div className="mt-6 p-4 rounded-xl bg-white/3 border border-white/5">
              <p className="text-slate-500 text-sm">
                💡 <span className="text-slate-400">Fun fact:</span> I believe in{" "}
                <span className="text-cyan-400">&ldquo;Security-by-Design&rdquo;</span> — writing
                secure code from the first line, not as an afterthought.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
