"use client";

import Image from "next/image";

export function CraftsmanPortraitFrame() {
  return (
    <div className="kraft-mat">
      <div className="relative flex aspect-[4/3] w-full items-end justify-center overflow-hidden rounded-[12px] border border-[var(--border-bark)] bg-gradient-to-b from-[var(--surface-vellum)] to-[var(--surface-kraft)]">
        {/* Subtle Warm Sun Disk Behind Portrait (TED-Ed framing echo) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 h-36 w-36 rounded-full bg-[var(--accent-bronze-soft)] opacity-85"
        />
        <Image
          src="/assets/yazid-portrait.webp"
          alt="Cutout portrait of Yazid Ata"
          width={341}
          height={546}
          priority
          style={{ filter: "var(--shadow-paper-cut)" }}
          className="relative z-10 h-[94%] w-auto object-contain object-bottom"
        />
      </div>
    </div>
  );
}

export function CraftsmanMedallion() {
  return (
    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[var(--border-bark-strong)] bg-[var(--surface-kraft)] shadow-[var(--shadow-plaque)]">
      <Image
        src="/assets/yazid-medallion.webp"
        alt="Yazid Ata portrait medallion"
        width={128}
        height={128}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
