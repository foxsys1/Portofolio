import UtilityMarquee from "@/components/UtilityMarquee";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndexRail from "@/components/IndexRail";
import WorkSection from "@/components/WorkSection";
import PipelineBand from "@/components/PipelineBand";
import MlLabSection from "@/components/MlLabSection";
import ExperienceSection from "@/components/ExperienceSection";
import ToolkitSection from "@/components/ToolkitSection";
import ContactFooter from "@/components/ContactFooter";
import EdgeTab from "@/components/EdgeTab";
import GrainOverlay from "@/components/svg/GrainOverlay";
import WaveDivider from "@/components/svg/WaveDivider";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#191613]">
      {/* Global tactile paper grain (single feTurbulence filter across page) */}
      <GrainOverlay />

      {/* Fixed vertical right-edge availability tab (xl+) */}
      <EdgeTab />

      {/* Band 1: Full-bleed utility ticker */}
      <UtilityMarquee />

      {/* Band 2: Borderless warm editorial header */}
      <Header />

      <main className="relative overflow-x-clip">
        {/* Band 3: Asymmetric editorial hero + dashed desk plate card */}
        <Hero />

        {/* Seam 1: Hero horizon wave */}
        <WaveDivider variant="hero-horizon" />

        {/* Band 4: Sticky numbered editorial index rail */}
        <IndexRail />

        {/* Band 5: Flagship Work sharp 0px-radius bento */}
        <WorkSection />

        {/* Seam 2: Light paper into dark instrument pipeline band */}
        <WaveDivider variant="light-to-dark" />

        {/* Band 6: Single dark instrument band above footer */}
        <PipelineBand />

        {/* Seam 3: Dark instrument back to warm paper */}
        <WaveDivider variant="dark-to-light" flip />

        {/* Band 7: ML Lab case-study rows */}
        <MlLabSection />

        {/* Band 8: Experience numbered editorial list */}
        <ExperienceSection />

        {/* Band 9: Toolkit warm pastel pill grid */}
        <ToolkitSection />

        {/* Seam 4: Warm paper into dark contact footer */}
        <WaveDivider variant="light-to-dark" flip />

        {/* Band 10: Dark instrument contact + integrated footer */}
        <ContactFooter />
      </main>
    </div>
  );
}
