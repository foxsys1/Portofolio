import Link from "next/link";
import { IDENTITY } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface-subtle)]">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/pixel/yazid-avatar.png"
            alt="Yazid pixel mark"
            width={24}
            height={24}
            className="pixelated h-6 w-6 rounded"
          />
          <span className="font-display font-semibold text-[var(--ink)]">{IDENTITY.shortName}</span>
          <span className="text-[var(--ink-subtle)]">·</span>
          <span className="font-mono text-xs text-[var(--ink-subtle)]">
            {IDENTITY.location} ({IDENTITY.timezone})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[var(--ink-muted)]">
          <a href={IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
            GitHub
          </a>
          <a href={IDENTITY.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)]">
            LinkedIn
          </a>
          <a href={`mailto:${IDENTITY.email}`} className="hover:text-[var(--ink)]">
            Email
          </a>
          <Link href="/lab" className="hover:text-[var(--ink)]">
            Lab &amp; Diagrams
          </Link>
        </div>
      </div>
    </footer>
  );
}
