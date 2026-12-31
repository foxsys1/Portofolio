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
            <div className="rw-panel-recessed flex h-12 w-12 items-center justify-center text-[var(--accent-moss)]">
              <PixelIcon name="zap" size={26} />
            </div>
            <h1 className="font-monument hero-shadow-monument flex flex-wrap items-center gap-3 text-[clamp(2.8rem,5.5vw,4.4rem)] leading-[0.88] tracking-[0.04em] text-[var(--text-primary)]">
              <span>VOXEL &amp; PIXEL</span>
              <span className="text-[var(--accent-ochre)]">LAB</span>
            </h1>
          </div>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Orbit Froxel 3D voxel relics rendered through Three.js, stress-test my
            $0 BGP failover mesh, inspect honest ML failures, and audition the animated
            sprites and ZzFX synth powering this site.
          </p>
        </header>

        <hr className="rw-divider-pipe" />

        <RelicChamberSection mode="forge" />
        <hr className="rw-divider-pipe" />
        <MeshFailoverSim />
        <MlBenchmarkBench />
        <ArcadeSoundboard />
      </div>
    </PageTransition>
  );
}
