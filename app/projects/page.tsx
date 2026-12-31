import type { Metadata } from "next";
import PageTransition from "@/components/PageTransition";
import WorkCatalog from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Rain World pixel RPG catalog of Yazid Ata's verified engineering projects: Alfred dual-node AI homelab, Lichess 20 GB chess predictor, handwritten dune-api Go/Gin REST API, Ames/Titanic ML benchmarks, and UGM systems.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <WorkCatalog />
      </div>
    </PageTransition>
  );
}
