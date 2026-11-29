import { IDENTITY } from "@/lib/data";

export default function UtilityMarquee() {
  const items = IDENTITY.marqueeItems;

  return (
    <div
      aria-label="Status and highlights ticker"
      className="relative w-full overflow-hidden border-b border-[#191613]/14 bg-[#EAE3D6]"
    >
      {/* Mobile (<640px): single static, fully visible status line */}
      <div className="mx-auto flex h-[30px] max-w-[1280px] items-center px-5 sm:hidden">
        <p className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.06em] text-[#A85C33]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A85C33]"
          />
          <span>{items[0]}</span>
        </p>
      </div>

      {/* Tablet/Desktop (>=640px): masked ticker starting cleanly on a phrase boundary */}
      <div className="marquee-viewport hidden h-[30px] items-center overflow-hidden sm:flex">
        <div className="animate-marquee flex w-max shrink-0 items-center">
          {[0, 1].map((trackIndex) => (
            <div
              key={trackIndex}
              aria-hidden={trackIndex === 1}
              className="flex shrink-0 items-center gap-6 pl-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A85C33]"
            >
              {items.map((item, idx) => (
                <span
                  key={`${trackIndex}-${item}`}
                  className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#6B6257]">
                    {idx % 2 === 0 ? "+" : "·"}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
