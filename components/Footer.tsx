"use client";

import Link from "next/link";
import { IDENTITY } from "@/lib/data";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";

export default function Footer() {
  const { setPaletteOpen, triggerSfx } = useCrt();

  return (
    <footer className="mt-16 bg-[var(--surface-2)]">
      <div className="pixel-divider" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/pixel/yazid-avatar.png"
            width={36}
            height={36}
            alt="Yazid Ata pixel mark"
            className="pixelated h-9 w-9 border-2 border-[var(--border-strong)] bg-[var(--bg)]"
          />
          <div>
            <p className="font-pixel-ui text-xs text-[var(--ink)]">
              © 2026 YAZID ATA // YOGYAKARTA (UTC+7)
            </p>
            <p className="font-pixel-term text-lg leading-tight text-[var(--ink-muted)]">
              BUILT ON SELF-HOSTED LINUX INFRASTRUCTURE · ZERO CLOUD LOCK-IN
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="pixel-btn !min-h-[40px] text-xs"
          >
            <PixelIcon name="terminal" size={16} />
            <span>[CTRL+K] TERMINAL</span>
          </button>

          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSfx("select")}
            className="pixel-btn !min-h-[40px] text-xs"
            aria-label="GitHub profile"
          >
            <PixelIcon name="github" size={16} />
            <span>GITHUB</span>
          </a>

          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => triggerSfx("select")}
            className="pixel-btn !min-h-[40px] text-xs"
            aria-label="LinkedIn profile"
          >
            <PixelIcon name="linkedin" size={16} />
            <span>LINKEDIN</span>
          </a>

          <Link
            href="/lab"
            onClick={() => triggerSfx("select")}
            className="pixel-btn !min-h-[40px] text-xs"
          >
            <PixelIcon name="shield" size={16} />
            <span>LAB</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
