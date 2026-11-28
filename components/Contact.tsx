"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";

const EMAIL = "simonandreas769@gmail.com";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback via temporary input if clipboard API is restricted
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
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
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] p-6 sm:p-10 lg:p-12"
        >
          {/* Subtle top amber accent hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/60 to-transparent"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span className="font-mono text-[11px] font-medium text-[#10B981]">
                  Open for Immediate Projects &amp; Internships
                </span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl lg:text-[2.65rem]">
                Need an AI workflow or production Next.js build?
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                Available for freelance AI/automation bots, Next.js web builds,
                and paid engineering internships. I reply directly in Yogyakarta
                time—usually the same day.
              </p>

              {/* Direct Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-all hover:bg-[#fbbf24] active:scale-[0.98]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#16161C] px-4 py-2.5 font-mono text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#F59E0B]/50 sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#10B981]" />
                      <span className="text-[#10B981]">Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#F59E0B]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Channels Panel */}
            <div className="space-y-2.5 lg:col-span-5">
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-4">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Direct Email
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-1 block break-all font-mono text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#F59E0B]"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="https://github.com/foxsys1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3.5 transition-colors hover:border-[#F59E0B]/40"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-[#A1A1AA] transition-colors group-hover:text-[#F59E0B]" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[#FAFAFA]">
                        GitHub
                      </span>
                      <span className="block truncate font-mono text-[11px] text-[#71717A]">
                        foxsys1
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] transition-colors group-hover:text-[#F59E0B]" />
                </a>

                <a
                  href="https://linkedin.com/in/yazid-ata"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3.5 transition-colors hover:border-[#F59E0B]/40"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="h-4 w-4 text-[#A1A1AA] transition-colors group-hover:text-[#F59E0B]" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[#FAFAFA]">
                        LinkedIn
                      </span>
                      <span className="block truncate font-mono text-[11px] text-[#71717A]">
                        yazid-ata
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A] transition-colors group-hover:text-[#F59E0B]" />
                </a>
              </div>

              <div className="flex items-center gap-2 px-1 pt-1 font-mono text-[11px] text-[#71717A]">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>Information Engineering @ UGM · Yogyakarta (UTC+7)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
