"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import { LanternMoteBadge } from "@/components/WanderingRpgCompanion";

interface NavItem {
  href: string;
  label: string;
  btnClass: string;
  matchPrefix?: string[];
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "PROFILE",
    btnClass: "rpg-btn-cyan",
  },
  {
    href: "/projects",
    label: "PROJECTS",
    btnClass: "rpg-btn-gold",
    matchPrefix: ["/projects", "/work"],
  },
  {
    href: "/lab",
    label: "LAB",
    btnClass: "rpg-btn-emerald",
  },
  {
    href: "/journey",
    label: "JOURNEY",
    btnClass: "rpg-btn-violet",
  },
  {
    href: "/contact",
    label: "CONTACT",
    btnClass: "rpg-btn-surface",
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
      <div className="rpg-frame-shelter flex flex-col gap-3 px-3 py-2.5 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left / Center Beveled RPG Navigation Tabs */}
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
                className={`rpg-btn ${item.btnClass} px-3 py-2 text-[11px] leading-none sm:px-3.5 sm:py-2.5 sm:text-xs ${
                  active
                    ? "ring-2 ring-[var(--accent-gold)] ring-offset-2 ring-offset-[var(--surface-sheet)]"
                    : ""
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

        {/* Right Controls: Lantern-Mote Shelter Tracker + Rain Cycle Toggle + Boss Alert */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <LanternMoteBadge />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Sky Islands light theme"
                : "Switch to Shaded Industrial dark theme"
            }
            title={
              theme === "dark"
                ? "Cycle: Sky Islands (Light)"
                : "Cycle: Rain Cycle (Dark)"
            }
            className="rpg-btn rpg-btn-surface h-10 w-10 shrink-0"
          >
            <PixelIcon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>

          <button
            type="button"
            onClick={openBossModal}
            className="rpg-btn rpg-btn-crimson h-10 shrink-0 px-3.5 text-[11px] leading-none sm:text-xs"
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
