"use client";

import Link from "next/link";
import { IDENTITY } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import {
  AlfredSentinelBadge,
  SlugBytePatrol,
} from "@/components/WanderingRpgCompanion";

export default function Footer() {
  const { sfx } = useTheme();

  return (
    <footer className="mx-auto mt-12 w-full max-w-6xl px-4 pb-8 sm:px-6">
      <div className="hidden sm:block">
        <SlugBytePatrol variant="footer" />
      </div>
      <div className="rw-panel-concrete flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <AlfredSentinelBadge size={44} compact />
          <div>
            <p className="font-rpg text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
              YAZID ATA {"//"} 2026
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Yogyakarta, Indonesia (UTC+7) · Self-hosted Linux · Handcrafted.
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 md:w-auto md:shrink-0 md:grid-cols-4">
          <Link
            href="/projects"
            onClick={() => sfx("nav")}
            className="rw-btn rw-btn-stone h-9 whitespace-nowrap px-3 text-[11px]"
          >
            <PixelIcon name="folder" size={14} />
            <span>PROJECTS</span>
          </Link>
          <Link
            href="/lab"
            onClick={() => sfx("nav")}
            className="rw-btn rw-btn-stone h-9 whitespace-nowrap px-3 text-[11px]"
          >
            <PixelIcon name="zap" size={14} />
            <span>LAB</span>
          </Link>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx("click")}
            className="rw-btn rw-btn-stone h-9 whitespace-nowrap px-3 text-[11px]"
          >
            <PixelIcon name="github" size={14} />
            <span>GITHUB</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sfx("click")}
            className="rw-btn rw-btn-stone h-9 whitespace-nowrap px-3 text-[11px]"
          >
            <PixelIcon name="linkedin" size={14} />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
