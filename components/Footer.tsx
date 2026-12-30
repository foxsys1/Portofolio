"use client";

import { IDENTITY } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-kraft-matte-200 bg-kraft-matte-50">
      <hr className="w-full border-kraft-matte-300 opacity-60" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <img
            src="/assets/brand-mark.svg"
            width={32}
            height={32}
            alt="Yazid Ata brand mark"
            className="h-8 w-8"
          />
          <div className="leading-none text-left sm:text-left">
            <p className="font-satoshi text-sm font-semibold text-ink-antique">
              © 2026 Yazid Ata · Yogyakarta (UTC+7)
            </p>
            <p className="font-body-mono text-xs text-ink-muted uppercase tracking-widest">
              Self-hosted on Linux · Zero cloud lock-in
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-kraft-md border border-kraft-matte-300 bg-papyrus-day text-satoshi text-xs font-semibold text-ink-antique hover:border-terracotta-8 hover:text-terracotta-8 hover:bg-kraft-matte-50 transition-colors"
            aria-label="GitHub profile"
          >
            <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07-3.868 14.88-3.868 14.88-2.027 9.12.424 7.89.424 7.89a4.04 4.04 0 011.13-2.312c.494-1.118 1.76-1.584 1.76-1.584a1.46 1.46 0 012.124.492c1.118 1.646 2.868 1.195 3.304.9c-.182-.736-1.435-1.12-2.193-1.12-1.923-.11-1.678 1.13-1.678 1.13a2.14 2.14 0 01.527 2.125c1.219 1.582 2.949 1.165 2.949 1.165a2.72 2.72 0 012.491-.512c1.221.794 1.71 1.849 1.71 1.849a2.36 2.36 0 01.702 1.362c.503.445.848 1.062.848 1.762 0 .219-.025.428-.045.645a2.26 2.26 0 01-1.632 1.177c-.951.563-2.363.906-3.969.945-.014.207-.047.407-.047.621 0 1.156.765 2.05 1.83 2.055.87.004 1.747-.184 2.535-.652.935-.676 1.485-1.625 1.485-2.604 0-.58-.127-1.13-.332-1.595.394-.225.659-.634.659-1.126 0-.784-.221-1.475-.785-2.076-.202-.153-.761-.546-.985-.842-.758-.126-1.44-.394-1.79-.84-.048-.196-.12-.66-.077-1.049-.687-1.02-.604-2.389-.604-3.143 0-.774.33-1.418.97-1.928.258-.259.622-.548 1.07-.735C9.764 6.09 10.22 6 12 6c1.78 0 2.234.09 2.687.219.728.196 1.182.523 1.406 1.029.438.997.318 2.148-.221 3.56-.542 1.39-1.466 2.34-2.588 2.795-.122.045-.235.08-.346.129a.78.78 0 01-.472.07c-.228 0-.468-.058-.69-.175a.62.62 0 01-.23-.22c-.024-.1-.02-.2-.002-.347.03-.193.118-.39.238-.535a7.1 7.1 0 00.567-.897c-.439.14-.897.225-1.371.29-.356.045-.712.053-1.078.072-.495.025-.992.041-1.495.041-.502 0-1.002-.017-1.497-.042-.366-.019-.723-.028-1.079-.073-.475-.065-.933-.15-1.372-.29-.195.302-.391.626.567.898.12.146.209.343.238.536a.62.62 0 01-.23.22c-.222.117-.462.175-.69.175a.78.78 0 01-.472-.07c-.111-.048-.225-.084-.346-.129-1.123-.456-2.047-1.406-2.588-2.795-.54-1.412-.66-2.563-.221-3.56.224-.506.678-.832 1.406-1.029.453-.13.908-.219 2.687-.219 1.78 0 2.234.09 2.687.219.728.196 1.182.523 1.406 1.029.438.997.318 2.148-.221 3.56"/></svg>
            <span className="font-body-mono">GitHub</span>
          </a>
          <a
            href={IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-kraft-md border border-kraft-matte-300 bg-papyrus-day text-satoshi text-xs font-semibold text-ink-antique hover:border-terracotta-8 hover:text-terracotta-8 hover:bg-kraft-matte-50 transition-colors"
            aria-label="LinkedIn profile"
          >
            <svg className="w-4 h-4" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.063 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.063-2.064 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.272v-20.542C24 .774 23.2 0 22.225 0z"/></svg>
            <span className="font-body-mono">LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
