"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SHELTER_ROUTES } from "@/lib/data";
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
  const { theme, toggleTheme, openBossModal, visitedShelters, sfx } = useTheme();
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null);
  const menuOpen = openedOnPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedOnPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    const prefixes = item.matchPrefix ?? [item.href];
    return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  };

  const activeLabel = NAV_ITEMS.find((item) => isActive(item))?.label ?? "PROFILE";

  return (
    <header className="relative z-40 mx-auto w-full max-w-6xl px-4 pt-3.5 sm:px-6">
      {/* Desktop Single-Row Bar */}
      <div className="rw-panel-concrete hidden items-center justify-between gap-3 px-4 py-2.5 lg:flex">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => sfx("nav")}
                aria-current={active ? "page" : undefined}
                className={`rw-btn h-10 px-3.5 text-[13px] leading-none whitespace-nowrap ${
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

        <div className="flex shrink-0 items-center gap-2">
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
            className="rw-btn rw-btn-rust h-10 shrink-0 px-3.5 text-[13px] leading-none whitespace-nowrap"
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

      {/* Mobile / Tablet Compact Header */}
      <div className="rw-panel-concrete relative z-50 flex items-center justify-between gap-2 px-3 py-2 lg:hidden">
        <Link
          href="/"
          onClick={() => {
            sfx("nav");
            setOpenedOnPath(null);
          }}
          className="flex min-w-0 items-center gap-2"
        >
          <img
            src="/assets/rw-ui/karma-5.png"
            width={20}
            height={20}
            alt=""
            aria-hidden="true"
            className="pixelated h-5 w-5 shrink-0"
          />
          <span className="truncate font-rpg text-sm font-bold tracking-wider text-[var(--text-primary)] uppercase">
            YAZID ATA
          </span>
          <span className="rw-slot shrink-0 px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
            {activeLabel}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to Sky Islands light theme"
                : "Switch to Shaded Concrete dark theme"
            }
            className="rw-btn rw-btn-stone h-10 w-10 shrink-0"
          >
            <PixelIcon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>

          <button
            type="button"
            onClick={() => {
              sfx("toggle");
              setOpenedOnPath((prev) => (prev === pathname ? null : pathname));
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`rw-btn h-10 w-10 shrink-0 ${
              menuOpen ? "rw-btn-active" : "rw-btn-stone"
            }`}
          >
            <PixelIcon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Backdrop & Slide-Down Drawer */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenedOnPath(null)}
            className="fixed inset-0 z-40 bg-[#050608]/60 lg:hidden"
          />
          <div
            id="mobile-nav-drawer"
            className="rw-panel-concrete relative z-50 mt-2 space-y-3 p-3 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="grid grid-cols-1 gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      sfx("nav");
                      setOpenedOnPath(null);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`rw-btn h-11 w-full justify-start px-3.5 text-sm ${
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

            <hr className="rw-divider-pipe" />

            <div className="rw-panel-recessed flex items-center justify-between px-3 py-2 text-xs font-bold">
              <span className="font-rpg text-[var(--text-secondary)] uppercase">
                SHELTERS VISITED
              </span>
              <span className="text-[var(--accent-ochre)] tabular-nums">
                {visitedShelters.length}/{SHELTER_ROUTES.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpenedOnPath(null);
                openBossModal();
              }}
              className="rw-btn rw-btn-rust h-11 w-full text-xs"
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
        </>
      )}
    </header>
  );
}
