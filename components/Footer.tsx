export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/emblem.svg"
            alt="Yazid Ata emblem"
            width={24}
            height={24}
            className="h-6 w-6 rounded border border-white/[0.1] object-cover"
          />
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#A1A1AA]">
            <span className="font-mono font-medium text-[#FAFAFA]">
              Muhammad Arifudin Yazid Ata
            </span>
            <span className="text-[#71717A]">·</span>
            <span className="font-mono text-[#71717A]">
              Yogyakarta, Indonesia (UTC+7)
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#71717A]">
          <a href="#work" className="transition-colors hover:text-[#FAFAFA]">
            Work
          </a>
          <a href="#experience" className="transition-colors hover:text-[#FAFAFA]">
            Experience
          </a>
          <a href="#ml-lab" className="transition-colors hover:text-[#FAFAFA]">
            ML Lab
          </a>
          <a
            href="https://github.com/foxsys1"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F59E0B]"
          >
            GitHub
          </a>
          <span className="text-[#52525B]">© 2026 Yazid Ata</span>
        </div>
      </div>
    </footer>
  );
}
