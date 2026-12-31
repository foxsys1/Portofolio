"use client";

import { IDENTITY } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mx-auto mt-6 w-full max-w-6xl px-4 pb-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--border-muted)]/50 pt-4 text-[11px] text-[var(--text-muted)]">
        <span>YAZID ATA · YOGYAKARTA (UTC+7)</span>
        <div className="flex items-center gap-4">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            GITHUB
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)]"
          >
            LINKEDIN
          </a>
        </div>
      </div>
    </footer>
  );
}
