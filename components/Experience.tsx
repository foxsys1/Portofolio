"use client";

import { motion } from "framer-motion";

interface ExperienceItem {
  period: string;
  org: string;
  role: string;
  tag: string;
  description: string;
  current?: boolean;
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "2025 – Present",
    org: "FindIT! UGM",
    role: "Frontend & Team Lead",
    tag: "Yogyakarta",
    description:
      "Ship the student services interface, own frontend code review.",
    current: true,
  },
  {
    period: "2025",
    org: "GDGOC UGM",
    role: "Study Case & API Contributor",
    tag: "Community",
    description:
      "Built KosCheck and e-commerce study case backend/frontend.",
  },
  {
    period: "2024 – 2025",
    org: "KPU KMTETI",
    role: "Head of Frontend",
    tag: "Faculty",
    description:
      "Election tooling for the faculty, from layout to deploy.",
  },
  {
    period: "2024",
    org: "DTETI Training",
    role: "Frontend Instructor",
    tag: "Teaching",
    description:
      "Taught a cohort frontend fundamentals and handed off the production repo.",
  },
  {
    period: "2023",
    org: "Pentas Tunggal",
    role: "Stage & Web",
    tag: "Project",
    description:
      "Production site and visual identity for a campus performance.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F59E0B]">
                02 / Experience &amp; Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
                Shipping with campus teams &amp; engineering cohorts.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Information Engineering @ Universitas Gadjah Mada (UGM). Leading
                frontend delivery, reviewing production PRs, and mentoring newer
                developers across Yogyakarta.
              </p>
            </div>
          </div>

          {/* Right Timeline List */}
          <div className="lg:col-span-8">
            <div className="relative border-l border-white/[0.08] pl-5 sm:pl-7">
              <div className="space-y-4">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.org}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.32,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="obsidian-card group relative rounded-xl p-4 sm:p-5"
                  >
                    {/* Timeline node marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-6 flex h-2.5 w-2.5 items-center justify-center rounded-full border sm:-left-[33px] ${
                        item.current
                          ? "border-[#10B981] bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.65)]"
                          : "border-white/25 bg-[#09090B] transition-colors group-hover:border-[#F59E0B] group-hover:bg-[#F59E0B]"
                      }`}
                    />

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#FAFAFA] transition-colors group-hover:text-[#F59E0B]">
                          {item.org}
                        </h3>
                        <span className="text-sm font-medium text-[#A1A1AA]">
                          — {item.role}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-xs text-[#71717A]">
                          {item.period}
                        </span>
                        <span className="rounded-md border border-white/[0.08] bg-[#16161C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA] transition-colors group-hover:border-[#F59E0B]/30 group-hover:text-[#FAFAFA]">
                          {item.tag}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
