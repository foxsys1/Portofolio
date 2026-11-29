"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/lib/data";
import Reveal from "@/components/Reveal";
import RegistrationMark from "@/components/svg/RegistrationMark";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleBackToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = IDENTITY.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#17140F] pb-12 pt-20 text-[#EDE6D8] sm:pb-14 sm:pt-28 lg:pt-32"
    >
      {/* Subtle SVG pattern dot backdrop (zero individual dot circles) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40 select-none"
      >
        <defs>
          <pattern
            id="contact-instrument-dots"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#EDE6D8" fillOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contact-instrument-dots)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Dark Contact Frame */}
        <Reveal>
          <div className="relative border border-[#EDE6D8]/16 bg-[#211D16] p-7 sm:p-10 lg:p-14">
            <RegistrationMark className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 text-[#EDE6D8]" />
            <RegistrationMark className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 text-[#EDE6D8]" />
            <RegistrationMark className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-[#EDE6D8]" />
            <RegistrationMark className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 text-[#EDE6D8]" />

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              {/* Left Pitch & CTAs */}
              <div className="lg:col-span-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl italic leading-none text-[#A85C33] sm:text-4xl">
                    05
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C08A2E]">
                    Contact · {IDENTITY.availability}
                  </p>
                </div>

                <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,58px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#EDE6D8]">
                  Need an AI workflow, ML study, or production web build?
                </h2>

                <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.62] text-[#A69D8E]">
                  Available for freelance AI and automation pipelines, Next.js
                  engineering, and paid software or ML internships. I respond
                  directly from Yogyakarta ({IDENTITY.timezone}).
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A85C33] px-6 py-3 text-[15px] font-medium text-[#FBF7F0] transition-colors duration-[420ms] hover:bg-[#8F4B26] sm:w-auto"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                    <span>Send Email</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-[#EDE6D8] bg-[#17140F] px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#EDE6D8] transition-colors duration-[420ms] hover:border-[#EDE6D8] hover:bg-[#EDE6D8] hover:text-[#191613] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#211D16] sm:w-auto"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#52B5AA] transition-colors duration-[420ms] group-hover:text-[#17625B]"
                          strokeWidth={2}
                        />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-4 w-4 text-current"
                          strokeWidth={1.75}
                        />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Verified Channels */}
              <div className="space-y-3 lg:col-span-5">
                <div className="border border-[#EDE6D8]/14 bg-[#17140F] p-4">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A69D8E]">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="mt-1.5 block break-all font-mono text-sm text-[#EDE6D8] transition-colors hover:text-[#C08A2E]"
                  >
                    {IDENTITY.email}
                  </a>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={IDENTITY.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#EDE6D8]/14 bg-[#17140F] p-4 transition-colors duration-[420ms] hover:border-[#A85C33]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A69D8E]">
                        GitHub
                      </span>
                      <span className="mt-1 block truncate font-mono text-xs text-[#EDE6D8] group-hover:text-[#C08A2E]">
                        foxsys1
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#A69D8E] transition-colors group-hover:text-[#A85C33]"
                      strokeWidth={1.75}
                    />
                  </a>

                  <a
                    href={IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#EDE6D8]/14 bg-[#17140F] p-4 transition-colors duration-[420ms] hover:border-[#A85C33]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A69D8E]">
                        LinkedIn
                      </span>
                      <span className="mt-1 block truncate font-mono text-xs text-[#EDE6D8] group-hover:text-[#C08A2E]">
                        yazid-ata
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#A69D8E] transition-colors group-hover:text-[#A85C33]"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>

                <div className="flex items-center gap-2 pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A69D8E]">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#C08A2E]"
                    strokeWidth={1.75}
                  />
                  <span>
                    {IDENTITY.affiliation} · {IDENTITY.location} (
                    {IDENTITY.timezone})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Integrated Colophon */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#EDE6D8]/14 pt-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          {/* Column 1: Identity block */}
          <div className="flex items-center gap-3.5">
            <Image
              src="/assets/emblem.svg"
              alt="Yazid Ata studio emblem"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 border border-[#EDE6D8]/20 object-cover"
            />
            <div className="flex flex-col font-mono text-[11px] uppercase leading-[1.45] tracking-[0.12em]">
              <span className="text-[#EDE6D8]">{IDENTITY.fullName}</span>
              <span className="text-[#A69D8E]">
                {IDENTITY.location} ({IDENTITY.timezone})
              </span>
            </div>
          </div>

          {/* Column 2: Centered Back to top control with thin dashed rule */}
          <div className="flex w-full items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px flex-1 border-t border-dashed border-[#EDE6D8]/28"
            />
            <a
              href="#intro"
              onClick={handleBackToTop}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 px-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#EDE6D8] transition-colors duration-[420ms] hover:text-[#C08A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17140F]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 shrink-0 text-[#C08A2E]"
                strokeWidth={1.75}
              />
            </a>
            <span
              aria-hidden="true"
              className="h-px flex-1 border-t border-dashed border-[#EDE6D8]/28"
            />
          </div>

          {/* Column 3: Footer nav links and social icons */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-0.5 gap-y-1 font-mono text-[12px] uppercase tracking-[0.12em] text-[#A69D8E] lg:justify-end"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center px-3 text-[12px] transition-colors duration-[420ms] hover:text-[#EDE6D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17140F]"
              >
                {link.label}
              </a>
            ))}

            <a
              href={IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-[12px] text-[#A69D8E] transition-colors duration-[420ms] hover:text-[#C08A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17140F]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            <a
              href={IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-3 text-[12px] text-[#A69D8E] transition-colors duration-[420ms] hover:text-[#C08A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17140F]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>

            <span className="inline-flex min-h-[44px] items-center px-2 text-[12px] text-[#A69D8E]">
              2026
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
