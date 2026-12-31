"use client";

import Link from "next/link";
import { useState } from "react";
import { VOXEL_RELICS } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import VoxelRelicViewer from "@/components/VoxelRelicViewer";

const ACCENT_TAG: Record<
  (typeof VOXEL_RELICS)[number]["accent"],
  string
> = {
  cyan: "bg-[#34D5FF] text-[#09101A]",
  crimson: "bg-[#C9243C] text-white",
  violet: "bg-[#C86DF2] text-[#120B19]",
  gold: "bg-[#E6B83A] text-[#16120B]",
};

export default function RelicChamberSection({
  mode = "home",
}: {
  mode?: "home" | "forge";
}) {
  const { sfx } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VOXEL_RELICS[activeIndex] ?? VOXEL_RELICS[0];

  return (
    <section
      aria-labelledby="relic-chamber-heading"
      className="rpg-frame-shelter overflow-hidden"
    >
      {/* Window Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[var(--shadow-hard)] px-4 py-2.5 ${
          mode === "forge"
            ? "bg-[#34D5FF] text-[#09101A]"
            : "bg-[#E6B83A] text-[#16120B]"
        }`}
      >
        <div className="flex items-center gap-2">
          <PixelIcon name="cpu" size={16} />
          <h2
            id="relic-chamber-heading"
            className="text-xs font-bold tracking-wider uppercase"
          >
            {mode === "forge"
              ? "3D VOXEL FORGE // FROXEL + THREE.JS"
              : "3D VOXEL RELIC CHAMBER // FROXEL + THREE.JS"}
          </h2>
        </div>
        <span className="rpg-chip bg-[#09101A] px-2 py-0.5 text-[10px] font-bold text-[#34D5FF] uppercase">
          {VOXEL_RELICS.length} GLB RELICS
        </span>
      </div>

      {/* Balanced 2-Column Interactive Chamber */}
      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left: Live Pixelated 3D WebGL Viewer */}
        <div className="lg:col-span-7">
          <VoxelRelicViewer
            glbSrc={active.glbSrc}
            posterSrc={active.posterSrc}
            alt={active.name}
            accent={active.accent}
            heightClass="h-[320px] sm:h-[380px]"
          />
        </div>

        {/* Right: 2x2 Relic Selector + Lore Readout */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-2.5">
            {VOXEL_RELICS.map((relic, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={relic.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    sfx("toggle");
                  }}
                  aria-pressed={selected}
                  className={`rpg-btn flex items-center justify-start gap-2.5 p-2 text-left ${
                    selected ? "rpg-btn-gold" : "rpg-btn-surface"
                  }`}
                >
                  <img
                    src={relic.posterSrc}
                    width={44}
                    height={44}
                    alt=""
                    aria-hidden="true"
                    className="pixelated h-10 w-10 shrink-0 border-2 border-[#09101A] bg-[#0F1820] object-cover sm:h-11 sm:w-11"
                  />
                  <span className="min-w-0 text-[10px] font-bold leading-tight">
                    {relic.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rpg-frame-inset flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rpg-chip px-2 py-0.5 text-[10px] font-bold uppercase ${ACCENT_TAG[active.accent]}`}
                >
                  {active.subtitle}
                </span>
                <span className="text-[10px] font-bold text-[var(--ink-muted)]">
                  RELIC 0{activeIndex + 1} / 0{VOXEL_RELICS.length}
                </span>
              </div>

              <h3 className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
                {active.name}
              </h3>

              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {active.lore}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {active.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rpg-chip bg-[var(--surface-card)] px-2 py-0.5 text-[10px] font-bold text-[var(--ink)]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/work/${active.projectSlug}`}
                onClick={() => sfx("nav")}
                className="rpg-btn rpg-btn-cyan flex-1 px-3 py-2 text-[11px]"
              >
                <PixelIcon name="book" size={14} />
                <span>CASE STUDY</span>
              </Link>
              {mode === "home" && (
                <Link
                  href="/lab"
                  onClick={() => sfx("nav")}
                  className="rpg-btn rpg-btn-emerald px-3 py-2 text-[11px]"
                >
                  <PixelIcon name="zap" size={14} />
                  <span>OPEN LAB</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
