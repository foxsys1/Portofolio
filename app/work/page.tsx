import { Suspense } from "react";
import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import WorkCatalog from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Forged Works",
  description:
    "Paginated engineering case studies: self-hosted autonomous AI agents, 20 GB Lichess chess ML prediction, and UGM campus platforms.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-12">
        <header className="max-w-[66ch]">
          <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
            Chapter I · Forged Works
          </span>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
            Systems built to run unattended and hold up under audit.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            Every build here began with a concrete bottleneck—from LLM provider quotas running dry mid-task to avoiding temporal leakage across 20 GB of chess games. Browse two works per page or filter by discipline.
          </p>
        </header>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="h-80 animate-pulse rounded-3xl bg-[var(--surface-paper)]" />
                <div className="h-80 animate-pulse rounded-3xl bg-[var(--surface-paper)]" />
              </div>
            }
          >
            <WorkCatalog />
          </Suspense>
        </div>
      </div>
    </PageTransition>
  );
}
