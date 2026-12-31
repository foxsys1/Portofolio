"use client";

import { useState } from "react";
import { SFX_PRESETS, type SfxName } from "@/lib/zzfx";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const PAD_ORDER: SfxName[] = [
  "click",
  "coin",
  "powerup",
  "laser",
  "failover",
  "recover",
  "glitch",
  "boss",
];

const PAD_COLORS: Record<string, string> = {
  cream: "bg-[#FFFBE4] text-[#101010]",
  yellow: "bg-[#F8E71C] text-[#101010]",
  mint: "bg-[#50E3C2] text-[#101010]",
  blue: "bg-[#4A90E2] text-white",
  coral: "bg-[#FF554D] text-white",
  pink: "bg-[#FF79C6] text-[#101010]",
};

const SPRITE_SHOWCASE = [
  {
    src: "/assets/pixel-pop/mascot-alfred.png",
    name: "MASCOT-ALFRED.PNG",
    role: "Control-plane avatar",
    bg: "bg-[#50E3C2]",
  },
  {
    src: "/assets/pixel-pop/sprite-skull.png",
    name: "SPRITE-SKULL.PNG",
    role: "Boss alert & danger icon",
    bg: "bg-[#FF554D]",
  },
  {
    src: "/assets/pixel-pop/sprite-star.png",
    name: "SPRITE-STAR.PNG",
    role: "Active route indicator",
    bg: "bg-[#F8E71C]",
  },
];

export default function ArcadeSoundboard() {
  const { sfx, muted, toggleMuted } = useTheme();
  const [lastPlayed, setLastPlayed] = useState<SfxName>("coin");
  const activePreset = SFX_PRESETS[lastPlayed];

  return (
    <section
      aria-labelledby="soundboard-heading"
      className="nb-card overflow-hidden bg-[var(--paper)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[var(--border)] bg-[#FF79C6] px-4 py-2.5 text-[#101010]">
        <div className="flex items-center gap-2">
          <PixelIcon name="music" size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">
            PIXEL SPRITE VAULT &amp; ZZFX ARCADE SOUNDBOARD
          </span>
        </div>
        <button
          type="button"
          onClick={toggleMuted}
          className={`nb-btn px-2.5 py-1 text-[10px] ${
            muted ? "bg-[#FF554D] text-white" : "bg-[#FFFEFA] text-[#101010]"
          }`}
        >
          <PixelIcon name={muted ? "volume-x" : "volume"} size={13} />
          <span>{muted ? "MUTED" : "AUDIO ON"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left: Crafted Pixel Sprites */}
        <div className="space-y-3 lg:col-span-5">
          <h2
            id="soundboard-heading"
            className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-sm"
          >
            ORIGINAL PIXEL SPRITES
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Rendered natively with crisp nearest-neighbor scaling (image-rendering: pixelated).
          </p>
          <div className="grid grid-cols-3 gap-3">
            {SPRITE_SHOWCASE.map((item) => (
              <div
                key={item.name}
                className={`nb-box flex flex-col items-center justify-between p-3 text-center text-[#101010] ${item.bg}`}
              >
                <img
                  src={item.src}
                  width={56}
                  height={56}
                  alt={item.role}
                  className="pixelated h-14 w-14"
                />
                <p className="mt-2 text-[10px] font-bold leading-tight uppercase">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 8-Pad ZzFX Soundboard */}
        <div className="space-y-4 lg:col-span-7">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PAD_ORDER.map((id) => {
              const preset = SFX_PRESETS[id];
              const isSelected = lastPlayed === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setLastPlayed(id);
                    sfx(id);
                  }}
                  className={`nb-btn flex flex-col items-start gap-1 p-3 text-left ${
                    PAD_COLORS[preset.color]
                  } ${isSelected ? "ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper)]" : ""}`}
                >
                  <span className="border border-[#101010] bg-[#FFFEFA] px-1.5 py-0.5 text-[9px] font-bold text-[#101010]">
                    {preset.tag}
                  </span>
                  <span className="text-xs font-bold leading-tight">{preset.label}</span>
                </button>
              );
            })}
          </div>

          <div className="nb-box bg-[#101010] p-3.5 text-xs text-[#F4F4F0]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#50E3C2]">
                LAST TRIGGERED: {activePreset.label}
              </span>
              <span className="font-bold text-[#F8E71C]">
                {activePreset.params.length} ZZFX PARAMS
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#F4F4F0]/90">
              {activePreset.summary}
            </p>
            <p className="mt-1 truncate font-mono text-[10px] text-[#FF79C6]">
              zzfx({activePreset.params.map((v) => v ?? 0).join(", ")})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
