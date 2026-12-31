"use client";

import { useEffect, useState } from "react";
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

const PAD_VARIANTS: Record<string, string> = {
  cream: "rpg-btn-surface",
  yellow: "rpg-btn-gold",
  mint: "rpg-btn-emerald",
  blue: "rpg-btn-cyan",
  coral: "rpg-btn-crimson",
  pink: "rpg-btn-violet",
};

interface SpriteVaultItem {
  src: string;
  frames: number;
  name: string;
  role: string;
  accent: string;
}

const SPRITE_VAULT: SpriteVaultItem[] = [
  {
    src: "/assets/sprites/slug-byte-sheet.png",
    frames: 8,
    name: "SLUG-BYTE (8F)",
    role: "Patrol, wave & shelter huddle",
    accent: "text-[#34D5FF]",
  },
  {
    src: "/assets/sprites/lantern-mote-sheet.png",
    frames: 4,
    name: "LANTERN-MOTE (4F)",
    role: "Shelter tracker spirit wisp",
    accent: "text-[#E6B83A]",
  },
  {
    src: "/assets/sprites/alfred-sentinel-sheet.png",
    frames: 4,
    name: "SENTINEL (4F)",
    role: "Animated CRT automaton",
    accent: "text-[#3EB489]",
  },
];

export default function ArcadeSoundboard() {
  const { sfx, muted, toggleMuted } = useTheme();
  const [lastPlayed, setLastPlayed] = useState<SfxName>("coin");
  const [tick, setTick] = useState(0);
  const activePreset = SFX_PRESETS[lastPlayed];

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setTick((prev) => (prev + 1) % 8);
    }, 240);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-labelledby="soundboard-heading"
      className="rpg-frame-shelter overflow-hidden"
    >
      {/* Crystal-Violet Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#09101A] bg-[#C86DF2] px-4 py-2.5 text-[#120B19]">
        <div className="flex items-center gap-2">
          <PixelIcon name="music" size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">
            ANIMATED SPRITE VAULT &amp; ZZFX ARCADE SOUNDBOARD
          </span>
        </div>
        <button
          type="button"
          onClick={toggleMuted}
          className={`rpg-btn px-2.5 py-1 text-[10px] ${
            muted ? "rpg-btn-crimson" : "rpg-btn-surface"
          }`}
        >
          <PixelIcon name={muted ? "volume-x" : "volume"} size={13} />
          <span>{muted ? "MUTED" : "AUDIO ON"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left: Live Animated Rain World Sprite Vault */}
        <div className="space-y-3 lg:col-span-5">
          <h2
            id="soundboard-heading"
            className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-sm"
          >
            ANIMATED SPRITE VAULT
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Custom horizontal pixel sprite sheets stepping live with nearest-neighbor scaling.
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {SPRITE_VAULT.map((item) => {
              const spriteSize = 56;
              const currentFrame = tick % item.frames;
              return (
                <div
                  key={item.name}
                  className="rpg-frame-inset flex flex-col items-center justify-between bg-[#0F1820] p-2.5 text-center"
                >
                  <span
                    aria-label={item.role}
                    role="img"
                    className="pixelated block shrink-0"
                    style={{
                      width: `${spriteSize}px`,
                      height: `${spriteSize}px`,
                      backgroundImage: `url("${item.src}")`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: `${spriteSize * item.frames}px ${spriteSize}px`,
                      backgroundPosition: `-${currentFrame * spriteSize}px 0px`,
                    }}
                  />
                  <div className="mt-2">
                    <p
                      className={`text-[9px] font-bold leading-tight uppercase ${item.accent}`}
                    >
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[9px] leading-tight text-[#9AB0B8]">
                      {item.role}
                    </p>
                  </div>
                </div>
              );
            })}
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
                  className={`rpg-btn ${PAD_VARIANTS[preset.color]} flex flex-col items-start gap-1 p-3 text-left ${
                    isSelected
                      ? "ring-2 ring-[var(--accent-gold)] ring-offset-2 ring-offset-[var(--surface-sheet)]"
                      : ""
                  }`}
                >
                  <span className="border border-[#09101A] bg-[#0F1820] px-1.5 py-0.5 text-[9px] font-bold text-[#EEF4F6]">
                    {preset.tag}
                  </span>
                  <span className="text-xs font-bold leading-tight">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rpg-frame-inset bg-[#09101A] p-3.5 text-xs text-[#EEF4F6]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#3EB489]">
                LAST TRIGGERED: {activePreset.label}
              </span>
              <span className="font-bold text-[#E6B83A]">
                {activePreset.params.length} ZZFX PARAMS
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#EEF4F6]/90">
              {activePreset.summary}
            </p>
            <p className="mt-1 truncate font-mono text-[10px] text-[#C86DF2]">
              zzfx({activePreset.params.map((v) => v ?? 0).join(", ")})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
