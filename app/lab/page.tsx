import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import RelicChamberSection from "@/components/RelicChamberSection";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";
import PixelIcon from "@/components/PixelIcon";

export const metadata: Metadata = {
  title: "Systems Lab",
  description:
    "Interactive engineering lab by Yazid Ata: inspect interactive 3D project models, test multi-provider $0 failover routing, and explore chronological ML benchmarks.",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="rw-panel-recessed flex h-12 w-12 items-center justify-center text-[var(--accent-moss)]">
              <PixelIcon name="zap" size={26} />
            </div>
            <h1 className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[0.88] tracking-[0.04em] text-[var(--text-primary)]">
              <span>SYSTEMS</span>
              <span className="text-[var(--accent-ochre)]">LAB</span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Inspect interactive project models, test multi-provider $0 failover
            routing, and explore chronological ML benchmarks.
          </p>
        </header>

        <hr className="rw-divider-pipe" />

        <RelicChamberSection mode="forge" />
        <hr className="rw-divider-pipe" />
        <MeshFailoverSim />
        <MlBenchmarkBench />
      </div>
    </PageTransition>
  );
}
