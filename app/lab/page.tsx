import type { Metadata } from "next";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";

export const metadata: Metadata = {
  title: "Engineering Lab",
  description:
    "Dual-node AI homelab: mesh failover simulator and ML benchmark bench. Reproducible, low-RAM experiments.",
};

export default function LabPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Lab Bench :: Reproducible Experiments`}</p>
        <h1 className="mt-3 font-zodiak text-[clamp(1.1rem,2vw,1.5rem)] leading-tight text-ink">
          Engineering Lab
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Low-RAM, reproducible experiments: a dual-node AI homelab mesh failover
          simulator and an ML benchmark bench. Code-verified, not vibe-coded.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2" data-equal-row="lab-grid">
        <MeshFailoverSim />
        <MlBenchmarkBench />
      </div>
    </main>
  );
}
