"use client";

import { useEffect, useState } from "react";
import { IDENTITY, PROFILE_STATS } from "@/lib/data";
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
  const [progress, setProgress] = useState(42);
  const [wibTime, setWibTime] = useState("UTC+7");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 96 ? 18 : prev + 7));
      setWibTime(`${formatWibClock()} WIB`);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const filledPips = Math.max(1, Math.min(10, Math.round(progress / 10)));

  return (
    <aside className="flex flex-col gap-3.5 lg:gap-4">
      {/* Karma-Gold Framed Rain World Portrait + Tilted Rust-Crimson Seal */}
      <div className="relative mx-auto w-full max-w-[300px] pt-3 lg:mx-0 lg:max-w-none">
        <div className="absolute -top-1 -left-2 z-20 -rotate-3 border-[3px] border-[#09101A] bg-[#C93B2B] px-3 py-1.5 text-[11px] font-bold tracking-wide text-white uppercase shadow-[4px_4px_0_#050910] sm:text-xs">
          {IDENTITY.stickerText}
        </div>

        <div className="rpg-frame-karma p-1.5">
          <div className="group relative aspect-[3/4] w-full overflow-hidden border-[3px] border-[#09101A] bg-[#0F1820]">
            <img
              src="/assets/rpg-ui/yazid-rainworld-portrait.png"
              alt="Rain World atmospheric portrait of Yazid Ata"
              className="h-full w-full object-cover object-top"
            />
            <img
              src="/assets/rpg-ui/yazid-rainworld-color.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute right-2 bottom-2 border-2 border-[#E6B83A] bg-[#09101A] px-2 py-0.5 text-[10px] font-bold text-[#E6B83A] uppercase shadow-[2px_2px_0_#050910]">
              HOVER: COLOR POP
            </div>
          </div>
        </div>
      </div>

      {/* Karma-Gold Affiliation Banner */}
      <div className="rpg-box border-[#8A6210] bg-[#E6B83A] px-4 py-2 text-center text-xs font-bold tracking-wider text-[#16120B] uppercase sm:text-sm">
        {IDENTITY.roleBanner}
      </div>

      {/* Rain Cycle / Karma Progress Gauge + Chain Connector */}
      <div className="flex flex-col items-center">
        <div className="rpg-frame-inset w-full max-w-[270px] px-3.5 py-2.5 text-center">
          <p className="text-[10px] font-bold tracking-widest text-[var(--accent-cyan)] uppercase">
            RAIN CYCLE SYNC
          </p>
          <div
            role="progressbar"
            aria-label="Rain cycle sync progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-2 flex items-center justify-center gap-1"
          >
            {Array.from({ length: 10 }).map((_, idx) => {
              const lit = idx < filledPips;
              return (
                <span
                  key={idx}
                  className="inline-block h-3.5 flex-1 border-2 border-[#09101A]"
                  style={{
                    backgroundColor: lit
                      ? idx >= 7
                        ? "#E6B83A"
                        : "#34D5FF"
                      : "rgba(77, 94, 102, 0.28)",
                  }}
                />
              );
            })}
          </div>
          <p className="mt-1.5 font-mono text-[11px] font-bold text-[var(--ink)] tabular-nums">
            CYCLE 402 {"//"} {progress}%
          </p>
        </div>
        <div
          aria-hidden="true"
          className="h-4 w-0 border-l-[3px] border-dashed border-[var(--border-stone)]"
        />
      </div>

      {/* Recessed Stone Tablet STATS.JSON */}
      <section
        aria-labelledby="stats-json-heading"
        className="rpg-frame-inset overflow-hidden"
      >
        <div className="flex items-center justify-between border-b-[3px] border-[var(--border-stone)] bg-[#09101A] px-3.5 py-2 text-[#EEF4F6]">
          <h2
            id="stats-json-heading"
            className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"
          >
            <PixelIcon name="sliders" size={14} />
            <span>STATS.JSON</span>
          </h2>
          <span className="font-mono text-[10px] font-bold text-[#E6B83A] tabular-nums">
            {wibTime}
          </span>
        </div>

        <dl className="divide-y-2 divide-dashed divide-[var(--border-stone)]/35 px-3.5 py-2 text-xs">
          {PROFILE_STATS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2 py-2"
            >
              <dt className="font-bold text-[var(--ink-muted)]">{item.key}</dt>
              <dd
                className={`flex items-center gap-1.5 text-right font-bold tabular-nums ${
                  item.tone === "blue"
                    ? "text-[var(--accent-cyan)]"
                    : item.tone === "online"
                      ? "text-[var(--accent-emerald)]"
                      : "text-[var(--ink)]"
                }`}
              >
                {item.tone === "online" && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 border border-[#09101A] bg-[#3EB489]"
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
