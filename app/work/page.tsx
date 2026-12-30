import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import WorkCatalog from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Work & Quest Archive",
  description:
    "Four verified engineering case studies: dual-node AI homelab, 20 GB Lichess chess ML benchmark, Go/Gin REST APIs, and UGM campus platforms.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
        <header className="pixel-box p-5 sm:p-6">
          <p className="font-pixel-ui text-xs text-[var(--accent)]">
            {"// QUEST LOG 01-04 :: VERIFIED CASE STUDIES"}
          </p>
          <h1 className="font-pixel-display mt-3 text-[clamp(1.1rem,2.2vw,1.65rem)] leading-[1.6] text-[var(--ink)]">
            ENGINEERING WORK ARCHIVE
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-muted)]">
            Every entry includes the real hardware constraint, system architecture, verification
            method, and measured outcome: zero inflated benchmarks or placeholder copy.
          </p>
        </header>

        <WorkCatalog />
      </div>
    </PageTransition>
  );
}
