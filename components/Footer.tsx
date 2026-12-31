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
      <SlugBytePatrol variant="footer" />
      <div className="rpg-frame-shelter flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <AlfredSentinelBadge size={44} compact />
          <div>
            <p className="font-display text-[11px] leading-relaxed text-[var(--ink)]">
              YAZID ATA // 2026
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              Yogyakarta, Indonesia (UTC+7) · Self-hosted Linux · Zero vibe code.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/projects"
            onClick={() => sfx("nav")}
            className="rpg-btn rpg-btn-gold px-3 py-2 text-[11px]"
          >
            <PixelIcon name="folder" size={14} />
            <span>PROJECTS</span>
          </Link>
          <Link
            href="/lab"
            onClick={() => sfx("nav")}
            className="rpg-btn rpg-btn-emerald px-3 py-2 text-[11px]"
          >
            <PixelIcon name="zap" size={14} />
            <span>LAB</span>
          </Link>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="rpg-btn rpg-btn-slate px-3 py-2 text-[11px]"
          >
            <PixelIcon name="github" size={14} />
            <span>GITHUB</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="rpg-btn rpg-btn-cyan px-3 py-2 text-[11px]"
          >
            <PixelIcon name="linkedin" size={14} />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
