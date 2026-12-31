"use client";

import Link from "next/link";
import { KARMA_ICONS, type WorkProject } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

export default function ProjectWindowCard({
  project,
  wide = false,
}: {
  project: WorkProject;
  wide?: boolean;
}) {
  const { sfx } = useTheme();

  const bannerLink = (
    <Link
      href={`/work/${project.slug}`}
      onClick={() => sfx("nav")}
      className="block overflow-hidden border-2 border-[var(--border-muted)] bg-[#0A0B0D]"
    >
      <img
        src={project.bannerSrc}
        width={640}
        height={360}
        alt={project.bannerAlt}
        className="pixelated aspect-video w-full object-cover transition-transform duration-150 hover:scale-[1.02]"
      />
    </Link>
  );

  const infoBlock = (
    <div>
      {/* Title + Quiet Ochre Plaque */}
      <div className={`flex flex-wrap items-start justify-between gap-2 ${wide ? "" : "mt-4"}`}>
        <h3 className="font-rpg text-base font-bold leading-snug text-[var(--text-primary)]">
          {project.title}
        </h3>
        <span className="rw-slot shrink-0 px-2 py-0.5 font-rpg text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
          {project.badge}
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
        {project.summary}
      </p>

      {/* Proof Metric Strip */}
      <div className="rw-panel-recessed mt-3 px-2.5 py-1.5 text-[11px] font-bold text-[var(--accent-rain)]">
        {project.proofLine}
      </div>

      {/* Uniform Inventory Tech Stack Slots */}
      <div className="mt-4">
        <p className="mb-1.5 text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase">
          TECH STACK
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rw-slot px-2 py-0.5 text-[11px] font-bold"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const ctaBlock = (
    <div className="mt-5 grid grid-cols-2 gap-2.5">
      <Link
        href={`/work/${project.slug}`}
        onClick={() => sfx("nav")}
        className="rw-btn rw-btn-moss px-3 py-2 text-xs"
      >
        <PixelIcon name="book" size={14} />
        <span>CASE STUDY</span>
      </Link>

      {project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sfx("click")}
          className="rw-btn rw-btn-stone px-3 py-2 text-xs"
        >
          <PixelIcon name="git-branch" size={14} />
          <span>REPO</span>
        </a>
      ) : (
        <Link
          href={project.labLink ?? "/lab"}
          onClick={() => sfx("nav")}
          className="rw-btn rw-btn-stone px-3 py-2 text-xs"
        >
          <PixelIcon name="zap" size={14} />
          <span>MESH SIM</span>
        </Link>
      )}
    </div>
  );

  return (
    <article
      className={`rw-panel-concrete flex h-full flex-col overflow-hidden ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      {/* Uniform Industrial Header Strip + Karma Level Glyph */}
      <div className="rw-header-strip flex items-center justify-between gap-2 px-3 py-2">
        <div className="flex items-center gap-2">
          <img
            src={KARMA_ICONS[project.karmaLevel]}
            width={18}
            height={18}
            alt=""
            aria-hidden="true"
            className="pixelated h-[18px] w-[18px] shrink-0"
          />
          <span className="font-rpg text-[11px] font-bold tracking-wider uppercase">
            {project.category}
          </span>
        </div>
        <span className="rw-slot px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">
          APP_ID: {project.appId}
        </span>
      </div>

      {/* Card Body */}
      {wide ? (
        <div className="grid grid-cols-1 gap-5 p-4 sm:p-5 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">{bannerLink}</div>
          <div className="flex h-full flex-col justify-between md:col-span-6">
            {infoBlock}
            {ctaBlock}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            {bannerLink}
            {infoBlock}
          </div>
          {ctaBlock}
        </div>
      )}
    </article>
  );
}
