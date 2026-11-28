"use client";

import { useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="label text-ink transition-colors duration-150 hover:text-accent"
        >
          Yazid Ata
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-7 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="label transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:yazidata6@gmail.com"
            className="label text-accent transition-colors duration-150 hover:text-ink"
          >
            Email ↗
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label text-ink sm:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="border-t border-rule px-5 pb-4 sm:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="label block py-3 text-ink-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:yazidata6@gmail.com"
            className="label block py-3 text-accent"
          >
            Email ↗
          </a>
        </nav>
      ) : null}
    </header>
  );
}
