"use client";

import Link from "next/link";
import type { WorkProject } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const BAR_STYLES: Record<
  WorkProject["barColor"],
  { bar: string; text: string }
> = {
  blue: { bar: "bg-[#34D5FF]", text: "text-[#09101A]" },
  coral: { bar: "bg-[#B0441E]", text: "text-white" },
  pink: { bar: "bg-[#C86DF2]", text: "text-[#120B19]" },
  yellow: { bar: "bg-[#E6B83A]", text: "text-[#16120B]" },
  mint: { bar: "bg-[#3EB489]", text: "text-[#09101A]" },
};

const CHIP_ACCENTS = [
  "border-l-[#34D5FF]",
  "border-l-[#E6B83A]",
  "border-l-[#3EB489]",
  "border-l-[#C86DF2]",
];

export default function ProjectWindowCard({
  project,
}: {
  project: WorkProject;
}) {
  const { sfx } = useTheme();
  const bar = BAR_STYLES[project.barColor];

  return (
    <article className="rpg-frame-shelter flex h-full flex-col overflow-hidden">
      {/* Rain World Industrial Header Bar */}
      <div
        className={`flex items-center justify-between border-b-[3px] border-[#09101A] px-3 py-2 ${bar.bar} ${bar.text}`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="inline-block h-2.5 w-2.5 border-2 border-[#09101A] bg-[#EEF4F6]" />
          <span className="inline-block h-2.5 w-2.5 border-2 border-[#09101A] bg-[#E6B83A]" />
          <span className="inline-block h-2.5 w-2.5 border-2 border-[#09101A] bg-[#3EB489]" />
        </div>
        <span className="border-2 border-[#09101A] bg-[#0F1820] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#EEF4F6] uppercase">
          APP_ID: {project.appId}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* 16:9 Rain World Pixel Banner */}
          <Link
            href={`/work/${project.slug}`}
            onClick={() => sfx("nav")}
            className="block overflow-hidden border-[3px] border-[#09101A] bg-[#09101A] shadow-[3px_3px_0_var(--shadow-hard)]"
          >
            <img
              src={project.bannerSrc}
              width={640}
              height={360}
              alt={project.bannerAlt}
              className="pixelated aspect-video w-full object-cover transition-transform duration-150 hover:scale-[1.02]"
            />
          </Link>

          {/* Title + Karma-Gold Stamp */}
          <div className="mt-4 flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
              {project.title}
            </h3>
            <span className="rpg-chip shrink-0 border-[#8A6210] bg-[#E6B83A] px-2 py-0.5 text-[10px] font-bold text-[#16120B] uppercase">
              {project.badge}
            </span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
            {project.summary}
          </p>

          {/* Proof Metric Strip */}
          <div className="rpg-frame-inset mt-3 px-2.5 py-1.5 text-[11px] font-bold text-[var(--accent-cyan)]">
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
                  className={`rpg-chip border-l-4 bg-[var(--surface-card)] px-2 py-0.5 text-[11px] font-bold text-[var(--ink)] ${
                    CHIP_ACCENTS[idx % CHIP_ACCENTS.length]
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Outskirts-Emerald CASE STUDY + Slate REPO Actions */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Link
            href={`/work/${project.slug}`}
            onClick={() => sfx("nav")}
            className="rpg-btn rpg-btn-emerald px-3 py-2.5 text-xs"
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
              className="rpg-btn rpg-btn-slate px-3 py-2.5 text-xs"
            >
              <PixelIcon name="git-branch" size={14} />
              <span>REPO</span>
            </a>
          ) : (
            <Link
              href={project.labLink ?? "/lab"}
              onClick={() => sfx("nav")}
              className="rpg-btn rpg-btn-slate px-3 py-2.5 text-xs"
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
