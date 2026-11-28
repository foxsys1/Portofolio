"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "ML Lab", href: "#ml-lab" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#FAFAFA] transition-opacity hover:opacity-90"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/emblem.svg"
            alt="Yazid Ata emblem"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md border border-white/[0.1] object-cover transition-colors group-hover:border-[#F59E0B]/50"
          />
          <span className="font-mono text-sm font-medium tracking-tight text-[#FAFAFA]">
            yazid<span className="text-[#F59E0B]">.</span>ata
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-[#111115] px-3 py-1.5 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-[#A1A1AA]">
              Available
            </span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3.5 py-1.5 text-xs font-semibold text-[#09090B] transition-all hover:bg-[#fbbf24] active:scale-[0.98] sm:px-4 sm:text-sm"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111115] text-[#A1A1AA] transition-colors hover:border-[#F59E0B]/40 hover:text-[#FAFAFA] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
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
            transition={{ duration: 0.2, ease: "easeOut" }}
            aria-label="Mobile"
            className="overflow-hidden border-t border-white/[0.08] bg-[#09090B]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-[#16161C] hover:text-[#FAFAFA]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#71717A]">{link.href}</span>
                </a>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-white/[0.08] px-3 pt-3">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Available · Yogyakarta (UTC+7)
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
