import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import RelicChamberSection from "@/components/RelicChamberSection";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";
import ArcadeSoundboard from "@/components/ArcadeSoundboard";
import PixelIcon from "@/components/PixelIcon";

export const metadata: Metadata = {
  title: "Voxel & Pixel Lab",
  description:
    "Interactive Rain World engineering lab: 3D Froxel voxel relic forge, BGP $0 LLM mesh failover simulator, Lichess/Ames/Titanic hold-out benchmark bench, and animated sprite vault with ZzFX soundboard.",
};

export default function LabPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="rpg-box flex h-12 w-12 items-center justify-center border-[#09101A] bg-[#3EB489] text-[#09101A]">
              <PixelIcon name="zap" size={26} />
            </div>
            <h1 className="font-display flex flex-wrap items-center gap-3 text-xl leading-relaxed text-[var(--ink)] sm:text-3xl">
              <span>VOXEL &amp; PIXEL</span>{" "}
              <span className="inline-block -rotate-2 border-4 border-[#09101A] bg-[#3EB489] px-3 py-1.5 text-[#09101A] shadow-[5px_5px_0_var(--shadow-hard)]">
                LAB
              </span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
            Orbit Froxel 3D voxel relics rendered through Three.js, stress-test my
            $0 BGP failover mesh, inspect honest ML failures, and audition the animated
            sprites and ZzFX synth powering this site.
          </p>
        </header>

        <RelicChamberSection mode="forge" />
        <hr className="rpg-divider-chain" />
        <MeshFailoverSim />
        <MlBenchmarkBench />
        <ArcadeSoundboard />
      </div>
    </PageTransition>
  );
}
