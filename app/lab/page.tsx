import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";

export const metadata: Metadata = {
  title: "Engineering Lab",
  description:
    "Interactive dual-node BGP LLM failover simulator, CRT architecture diagrams, and leak-free ML benchmark audits.",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
        <header className="pixel-box p-5 sm:p-6">
          <p className="font-pixel-ui text-xs text-[var(--accent)]">
            {"// LAB :: ARCHITECTURE & BENCHMARKS"}
          </p>
          <h1 className="font-pixel-display mt-3 text-[clamp(1.1rem,2.2vw,1.65rem)] leading-[1.6] text-[var(--ink)]">
            HOMELAB &amp; ML AUDIT WORKSTATION
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-muted)]">
            Simulate 429 rate-limit spikes across my $0 BGP LLM mesh, inspect the leak-free ML
            pipeline topology, and compare engineered models against zero-ML baselines.
          </p>
        </header>

        <MeshFailoverSim />

        {/* ML Pipeline CRT Diagram Frame */}
        <section className="pixel-box p-4 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-pixel-ui text-xs text-[var(--accent)]">
              {"// VERIFICATION TOPOLOGY: ML-PIPELINE-CRT.SVG"}
            </p>
            <span className="font-pixel-term text-lg text-[var(--gold)]">
              CHRONOLOGICAL SPLIT + IN-FOLD ENCODING
            </span>
          </div>
          <div className="pixel-box-dark overflow-x-auto p-3">
            <img
              src="/diagrams/ml-pipeline-crt.svg"
              alt="CRT architecture diagram of the leak-free ML benchmark pipeline from 20 GB Lichess PGN streaming ingest through chronological hold-out split and zero-ML baseline audit"
              className="h-auto w-full min-w-[640px]"
            />
          </div>
        </section>

        <MlBenchmarkBench />
      </div>
    </PageTransition>
  );
}
