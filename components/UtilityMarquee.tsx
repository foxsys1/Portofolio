import { IDENTITY } from "@/lib/data";

export default function UtilityMarquee() {
  const items = IDENTITY.marqueeItems;

  return (
    <div
      aria-label="Workshop status and highlights ticker"
      className="relative w-full overflow-x-clip border-b border-[#191412]/16 bg-[#EAE0D0]"
    >
      {/* Mobile (<640px): single static line with high-contrast deep terracotta on sand */}
      <div className="mx-auto flex h-[32px] w-full max-w-[1240px] items-center px-5 sm:hidden">
        <p className="flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.06em] text-[#99262D]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#BD383F]"
          />
          <span>{items[0]}</span>
        </p>
      </div>

      {/* Tablet/Desktop (>=640px): continuous 36s marquee on recessed sand */}
      <div className="hidden h-[32px] w-full items-center overflow-x-clip sm:flex">
        <div className="animate-marquee flex w-max shrink-0 items-center">
          {[0, 1].map((trackIndex) => (
            <div
              key={trackIndex}
              aria-hidden={trackIndex === 1}
              className="flex shrink-0 items-center gap-6 pl-6 font-mono text-[11px] uppercase leading-[1.2] tracking-[0.11em] text-[#99262D]"
            >
              {items.map((item, idx) => (
                <span
                  key={`${trackIndex}-${item}`}
                  className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#8A5908]">
                    {idx % 2 === 0 ? "◆" : "·"}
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
