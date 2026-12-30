import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import WorkCatalog from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected AI systems, leak-free tabular ML benchmarks, Go/TypeScript REST APIs, and UGM campus platforms built by Yazid Ata.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
        <header className="max-w-[66ch]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Index · Engineering Work
          </span>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
            Case studies &amp; shipped systems.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Every project below is grounded in live infrastructure, verifiable hold-out metrics,
            or shipped production deploys—zero demo boilerplate.
          </p>
        </header>

        <div className="mt-8">
          <WorkCatalog />
        </div>
      </div>
    </PageTransition>
  );
}
