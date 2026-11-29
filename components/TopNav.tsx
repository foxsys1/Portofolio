"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const NAV_ITEMS = [
  { label: "Forge", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Lab", href: "/lab" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function TopNav() {
  const pathname = usePathname() || "/";
  const { theme, mounted, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const mobileOpen = openAtPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--border-bark)] bg-[var(--surface-canvas)]/92 backdrop-blur-md"
          : "border-b border-[var(--border-bark)]/60 bg-[var(--surface-canvas)]/82 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left Wordmark */}
        <Link
          href="/"
          className="group inline-flex min-w-0 items-center gap-2.5 rounded-[10px] py-1 pr-2 text-[var(--ink-primary)] transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-bark)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 10h14l-1.5 4h-11z" />
              <path d="M9 14v4m6-4v4" />
              <path d="M7 18h10" />
              <path d="M12 4v3m-3.5-1.5 1.5 1.5m5.5-1.5L14 7" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-[-0.02em]">
            Yazid Ata
          </span>
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-bark)] bg-[var(--surface-vellum)] p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[var(--on-laurel-soft)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls (Fixed right slot width across all routes) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to Sunlit Papyrus mode"
                : "Switch to Kiln Cedar Bark mode"
            }
            title={
              mounted && theme === "dark"
                ? "Sunlit Papyrus mode"
                : "Kiln Cedar Bark mode"
            }
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)] md:h-10 md:w-10"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          {pathname === "/contact" ? (
            <span className="hidden min-w-[104px] items-center justify-center rounded-[10px] border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--on-laurel-soft)] md:inline-flex">
              Open · UTC+7
            </span>
          ) : (
            <Link
              href="/contact"
              className="hidden min-w-[104px] items-center justify-center rounded-[10px] bg-[var(--accent-terracotta)] px-4 py-2 text-sm font-semibold text-[var(--on-terracotta)] transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Let&apos;s talk
            </Link>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setOpenAtPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-vellum)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-primary-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden border-b border-[var(--border-bark)] bg-[var(--surface-plaque)] shadow-lg md:hidden"
          >
            <div className="mx-auto flex max-w-[1120px] flex-col gap-1.5 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenAtPath(null)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[48px] items-center justify-between rounded-[12px] px-4 text-base font-semibold transition-colors ${
                      active
                        ? "border border-[var(--border-bark)] bg-[var(--accent-laurel-soft)] text-[var(--on-laurel-soft)]"
                        : "text-[var(--ink-primary)] hover:bg-[var(--surface-vellum)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-xs font-medium text-[var(--accent-laurel)]">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
