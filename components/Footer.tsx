"use client";

import Link from "next/link";
import { IDENTITY } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

export default function Footer() {
  const { sfx } = useTheme();

  return (
    <footer className="mx-auto mt-14 w-full max-w-6xl px-4 pb-8 sm:px-6">
      <div className="nb-card flex flex-col gap-5 bg-[var(--paper)] p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="nb-box flex h-12 w-12 shrink-0 items-center justify-center bg-[#F8E71C] p-1">
            <img
              src="/assets/pixel-pop/mascot-alfred.png"
              width={40}
              height={40}
              alt="Alfred pixel mascot"
              className="pixelated h-9 w-9"
            />
          </div>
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
            className="nb-btn bg-[#F8E71C] px-3 py-2 text-[11px] text-[#101010]"
          >
            <PixelIcon name="folder" size={14} />
            <span>PROJECTS</span>
          </Link>
          <Link
            href="/lab"
            onClick={() => sfx("nav")}
            className="nb-btn bg-[#50E3C2] px-3 py-2 text-[11px] text-[#101010]"
          >
            <PixelIcon name="zap" size={14} />
            <span>LAB</span>
          </Link>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="nb-btn bg-[#334155] px-3 py-2 text-[11px] text-white"
          >
            <PixelIcon name="github" size={14} />
            <span>GITHUB</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => sfx("click")}
            className="nb-btn bg-[#4A90E2] px-3 py-2 text-[11px] text-white"
          >
            <PixelIcon name="linkedin" size={14} />
            <span>LINKEDIN</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
