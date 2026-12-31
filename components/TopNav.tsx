"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

interface NavItem {
  href: string;
  label: string;
  bgClass: string;
  matchPrefix?: string[];
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "PROFILE",
    bgClass: "bg-[#4A90E2] text-white",
  },
  {
    href: "/projects",
    label: "PROJECTS",
    bgClass: "bg-[#F8E71C] text-[#101010]",
    matchPrefix: ["/projects", "/work"],
  },
  {
    href: "/lab",
    label: "LAB",
    bgClass: "bg-[#50E3C2] text-[#101010]",
  },
  {
    href: "/journey",
    label: "JOURNEY",
    bgClass: "bg-[#FF79C6] text-[#101010]",
  },
  {
    href: "/contact",
    label: "CONTACT",
    bgClass: "bg-[#FFFBE4] text-[#101010]",
  },
];

export default function TopNav() {
  const pathname = usePathname();
  const { theme, toggleTheme, openBossModal, sfx } = useTheme();

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    const prefixes = item.matchPrefix ?? [item.href];
    return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  };

  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-3.5 sm:px-6">
      <div className="nb-card flex flex-col gap-3 px-3 py-3 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left / Center Comic Navigation Buttons */}
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => sfx("nav")}
                aria-current={active ? "page" : undefined}
                className={`nb-btn px-3 py-2 text-[11px] leading-none sm:px-3.5 sm:py-2.5 sm:text-xs ${item.bgClass} ${
                  active ? "ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]" : ""
                }`}
              >
                {active && (
                  <img
                    src="/assets/pixel-pop/sprite-star.png"
                    width={14}
                    height={14}
                    alt=""
                    aria-hidden="true"
                    className="pixelated h-3.5 w-3.5 shrink-0"
                  />
                )}
                <span>{item.label}</span>
                {active && (
                  <img
                    src="/assets/pixel-pop/sprite-star.png"
                    width={14}
                    height={14}
                    alt=""
                    aria-hidden="true"
                    className="pixelated h-3.5 w-3.5 shrink-0"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle + DON'T CLICK ME Easter Egg */}
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light paper theme"
                : "Switch to comic dark theme"
            }
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            className="nb-btn h-10 w-10 shrink-0 bg-[var(--paper)] text-[var(--ink)]"
          >
            <PixelIcon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>

          <button
            type="button"
            onClick={openBossModal}
            className="nb-btn h-10 shrink-0 bg-[#FF554D] px-3.5 text-[11px] leading-none text-white sm:text-xs"
          >
            <img
              src="/assets/pixel-pop/sprite-skull.png"
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="pixelated h-4 w-4 shrink-0"
            />
            <span>DON&apos;T CLICK ME</span>
          </button>
        </div>
      </div>
    </header>
  );
}
