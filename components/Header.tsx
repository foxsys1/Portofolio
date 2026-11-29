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
    <header className="relative z-40 w-full overflow-x-clip border-b border-[#191412]/16 bg-[#F6EFE4]">
      <div className="mx-auto flex h-[64px] w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Wordmark in Zodiak 700 */}
        <a
          href="#intro"
          className="font-display text-[22px] font-bold leading-none tracking-[-0.03em] text-[#191412] transition-colors duration-[420ms] hover:text-[#BD383F]"
        >
          yazid<span className="text-[#BD383F]">.</span>ata
        </a>

        {/* Primary editorial navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-[14px] font-medium leading-[1.2] text-[#3B322C] transition-colors duration-[420ms] hover:text-[#BD383F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Yogyakarta UTC+7 status indicator + mobile menu button */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em] text-[#2B5B51]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#2B5B51]"
            />
            <span className="hidden sm:inline">
              YOGYAKARTA {IDENTITY.timezone}
            </span>
            <span className="sm:hidden">{IDENTITY.timezone}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[#191412]/20 bg-[#FBF7F0] text-[#191412] transition-colors duration-[420ms] hover:border-[#BD383F] hover:text-[#BD383F] md:hidden"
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
            className="border-t border-[#191412]/16 bg-[#FBF7F0] md:hidden"
          >
            <div className="mx-auto flex w-full max-w-[1240px] flex-col px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#191412]/12 py-3.5 text-[15px] font-medium text-[#191412] transition-colors last:border-b-0 hover:text-[#BD383F]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#625850]">
                    {link.href}
                  </span>
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 pt-2 font-mono text-[11px] uppercase tracking-[0.11em] text-[#2B5B51]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#2B5B51]"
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
