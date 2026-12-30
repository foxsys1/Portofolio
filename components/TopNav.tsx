"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
];

export default function TopNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-kraft-matte-200 bg-papyrus-day/90 backdrop-blur-lg backdrop-filter">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Block */}
        <Link
          href="/"
          className="flex items-center gap-2 border-2 border-transparent rounded-kraft px-2 py-1 hover:border-terracotta-8 transition-colors"
        >
          <img
            src="/assets/brand-mark.svg"
            width={32}
            height={32}
            alt="Yazid Ata brand mark"
            className="h-8 w-8"
          />
          <div className="leading-none">
            <span className="font-zodiak block text-sm font-semibold text-ink-antique tracking-tight">
              YAZID.SYS
            </span>
            <span className="font-body-mono text-xs text-ink-muted uppercase tracking-wider">
              UGM · WIB
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center gap-1 px-3 py-1.5 font-satoshi text-sm font-medium transition-colors rounded-kraft-md border border-transparent px-3 py-1.5 ${
                  active
                    ? "bg-kraft-matte-100 text-ink-antique border-terracotta-8"
                    : "text-ink-muted hover:text-ink-antique hover:border-kraft-matte-400 hover:bg-kraft-matte-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Constant-Width Cluster */}
        <div className="flex items-center gap-1.5">
          <button type="button" aria-label="Toggle theme" className="w-9 h-9 rounded-kraft-md border border-kraft-matte-300 bg-papyrus-day text-ink-antique hover:bg-kraft-matte-50 hover:text-terracotta-8 transition-colors">
            <svg className="w-5 h-5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
