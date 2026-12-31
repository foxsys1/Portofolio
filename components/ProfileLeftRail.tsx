"use client";

import { useEffect, useState } from "react";
import { IDENTITY, KARMA_ICONS, PROFILE_STATS, type KarmaLevel } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

function formatWibClock(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--:--";
  }
}

export default function ProfileLeftRail() {
  const { sfx } = useTheme();
  const [karma, setKarma] = useState<KarmaLevel>(5);
  const [rainPips, setRainPips] = useState(4);
  const [wibTime, setWibTime] = useState("UTC+7");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRainPips((prev) => (prev >= 8 ? 1 : prev + 1));
      setWibTime(`${formatWibClock()} WIB`);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  const cycleKarma = () => {
    setKarma((prev) => {
      const next = (prev >= 5 ? 1 : prev + 1) as KarmaLevel;
      sfx(next === 5 ? "confirm" : "toggle");
      return next;
    });
  };

  return (
    <aside className="flex flex-col gap-3.5 lg:gap-4">
      {/* Karma-Framed Shelter Portrait + Quiet Oxidized Metal Plaque */}
      <div className="mx-auto w-full max-w-[300px] lg:mx-0 lg:max-w-none">
        <div className="rw-panel-karma overflow-hidden">
          <div className="flex items-center gap-2 border-b-2 border-[var(--border-muted)] bg-[var(--bg-recessed)] px-3 py-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 bg-[var(--accent-rust)]"
            />
            <span className="font-rpg text-[11px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase">
              {IDENTITY.stickerText}
            </span>
          </div>

          <div className="p-2">
            <div className="group relative aspect-[3/4] w-full overflow-hidden border-2 border-[var(--border-muted)] bg-[#0A0B0D]">
              <img
                src="/assets/rw-ui/yazid-shelter-portrait.png"
                alt="Rain World concrete shelter portrait of Yazid Ata"
                className="h-full w-full object-cover object-top"
              />
              <img
                src="/assets/rw-ui/yazid-shelter-warm.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="pointer-events-none absolute right-2 bottom-2 border border-[var(--border-muted)] bg-[#0E1014]/90 px-2 py-0.5 font-rpg text-[10px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase">
                HOVER: LANTERN LIT
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weathered Stone Affiliation Plaque */}
      <div className="rw-panel-recessed px-4 py-2 text-center font-rpg text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase sm:text-sm">
        {IDENTITY.roleBanner}
      </div>

      {/* Authentic Rain World Hibernation Karma & Rain-Timer Widget */}
      <div className="flex flex-col items-center">
        <div className="rw-panel-recessed w-full max-w-[280px] px-3.5 py-3 text-center">
          <div className="flex items-center justify-between gap-2 text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
            <span className="font-rpg">HIBERNATION {"//"} K-0{karma}</span>
            <span className="text-[var(--accent-ochre)]">CLICK</span>
          </div>

          <div className="my-2.5 flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-11 w-px bg-[var(--border-default)]"
            />
            <button
              type="button"
              onClick={cycleKarma}
              aria-label={`Cycle Rain World Karma level, currently ${karma} of 5`}
              title="Click to cycle Karma glyph (1-5)"
              className="flex h-14 w-14 items-center justify-center border border-[var(--border-muted)] bg-[#0E1014] transition-colors hover:border-[var(--border-active)] active:scale-95"
            >
              <img
                src={KARMA_ICONS[karma]}
                width={48}
                height={48}
                alt={`Karma level ${karma}`}
                className="pixelated h-12 w-12"
              />
            </button>
            <span
              aria-hidden="true"
              className="h-11 w-px bg-[var(--border-default)]"
            />
          </div>

          {/* Circular Hollow / Filled Rain-Timer Pips (5 | 3) */}
          <div
            role="progressbar"
            aria-label="Rain cycle timer pips"
            aria-valuemin={0}
            aria-valuemax={8}
            aria-valuenow={rainPips}
            className="flex items-center justify-center gap-1.5"
          >
            {Array.from({ length: 5 }).map((_, idx) => {
              const filled = idx < rainPips;
              return (
                <span
                  key={`pip-a-${idx}`}
                  className={`inline-block h-2.5 w-2.5 rounded-full border border-[var(--border-light)] transition-colors ${
                    filled ? "bg-[var(--text-primary)]" : "bg-transparent"
                  }`}
                />
              );
            })}
            <span
              aria-hidden="true"
              className="mx-1 h-3.5 w-px bg-[var(--border-default)]"
            />
            {Array.from({ length: 3 }).map((_, idx) => {
              const filled = idx + 5 < rainPips;
              return (
                <span
                  key={`pip-b-${idx}`}
                  className={`inline-block h-2.5 w-2.5 rounded-full border border-[var(--border-light)] transition-colors ${
                    filled ? "bg-[var(--accent-ochre)]" : "bg-transparent"
                  }`}
                />
              );
            })}
          </div>

          <p className="mt-2 text-[10px] font-bold tracking-wider text-[var(--text-secondary)] tabular-nums uppercase">
            CYCLE 402 {"//"} {wibTime}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="h-3.5 w-0 border-l-2 border-dashed border-[var(--border-muted)]"
        />
      </div>

      {/* Recessed Concrete Tablet STATS.JSON */}
      <section
        aria-labelledby="stats-json-heading"
        className="rw-panel-recessed overflow-hidden"
      >
        <div className="rw-header-strip flex items-center justify-between px-3.5 py-2">
          <h2
            id="stats-json-heading"
            className="flex items-center gap-2 font-rpg text-xs font-bold tracking-wider uppercase"
          >
            <PixelIcon name="sliders" size={14} />
            <span>STATS.JSON</span>
          </h2>
          <span className="text-[10px] font-bold text-[var(--accent-ochre)] tabular-nums">
            {wibTime}
          </span>
        </div>

        <dl className="divide-y divide-dashed divide-[var(--border-muted)]/60 px-3.5 py-2 text-xs">
          {PROFILE_STATS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2 py-2"
            >
              <dt className="font-bold text-[var(--text-secondary)]">{item.key}</dt>
              <dd
                className={`flex items-center gap-1.5 text-right font-bold tabular-nums ${
                  item.tone === "rain"
                    ? "text-[var(--accent-rain)]"
                    : item.tone === "online"
                      ? "text-[var(--accent-moss)]"
                      : "text-[var(--text-primary)]"
                }`}
              >
                {item.tone === "online" && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 border border-[var(--border-muted)] bg-[var(--accent-moss)]"
                  />
                )}
                <span>{item.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </aside>
  );
}
