"use client";

import Link from "next/link";
import { useState } from "react";
import type { VoxelRelic, WorkProject } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import VoxelRelicViewer from "@/components/VoxelRelicViewer";

type MediaTab = "architecture" | "model";

export default function CaseStudyMediaTabs({
  project,
  relic,
}: {
  project: WorkProject;
  relic: VoxelRelic;
}) {
  const { sfx } = useTheme();
  const [activeTab, setActiveTab] = useState<MediaTab>("architecture");

  return (
    <section className="rw-panel-concrete overflow-hidden">
      <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div
          role="tablist"
          aria-label="Project media view"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            role="tab"
            type="button"
            id="media-tab-architecture"
            aria-selected={activeTab === "architecture"}
            aria-controls="media-panel-architecture"
            onClick={() => {
              setActiveTab("architecture");
              sfx("toggle");
            }}
            className={`rw-btn px-3 py-1.5 text-[11px] ${
              activeTab === "architecture" ? "rw-btn-active" : "rw-btn-stone"
            }`}
          >
            <PixelIcon name="cpu" size={13} />
            <span>SYSTEM ARCHITECTURE</span>
          </button>

          <button
            role="tab"
            type="button"
            id="media-tab-model"
            aria-selected={activeTab === "model"}
            aria-controls="media-panel-model"
            onClick={() => {
              setActiveTab("model");
              sfx("toggle");
            }}
            className={`rw-btn px-3 py-1.5 text-[11px] ${
              activeTab === "model" ? "rw-btn-active" : "rw-btn-stone"
            }`}
          >
            <PixelIcon name="zap" size={13} />
            <span>3D MODEL</span>
          </button>
        </div>

        <span className="text-[10px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
          {activeTab === "architecture" ? project.category : "DRAG TO ORBIT"}
        </span>
      </div>

      {activeTab === "architecture" ? (
        <div
          role="tabpanel"
          id="media-panel-architecture"
          aria-labelledby="media-tab-architecture"
          className="overflow-x-auto bg-[#0A0B0D] p-4"
        >
          <div className="mb-2 flex justify-end sm:hidden">
            <span className="text-[10px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase">
              SWIPE TO PAN -&gt;
            </span>
          </div>
          <img
            src={project.diagramSrc}
            alt={project.diagramAlt}
            className="h-auto w-full min-w-[660px]"
          />
        </div>
      ) : (
        <div
          role="tabpanel"
          id="media-panel-model"
          aria-labelledby="media-tab-model"
          className="grid grid-cols-1 gap-5 p-4 sm:p-6 md:grid-cols-12 md:items-center"
        >
          <div className="md:col-span-7">
            <VoxelRelicViewer
              glbSrc={relic.glbSrc}
              posterSrc={relic.posterSrc}
              alt={relic.name}
              accent={relic.accent}
              heightClass="h-[270px] sm:h-[320px]"
            />
          </div>
          <div className="space-y-3 md:col-span-5">
            <span className="rw-slot px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
              {relic.subtitle}
            </span>
            <h2 className="font-display text-2xl leading-none text-[var(--text-primary)]">
              {relic.name}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {relic.lore}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {relic.specs.map((spec) => (
                <span
                  key={spec}
                  className="rw-slot px-2 py-0.5 text-[10px] font-bold"
                >
                  {spec}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/lab"
                className="rw-btn rw-btn-stone px-3.5 py-2 text-[11px]"
              >
                <PixelIcon name="zap" size={14} />
                <span>OPEN SYSTEMS LAB</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
