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
import MeanderFrieze from "@/components/svg/MeanderFrieze";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F6EFE4] text-[#191412]">
      {/* Global single feTurbulence papyrus grain overlay */}
      <GrainOverlay />

      {/* Fixed right-edge availability tab (min-width: 1400px outer margin only) */}
      <EdgeTab />

      {/* Band 1: Full-bleed sand utility marquee */}
      <UtilityMarquee />

      {/* Band 2: Parchment editorial header */}
      <Header />

      <main className="relative overflow-x-clip">
        {/* Band 3: Asymmetric 12-col Hero with Doric pediment plate & laurel metrics */}
        <Hero />

        {/* Seam 1: Greek key meander frieze on parchment */}
        <MeanderFrieze variant="parchment-band" />

        {/* Band 4: Sticky Roman numeral chapter rail (I to VI) */}
        <IndexRail />

        {/* Band 5: Chapter I Flagship Work steles */}
        <WorkSection />

        {/* Seam 2: Parchment into obsidian meander frieze */}
        <MeanderFrieze variant="parchment-to-obsidian" />

        {/* Band 6: Chapter II Obsidian Fates Thread Pipeline */}
        <PipelineBand />

        {/* Seam 3: Obsidian back to parchment meander frieze */}
        <MeanderFrieze variant="obsidian-to-parchment" />

        {/* Band 7: Chapter III Oracle ML Lab & benchmark ledgers */}
        <MlLabSection />

        {/* Band 8: Chapter IV Education Tablet & 5-entry chronicle */}
        <ExperienceSection />

        {/* Band 9: Chapter V Toolkit with 21 local monochrome icons */}
        <ToolkitSection />

        {/* Seam 4: Parchment into obsidian meander frieze */}
        <MeanderFrieze variant="parchment-to-obsidian" />

        {/* Band 10: Chapter VI Obsidian Contact & Colophon */}
        <ContactFooter />
      </main>
    </div>
  );
}
