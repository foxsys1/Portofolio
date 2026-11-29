export default function EdgeTab() {
  return (
    <a
      href="#contact"
      aria-label="Open to work, jump to contact section"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 border border-r-0 border-[#EDE6D8]/25 bg-[#17140F] px-2.5 py-4 text-[#EDE6D8] transition-colors duration-[420ms] hover:border-[#A85C33] hover:bg-[#211D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4EFE6] xl:flex"
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[#A85C33]"
      />
      <span
        className="whitespace-nowrap font-mono text-[11px] leading-none uppercase tracking-[0.16em]"
        style={{ writingMode: "vertical-rl" }}
      >
        OPEN TO WORK
      </span>
    </a>
  );
}
