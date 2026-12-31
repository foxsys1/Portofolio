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

  const filledBlocks = Math.max(1, Math.min(10, Math.round(progress / 10)));
  const asciiBar = `${"■".repeat(filledBlocks)}${"□".repeat(10 - filledBlocks)}`;

  return (
    <aside className="flex flex-col gap-3.5 lg:gap-4">
      {/* Double-Framed Comic Halftone Portrait + Tilted Sticker */}
      <div className="relative mx-auto w-full max-w-[300px] pt-3 lg:mx-0 lg:max-w-none">
        <div
          className="absolute -top-1 -left-2 z-20 -rotate-3 border-[3px] border-[#101010] bg-[#FF554D] px-3 py-1.5 text-[11px] font-bold tracking-wide text-white uppercase shadow-[4px_4px_0_#101010] sm:text-xs"
        >
          {IDENTITY.stickerText}
        </div>

        <div className="nb-card bg-[var(--paper)] p-2">
          <div className="group relative aspect-[3/4] w-full overflow-hidden border-[3px] border-[var(--border)] bg-[#E6E6E0]">
            <img
              src="/assets/comic/yazid-halftone.png"
              alt="Black and white comic halftone portrait of Yazid Ata"
              className="h-full w-full object-cover object-top"
            />
            <img
              src="/assets/comic/yazid-halftone-color.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute right-2 bottom-2 border-2 border-[#101010] bg-[#FFFBE4] px-2 py-0.5 text-[10px] font-bold text-[#101010] uppercase opacity-90 shadow-[2px_2px_0_#101010]">
              HOVER: COLOR POP
            </div>
          </div>
        </div>
      </div>

      {/* Yellow Affiliation Banner */}
      <div className="nb-box bg-[#F8E71C] px-4 py-2 text-center text-xs font-bold tracking-wider text-[#101010] uppercase sm:text-sm">
        {IDENTITY.roleBanner}
      </div>

      {/* Cream Animated ASCII Loading Box + Dashed Vertical Connector */}
      <div className="flex flex-col items-center">
        <div className="nb-box w-full max-w-[260px] bg-[#FFFBE4] px-4 py-2.5 text-center text-[#101010]">
          <p className="text-xs font-bold tracking-widest text-[#1D5FB8] uppercase">
            LOADING...
          </p>
          <p
            aria-label={`Loading progress ${progress} percent`}
            className="mt-1 font-mono text-xs font-bold tracking-tight text-[#101010] tabular-nums"
          >
            [{asciiBar}] {progress}%
          </p>
        </div>
        <div
          aria-hidden="true"
          className="h-4 w-0 border-l-[3px] border-dashed border-[var(--border)]/50"
        />
      </div>

      {/* Black-Badged STATS.JSON Card */}
      <section aria-labelledby="stats-json-heading" className="nb-card bg-[var(--paper)]">
        <div className="flex items-center justify-between border-b-[3px] border-[var(--border)] bg-[#101010] px-3.5 py-2 text-[#F4F4F0]">
          <h2
            id="stats-json-heading"
            className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase"
          >
            <PixelIcon name="sliders" size={14} />
            <span>STATS.JSON</span>
          </h2>
          <span className="font-mono text-[10px] font-bold text-[#F8E71C] tabular-nums">
            {wibTime}
          </span>
        </div>

        <dl className="divide-y-2 divide-dashed divide-[var(--border)]/20 px-3.5 py-2 text-xs">
          {PROFILE_STATS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2 py-2"
            >
              <dt className="font-bold text-[var(--ink-muted)]">{item.key}</dt>
              <dd
                className={`flex items-center gap-1.5 text-right font-bold tabular-nums ${
                  item.tone === "blue"
                    ? "text-[#1D5FB8] dark:text-[#63A8FF]"
                    : item.tone === "online"
                      ? "text-[#178A5B] dark:text-[#50E3C2]"
                      : "text-[var(--ink)]"
                }`}
              >
                {item.tone === "online" && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 border border-[#101010] bg-[#50E3C2]"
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
