"use client";

import { useEffect, useState } from "react";
import { INDEX_SECTIONS } from "@/lib/data";

export default function IndexRail() {
  const [activeId, setActiveId] = useState<string>(INDEX_SECTIONS[0].sectionId);

  useEffect(() => {
    const elements = INDEX_SECTIONS.map((item) =>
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
      aria-label="Page section index"
      className="sticky top-0 z-30 border-y border-[#191613]/16 bg-[#F4EFE6]/95 backdrop-blur-sm"
    >
      {/* Desktop numbered editorial rail */}
      <div className="mx-auto hidden max-w-[1280px] items-center justify-between px-5 sm:px-8 md:flex lg:px-10">
        {INDEX_SECTIONS.map((section) => {
          const isActive = activeId === section.sectionId;
          return (
            <a
              key={section.sectionId}
              href={section.href}
              aria-current={isActive ? "location" : undefined}
              className={`group relative flex items-baseline gap-2.5 py-3.5 transition-colors duration-[420ms] ${
                isActive
                  ? "text-[#A85C33]"
                  : "text-[#433C34] hover:text-[#191613]"
              }`}
            >
              <span
                className={`font-serif text-base italic leading-none ${
                  isActive
                    ? "text-[#A85C33]"
                    : "text-[#6B6257] group-hover:text-[#A85C33]"
                }`}
              >
                {section.num}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
                {section.label}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#A85C33] transition-opacity duration-[420ms] ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          );
        })}
      </div>

      {/* Mobile horizontal scrollable chip strip */}
      <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto px-5 py-2.5 md:hidden">
        {INDEX_SECTIONS.map((section) => {
          const isActive = activeId === section.sectionId;
          return (
            <a
              key={section.sectionId}
              href={section.href}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex shrink-0 items-baseline gap-1.5 rounded-full border px-3.5 py-1.5 transition-colors ${
                isActive
                  ? "border-[#A85C33] bg-[#A85C33] text-[#FBF7F0]"
                  : "border-[#191613]/18 bg-[#FBF7F0] text-[#433C34]"
              }`}
            >
              <span className="font-serif text-xs italic leading-none">
                {section.num}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                {section.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
