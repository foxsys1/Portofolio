"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { IDENTITY } from "@/lib/data";

function getNextChapter(pathname: string): { label: string; href: string } {
  if (pathname === "/") {
    return { label: "Chapter I: Forged Works", href: "/work" };
  }
  if (pathname.startsWith("/work")) {
    return { label: "Chapter II: Pipeline & Oracle Lab", href: "/lab" };
  }
  if (pathname.startsWith("/lab")) {
    return { label: "Chapter III: The Chronicle & Tools", href: "/journey" };
  }
  if (pathname.startsWith("/journey")) {
    return { label: "Epilogue: Commission the Forge", href: "/contact" };
  }
  return { label: "Return to Prologue", href: "/" };
}

export default function Footer() {
  const pathname = usePathname() || "/";
  const next = getNextChapter(pathname);

  return (
    <footer className="mt-16 border-t border-[var(--border-bark)] bg-[var(--surface-vellum)]/55">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--ink-secondary)]">
          <span className="font-bold text-[var(--ink-primary)]">
            {IDENTITY.shortName}
          </span>
          <span aria-hidden="true" className="text-[var(--ink-subtle)]">
            ·
          </span>
          <span>
            {IDENTITY.location} ({IDENTITY.timezone})
          </span>
          <span aria-hidden="true" className="text-[var(--ink-subtle)]">
            ·
          </span>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-bark-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
          >
            GitHub
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-bark-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${IDENTITY.email}`}
            className="font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-bark-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
          >
            Email
          </a>
        </div>

        <Link
          href={next.href}
          className="group inline-flex items-center gap-2 self-start rounded-[10px] border border-[var(--border-bark)] bg-[var(--surface-plaque)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-bark-strong)] hover:bg-[var(--surface-vellum)] sm:self-auto"
        >
          <span>{next.label}</span>
          <ArrowRight
            className="h-4 w-4 text-[var(--accent-terracotta)] transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </footer>
  );
}
