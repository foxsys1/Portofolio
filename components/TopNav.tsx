"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { IDENTITY } from "@/lib/data";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/journey", label: "Background" },
  { href: "/contact", label: "Contact" },
];

export default function TopNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="/pixel/yazid-avatar.gif"
            alt="Yazid Ata pixel avatar"
            width={34}
            height={34}
            className="pixelated h-9 w-9 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]"
          />
          <div className="leading-tight">
            <span className="block font-display text-[15px] font-bold tracking-tight text-[var(--ink)]">
              {IDENTITY.shortName}
            </span>
            <span className="block font-mono text-[11px] text-[var(--ink-subtle)]">
              foxsys1 · UGM
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--surface-2)] text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <nav
        aria-label="Mobile"
        className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] px-4 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--surface-2)] text-[var(--ink)]"
                  : "text-[var(--ink-muted)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
