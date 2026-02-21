"use client";

import { useEffect, useState } from "react";

const roles = [
  "Frontend Developer",
  "Security Enthusiast",
  "Next.js Developer",
  "UI/UX Implementer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentRole.length) {
          setDisplayText(currentRole.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentRole.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden dot-pattern"
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left animate-fade-in-up">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Hi, I&apos;m{" "}
            <span className="gradient-text glow">
              Muhammad Arifudin
            </span>
            <br />
            <span className="text-white">Yazid Ata</span>
          </h1>

          {/* Typewriter */}
          <div className="flex items-center justify-center lg:justify-start gap-2 text-xl sm:text-2xl font-semibold text-slate-300 mb-6 h-9">
            <span className="text-cyan-400">&gt;</span>
            <span className="cursor-blink">{displayText}</span>
          </div>

          <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            IT Undergraduate at{" "}
            <span className="text-cyan-400 font-medium">Universitas Gadjah Mada</span>{" "}
            with a dual focus on Secure Front-End Development and Offensive Security.
            Building scalable web architectures while upholding{" "}
            <span className="text-indigo-400 font-medium">Security-by-Design</span>{" "}
            principles.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold hover:from-cyan-400 hover:to-indigo-400 transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-4">
            <a
              href="https://github.com/foxsys1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              foxsys1
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="https://linkedin.com/in/yazid-ata"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              yazid-ata
            </a>
          </div>
        </div>

        {/* Avatar / Code Block */}
        <div className="flex-shrink-0 w-full lg:w-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative mx-auto w-72 sm:w-80">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 blur-2xl" />

            {/* Code block card */}
            <div className="relative glass rounded-2xl p-6 font-mono text-sm leading-relaxed">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-slate-500 text-xs">yazid.ts</span>
              </div>
              <div className="space-y-1 text-xs sm:text-sm">
                <p><span className="text-indigo-400">const</span> <span className="text-cyan-400">developer</span> <span className="text-white">= &#123;</span></p>
                <p className="ml-4"><span className="text-green-400">name</span><span className="text-white">:</span> <span className="text-yellow-300">&quot;Yazid Ata&quot;</span><span className="text-white">,</span></p>
                <p className="ml-4"><span className="text-green-400">role</span><span className="text-white">:</span> <span className="text-yellow-300">&quot;Frontend Dev&quot;</span><span className="text-white">,</span></p>
                <p className="ml-4"><span className="text-green-400">focus</span><span className="text-white">: [</span></p>
                <p className="ml-8"><span className="text-yellow-300">&quot;Next.js&quot;</span><span className="text-white">,</span></p>
                <p className="ml-8"><span className="text-yellow-300">&quot;React&quot;</span><span className="text-white">,</span></p>
                <p className="ml-8"><span className="text-yellow-300">&quot;Security&quot;</span></p>
                <p className="ml-4"><span className="text-white">],</span></p>
                <p className="ml-4"><span className="text-green-400">status</span><span className="text-white">:</span> <span className="text-yellow-300">&quot;Available&quot;</span></p>
                <p><span className="text-white">&#125;</span></p>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-xl glass border border-cyan-500/20 text-cyan-400 text-xs font-medium shadow-lg">
              ⚡ Next.js 14
            </div>
            <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-xl glass border border-indigo-500/20 text-indigo-400 text-xs font-medium shadow-lg">
              🔒 Security
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs animate-bounce">
        <span>Scroll down</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
