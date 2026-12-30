"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

const NAV_LINKS = [
  { href: "/", label: "OVERVIEW" },
  { href: "/work", label: "WORK" },
  { href: "/lab", label: "LAB" },
  { href: "/journey", label: "JOURNEY" },
  { href: "/contact", label: "CONTACT" },
];

export default function TopNav() {
  const pathname = usePathname();
  const {
    crtTheme,
    toggleCrtTheme,
    scanlines,
    toggleScanlines,
    soundEnabled,
    toggleSound,
    setPaletteOpen,
    triggerSfx,
  } = useCrt();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[var(--border-strong)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand Block */}
        <Link
          href="/"
          onClick={() => triggerSfx("select")}
          className="flex items-center gap-2.5 border-2 border-transparent py-1 pr-2 hover:border-[var(--accent)]"
        >
          <img
            src="/pixel/yazid-avatar.gif"
            width={36}
            height={36}
            alt="Yazid Ata pixel avatar"
            className="pixelated h-9 w-9 border-2 border-[var(--accent)] bg-[var(--surface-2)]"
          />
          <div className="leading-none">
            <span className="font-pixel-display block text-[11px] text-[var(--accent)] sm:text-xs">
              YAZID.SYS
            </span>
            <span className="font-pixel-ui mt-1 block text-[12px] text-[var(--ink-muted)]">
              UGM // WIB
            </span>
          </div>
        </Link>

        {/* Desktop RPG Menu */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => triggerSfx("select")}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center gap-1.5 border-2 px-3 py-1.5 font-pixel-ui text-xs transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)]"
                    : "border-transparent text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--gold-bright)]"
                }`}
              >
                <span aria-hidden="true" className={active ? "text-[var(--gold-bright)]" : "opacity-0"}>
                  ▶
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Constant-Width HUD Cluster */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="pixel-btn !min-h-[40px] !px-2.5 text-xs"
            aria-label="Open CRT command palette"
            title="Open Terminal (Ctrl+K)"
          >
            <PixelIcon name="terminal" size={16} />
            <span className="hidden sm:inline">[CMD]</span>
          </button>

          <button
            type="button"
            onClick={toggleScanlines}
            aria-pressed={scanlines}
            aria-label={scanlines ? "Disable CRT scanlines" : "Enable CRT scanlines"}
            title={scanlines ? "CRT Scanlines: ON" : "CRT Scanlines: OFF"}
            className={`pixel-btn !min-h-[40px] !w-[40px] !px-0 ${
              scanlines ? "!border-[var(--accent)]" : ""
            }`}
          >
            <PixelIcon name={scanlines ? "crt-on" : "crt-off"} size={16} />
          </button>

          <button
            type="button"
            onClick={toggleCrtTheme}
            aria-pressed={crtTheme === "amber"}
            aria-label={
              crtTheme === "phosphor"
                ? "Switch to CRT Amber theme"
                : "Switch to CRT Phosphor Green theme"
            }
            title={crtTheme === "phosphor" ? "Theme: Phosphor Green" : "Theme: Amber CRT"}
            className="pixel-btn !min-h-[40px] !w-[40px] !px-0"
          >
            <PixelIcon
              name={crtTheme === "phosphor" ? "theme-phosphor" : "theme-amber"}
              size={16}
            />
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute 8-bit sound effects" : "Enable 8-bit sound effects"}
            title={soundEnabled ? "8-Bit SFX: ON" : "8-Bit SFX: OFF"}
            className={`pixel-btn !min-h-[40px] !w-[40px] !px-0 ${
              soundEnabled ? "!border-[var(--gold-bright)]" : ""
            }`}
          >
            <PixelIcon name={soundEnabled ? "sound-on" : "sound-off"} size={16} />
          </button>
        </div>
      </div>

      {/* Mobile RPG Tab Strip (zero horizontal overflow) */}
      <nav
        aria-label="Mobile navigation"
        className="grid grid-cols-5 border-t-2 border-[var(--border-strong)] bg-[var(--surface-2)] lg:hidden"
      >
        {NAV_LINKS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => triggerSfx("select")}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[44px] items-center justify-center border-r border-[var(--border)] px-1 font-pixel-ui text-[12px] last:border-r-0 ${
                active
                  ? "bg-[var(--surface)] text-[var(--accent)] underline decoration-2 underline-offset-4"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {item.label === "OVERVIEW"
                ? "HOME"
                : item.label === "JOURNEY"
                  ? "PATH"
                  : item.label === "CONTACT"
                    ? "MAIL"
                    : item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
