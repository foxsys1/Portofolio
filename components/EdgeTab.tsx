export default function EdgeTab() {
  return (
    <a
      href="#contact"
      aria-label="Open to work, jump to contact section"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 border border-r-0 border-[#F6EFE4]/20 bg-[#191412] px-2.5 py-4 text-[#F6EFE4] transition-colors duration-[420ms] hover:border-[#BD383F] hover:bg-[#241D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D58E1A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6EFE4] min-[1400px]:flex"
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[#BD383F]"
      />
      <span
        className="whitespace-nowrap font-mono text-[11px] uppercase leading-none tracking-[0.14em]"
        style={{ writingMode: "vertical-rl" }}
      >
        OPEN TO WORK
      </span>
    </a>
  );
}
