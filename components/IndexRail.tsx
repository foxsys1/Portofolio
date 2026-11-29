"use client";

import { useEffect, useState } from "react";
import { CHAPTER_SECTIONS } from "@/lib/data";

export default function IndexRail() {
  const [activeId, setActiveId] = useState<string>(
    CHAPTER_SECTIONS[0].sectionId
  );

  useEffect(() => {
    const elements = CHAPTER_SECTIONS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter index"
      className="sticky top-0 z-30 border-b border-[#191412]/16 bg-[#F6EFE4]/95 backdrop-blur-sm"
    >
      {/* Desktop Roman Numeral Chapter Rail (I to VI) */}
      <div className="mx-auto hidden w-full max-w-[1240px] items-center justify-between px-5 sm:px-8 md:flex lg:px-10">
        {CHAPTER_SECTIONS.map((chapter) => {
          const isActive = activeId === chapter.sectionId;
          return (
            <a
              key={chapter.sectionId}
              href={chapter.href}
              aria-current={isActive ? "location" : undefined}
              className={`group relative flex items-baseline gap-2.5 py-3.5 transition-colors duration-[420ms] ${
                isActive
                  ? "text-[#BD383F]"
                  : "text-[#3B322C] hover:text-[#191412]"
              }`}
            >
              <span
                className={`font-display text-[15px] font-bold leading-none ${
                  isActive
                    ? "text-[#BD383F]"
                    : "text-[#8A5908] group-hover:text-[#BD383F]"
                }`}
              >
                {chapter.numeral}
              </span>
              <span className="font-mono text-[11px] uppercase leading-[1.4] tracking-[0.11em]">
                {chapter.label}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#191412] transition-opacity duration-[420ms] ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          );
        })}
      </div>

      {/* Mobile horizontal scrollable pill chips inside their own strip */}
      <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto px-5 py-2.5 md:hidden">
        {CHAPTER_SECTIONS.map((chapter) => {
          const isActive = activeId === chapter.sectionId;
          return (
            <a
              key={chapter.sectionId}
              href={chapter.href}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex shrink-0 items-baseline gap-1.5 rounded-full border px-3.5 py-1.5 transition-colors ${
                isActive
                  ? "border-[#BD383F] bg-[#BD383F] text-[#FBF7F0]"
                  : "border-[#191412]/20 bg-[#FBF7F0] text-[#3B322C]"
              }`}
            >
              <span className="font-display text-[12px] font-bold leading-none">
                {chapter.numeral}
              </span>
              <span className="font-mono text-[11px] uppercase leading-[1.2] tracking-[0.11em]">
                {chapter.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
