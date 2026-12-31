"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import { LanternMoteBadge } from "@/components/WanderingRpgCompanion";

interface NavItem {
  href: string;
  label: string;
  matchPrefix?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "PROFILE" },
  {
    href: "/projects",
    label: "PROJECTS",
    matchPrefix: ["/projects", "/work"],
  },
  { href: "/lab", label: "LAB" },
  { href: "/journey", label: "JOURNEY" },
  { href: "/contact", label: "CONTACT" },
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
      <div className="rw-panel-concrete flex flex-col gap-3 px-3 py-2.5 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Uniform Weathered Stone Navigation Tabs (Active = Ochre + Double-Ring) */}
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
                className={`rw-btn px-3 py-1.5 text-[13px] leading-none sm:px-3.5 sm:py-2 sm:text-[14px] ${
                  active ? "rw-btn-active" : "rw-btn-stone"
                }`}
              >
                {active && (
                  <img
                    src="/assets/rw-ui/karma-5.png"
                    width={14}
                    height={14}
                    alt=""
                    aria-hidden="true"
                    className="pixelated h-3.5 w-3.5 shrink-0"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Lantern-Mote Tracker + Theme Toggle + Hazard Trigger */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <LanternMoteBadge />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Sky Islands light theme"
                : "Switch to Shaded Concrete dark theme"
            }
            title={
              theme === "dark"
                ? "Cycle: Sky Islands (Light)"
                : "Cycle: Shaded Concrete (Dark)"
            }
            className="rw-btn rw-btn-stone h-10 w-10 shrink-0"
          >
            <PixelIcon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>

          <button
            type="button"
            onClick={openBossModal}
            className="rw-btn rw-btn-rust h-10 shrink-0 px-3.5 text-[13px] leading-none"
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
