import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import PipelineVisualizer from "@/components/PipelineVisualizer";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";

export const metadata: Metadata = {
  title: "Pipeline & Oracle Lab",
  description:
    "Interactive 4-stage autonomous AI agent pipeline with 9Router multi-provider failover and audited ML benchmarks (Chess, Ames Housing, Titanic).",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-8 pb-8 sm:px-8 sm:pt-11">
        <header className="max-w-[66ch]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--accent-laurel)]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[var(--accent-bronze)]"
            />
            <span>Chapter II · Pipeline &amp; Oracle Lab</span>
          </div>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--ink-primary)]">
            Inside the Fates&apos; Thread &amp; the Oracle&apos;s Scale.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]">
            Inspect how autonomous agent tasks recover cleanly across LLM quota limits, then weigh three tabular machine learning studies against deterministic zero-ML baselines.
          </p>
        </header>

        {/* Workbench 1: Overflow-Proof Pipeline Visualizer */}
        <section aria-labelledby="pipeline-heading" className="mt-10">
          <div className="mb-5">
            <span className="text-[13px] font-semibold text-[var(--accent-terracotta)]">
              Part 1 · Autonomous Routing
            </span>
            <h2
              id="pipeline-heading"
              className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Four-stage agent orchestration with quota failover
            </h2>
          </div>

          <PipelineVisualizer />
        </section>

        {/* Workbench 2: Stepped ML Benchmark Ledger */}
        <section aria-labelledby="oracle-heading" className="mt-16">
          <div className="mb-5">
            <span className="text-[13px] font-semibold text-[var(--accent-bronze)]">
              Part 2 · Audited Benchmarks
            </span>
            <h2
              id="oracle-heading"
              className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
            >
              Leak-free experiments &amp; honest failure logs
            </h2>
          </div>

          <MlBenchmarkBench />
        </section>
      </div>
    </PageTransition>
  );
}
