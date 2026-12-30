import type { Metadata } from "next";
import WorkCatalog from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Work & Quest Archive",
  description:
    "Four verified engineering case studies: dual-node AI homelab, 20 GB Lichess chess ML benchmark, Go/Gin REST APIs, and UGM campus platforms.",
};

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <header>
        <p className="font-satoshi text-xs text-terracotta tracking-tighter uppercase">{`// Quest Log 01-04 :: Verified Case Studies`}</p>
        <h1 className="mt-3 font-zodiak text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight text-ink">
          Engineering Work Archive
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Every entry includes the real hardware constraint, system architecture,
          verification method, and measured outcome: zero inflated benchmarks or
          placeholder copy.
        </p>
      </header>

      <WorkCatalog />
    </main>
  );
}
