import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";

export const metadata: Metadata = {
  title: "Engineering Lab",
  description:
    "Interactive BGP LLM failover architecture, D2 system diagrams, and leak-free ML benchmark verification ledger.",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-[1160px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12">
        <header className="max-w-[68ch]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--sage)]">
            Engineering Lab · Architecture &amp; Benchmarks
          </span>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
            Nothing works until verified.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Inspect the dual-node homelab architecture powering my autonomous workflows, simulate
            how $0 multi-provider routing handles 429 quota spikes, and review every ML experiment
            alongside its deterministic baseline and failure logs.
          </p>
        </header>

        <section className="mt-9">
          <MeshFailoverSim showDiagram={true} />
        </section>

        <section className="mt-12 space-y-6">
          <div className="studio-card overflow-hidden p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-subtle)]">
                Chronological Validation Pipeline · D2 SVG
              </span>
              <span className="rounded-md bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--gold)]">
                Zero Future Leakage
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3">
              <img
                src="/diagrams/ml-pipeline-dark.svg"
                alt="Chronological ML validation pipeline diagram"
                className="d2-dark mx-auto h-auto w-full min-w-[600px] max-w-[920px]"
              />
              <img
                src="/diagrams/ml-pipeline-light.svg"
                alt="Chronological ML validation pipeline diagram"
                className="d2-light mx-auto h-auto w-full min-w-[600px] max-w-[920px]"
              />
            </div>
          </div>

          <MlBenchmarkBench />
        </section>
      </div>
    </PageTransition>
  );
}
