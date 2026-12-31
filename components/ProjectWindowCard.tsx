"use client";

import Link from "next/link";
import type { WorkProject } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const BAR_STYLES: Record<WorkProject["barColor"], { bar: string; text: string }> = {
  blue: { bar: "bg-[#4A90E2]", text: "text-white" },
  coral: { bar: "bg-[#FF554D]", text: "text-white" },
  pink: { bar: "bg-[#FF79C6]", text: "text-[#101010]" },
  yellow: { bar: "bg-[#F8E71C]", text: "text-[#101010]" },
  mint: { bar: "bg-[#50E3C2]", text: "text-[#101010]" },
};

const PASTEL_CHIPS = [
  "bg-[#FFF9D8]",
  "bg-[#FFE4F2]",
  "bg-[#D9FBF0]",
  "bg-[#E4F0FF]",
];

export default function ProjectWindowCard({ project }: { project: WorkProject }) {
  const { sfx } = useTheme();
  const bar = BAR_STYLES[project.barColor];

  return (
    <article className="nb-card flex h-full flex-col overflow-hidden bg-[var(--paper)]">
      {/* Retro OS Colored Title Bar */}
      <div
        className={`flex items-center justify-between border-b-[3px] border-[var(--border)] px-3 py-2 ${bar.bar}`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#FFFEFA]" />
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#F8E71C]" />
          <span className="inline-block h-3 w-3 rounded-full border-2 border-[#101010] bg-[#50E3C2]" />
        </div>
        <span className="border-2 border-[#101010] bg-[#FFFEFA] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#101010] uppercase">
          APP_ID: {project.appId}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* 16:9 Pixel Banner Artwork */}
          <Link
            href={`/work/${project.slug}`}
            onClick={() => sfx("nav")}
            className="block overflow-hidden border-[3px] border-[var(--border)] bg-[#101010]"
          >
            <img
              src={project.bannerSrc}
              width={640}
              height={360}
              alt={project.bannerAlt}
              className="pixelated aspect-video w-full object-cover transition-transform duration-150 hover:scale-[1.02]"
            />
          </Link>

          {/* Title + Category Stamp */}
          <div className="mt-4 flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
              {project.title}
            </h3>
            <span className="shrink-0 border-2 border-[#101010] bg-[#F8E71C] px-2 py-0.5 text-[10px] font-bold text-[#101010] uppercase shadow-[2px_2px_0_#101010]">
              {project.badge}
            </span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
            {project.summary}
          </p>

          {/* Proof Metric Strip */}
          <div className="mt-3 border-2 border-[var(--border)] bg-[#FFFBE4] px-2.5 py-1.5 text-[11px] font-bold text-[#101010]">
            {project.proofLine}
          </div>

          {/* Tech Stack Chips */}
          <div className="mt-4">
            <p className="mb-1.5 text-[10px] font-bold tracking-widest text-[var(--ink-muted)] uppercase">
              TECH STACK
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, idx) => (
                <span
                  key={tech}
                  className={`border-2 border-[#101010] px-2 py-0.5 text-[11px] font-bold text-[#101010] ${
                    PASTEL_CHIPS[idx % PASTEL_CHIPS.length]
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Mint CASE STUDY + Slate REPO Actions */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href={`/work/${project.slug}`}
            onClick={() => sfx("nav")}
            className="nb-btn bg-[#50E3C2] px-3 py-2.5 text-xs text-[#101010]"
          >
            <PixelIcon name="book" size={14} />
            <span>CASE STUDY</span>
          </Link>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => sfx("click")}
              className="nb-btn bg-[#334155] px-3 py-2.5 text-xs text-white"
            >
              <PixelIcon name="git-branch" size={14} />
              <span>REPO</span>
            </a>
          ) : (
            <Link
              href={project.labLink ?? "/lab"}
              onClick={() => sfx("nav")}
              className="nb-btn bg-[#334155] px-3 py-2.5 text-xs text-white"
            >
              <PixelIcon name="zap" size={14} />
              <span>MESH SIM</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
