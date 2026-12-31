"use client";

import Link from "next/link";
import { useState } from "react";
import { VOXEL_RELICS, type RelicAccent } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import VoxelRelicViewer from "@/components/VoxelRelicViewer";

const ACCENT_LABEL_CLASS: Record<RelicAccent, string> = {
  rain: "text-[var(--accent-rain)]",
  rust: "text-[var(--accent-rust-text)]",
  moss: "text-[var(--accent-moss)]",
  ochre: "text-[var(--accent-ochre)]",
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
      className="rw-panel-concrete overflow-hidden"
    >
      {/* Uniform Industrial Header */}
      <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <PixelIcon name="cpu" size={16} />
          <h2
            id="relic-chamber-heading"
            className="font-rpg text-xs font-bold tracking-wider uppercase"
          >
            {mode === "forge"
              ? "INTERACTIVE ARTIFACT VIEWER"
              : "CRAFTED ARTIFACTS // INTERACTIVE MODELS"}
          </h2>
        </div>
        <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
          {VOXEL_RELICS.length} MODELS
        </span>
      </div>

      {/* Balanced 2-Column Interactive Chamber */}
      <div className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Live Pixelated 3D WebGL Viewer */}
        <div className="lg:col-span-7">
          <VoxelRelicViewer
            glbSrc={active.glbSrc}
            posterSrc={active.posterSrc}
            alt={active.name}
            accent={active.accent}
            heightClass="h-[260px] sm:h-[340px] lg:h-full lg:min-h-[380px]"
          />
        </div>

        {/* Right: 2x2 Model Selector + Lore Readout */}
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
                  className={`rw-btn flex min-h-[58px] items-center justify-start gap-2.5 p-2 text-left ${
                    selected ? "rw-btn-active" : "rw-btn-stone"
                  }`}
                >
                  <img
                    src={relic.posterSrc}
                    width={40}
                    height={40}
                    alt=""
                    aria-hidden="true"
                    className="pixelated h-9 w-9 shrink-0 border border-[var(--border-muted)] bg-[#0A0B0D] object-cover sm:h-10 sm:w-10"
                  />
                  <span className="min-w-0 text-[10px] font-bold leading-tight">
                    {relic.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rw-panel-recessed flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rw-slot px-2 py-0.5 text-[10px] font-bold uppercase ${ACCENT_LABEL_CLASS[active.accent]}`}
                >
                  {active.subtitle}
                </span>
                <span className="text-[10px] font-bold text-[var(--text-secondary)]">
                  MODEL 0{activeIndex + 1} / 0{VOXEL_RELICS.length}
                </span>
              </div>

              <h3 className="font-display text-2xl leading-none text-[var(--text-primary)]">
                {active.name}
              </h3>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {active.lore}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {active.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rw-slot px-2 py-0.5 text-[10px] font-bold"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {mode === "home" ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={`/work/${active.projectSlug}`}
                  onClick={() => sfx("nav")}
                  className="rw-btn rw-btn-moss px-3 py-2 text-[11px]"
                >
                  <PixelIcon name="book" size={14} />
                  <span>CASE STUDY</span>
                </Link>
                <Link
                  href="/lab"
                  onClick={() => sfx("nav")}
                  className="rw-btn rw-btn-stone px-3 py-2 text-[11px]"
                >
                  <PixelIcon name="zap" size={14} />
                  <span>OPEN LAB</span>
                </Link>
              </div>
            ) : (
              <Link
                href={`/work/${active.projectSlug}`}
                onClick={() => sfx("nav")}
                className="rw-btn rw-btn-moss w-full px-3 py-2 text-[11px]"
              >
                <PixelIcon name="book" size={14} />
                <span>CASE STUDY</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
