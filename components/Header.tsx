"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/lib/data";
import { MOTION_DURATION, MOTION_EASE } from "@/components/Reveal";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="relative z-40 w-full bg-[#F4EFE6]">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <a
          href="#intro"
          className="font-display text-xl font-bold tracking-[-0.03em] text-[#191613] transition-colors hover:text-[#A85C33]"
        >
          yazid<span className="text-[#A85C33]">.</span>ata
        </a>

        {/* Plain editorial navigation links (zero pill buttons) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[15px] font-medium text-[#433C34] transition-colors hover:text-[#A85C33]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right location status + mobile menu toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#433C34]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#17625B]"
            />
            <span className="hidden sm:inline">
              YOGYAKARTA {IDENTITY.timezone}
            </span>
            <span className="sm:hidden">{IDENTITY.timezone}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#191613]/18 bg-[#FBF7F0] text-[#191613] transition-colors hover:border-[#A85C33] hover:text-[#A85C33] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : MOTION_DURATION,
              ease: MOTION_EASE,
            }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-y border-[#191613]/16 bg-[#FBF7F0] md:hidden"
          >
            <div className="mx-auto flex max-w-[1280px] flex-col px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#191613]/10 py-3.5 text-base font-medium text-[#191613] transition-colors last:border-b-0 hover:text-[#A85C33]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6257]">
                    {link.href}
                  </span>
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#17625B]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#17625B]"
                />
                <span>{IDENTITY.availability}</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
