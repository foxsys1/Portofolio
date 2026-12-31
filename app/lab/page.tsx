import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";
import ArcadeSoundboard from "@/components/ArcadeSoundboard";
import PixelIcon from "@/components/PixelIcon";

export const metadata: Metadata = {
  title: "Interactive Lab",
  description:
    "Neo-brutalist interactive engineering lab: BGP $0 LLM mesh failover simulator, Lichess/Ames/Titanic hold-out benchmark bench, and pixel-art ZzFX arcade soundboard.",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="nb-box flex h-12 w-12 items-center justify-center bg-[#50E3C2] text-[#101010]">
              <PixelIcon name="zap" size={26} />
            </div>
            <h1 className="font-display flex flex-wrap items-center gap-3 text-xl leading-relaxed text-[var(--ink)] sm:text-3xl">
              <span>PIXEL</span>{" "}
              <span className="inline-block -rotate-2 border-4 border-[var(--border)] bg-[#50E3C2] px-3 py-1.5 text-[#101010] shadow-[5px_5px_0_var(--shadow-color)]">
                LAB
              </span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
            Interactive simulations of my real homelab failover mesh, tabular ML
            benchmarks with honest failures, and the ZzFX 8-bit synth powering this site.
          </p>
        </header>

        <MeshFailoverSim />
        <MlBenchmarkBench />
        <ArcadeSoundboard />
      </div>
    </PageTransition>
  );
}
