"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import RelicChamberSection from "@/components/RelicChamberSection";
import MeshFailoverSim from "@/components/MeshFailoverSim";
import MlBenchmarkBench from "@/components/MlBenchmarkBench";

type LabTab = "models" | "mesh" | "ml";

const LAB_TABS: {
  id: LabTab;
  label: string;
  icon: "cpu" | "terminal" | "chart";
}[] = [
  { id: "models", label: "3D MODELS", icon: "cpu" },
  { id: "mesh", label: "MESH SIMULATOR", icon: "terminal" },
  { id: "ml", label: "ML BENCHMARKS", icon: "chart" },
];

function parseLabHash(hash: string): LabTab {
  if (hash === "#mesh") return "mesh";
  if (hash === "#ml") return "ml";
  return "models";
}

export default function LabWorkbench() {
  const { sfx } = useTheme();
  const [activeTab, setActiveTab] = useState<LabTab>("models");

  useEffect(() => {
    const syncFromHash = () => {
      setActiveTab(parseLabHash(window.location.hash));
    };
    const rafId = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const selectTab = (tab: LabTab) => {
    setActiveTab(tab);
    sfx("toggle");
    const nextUrl =
      tab === "models"
        ? window.location.pathname
        : `${window.location.pathname}#${tab}`;
    window.history.replaceState(null, "", nextUrl);
  };

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Systems Lab workbench tabs"
        className="flex flex-wrap gap-2.5"
      >
        {LAB_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`lab-tab-${tab.id}`}
              aria-selected={active}
              aria-controls={`lab-panel-${tab.id}`}
              onClick={() => selectTab(tab.id)}
              className={`rw-btn px-3.5 py-2 text-xs ${
                active ? "rw-btn-active" : "rw-btn-stone"
              }`}
            >
              <PixelIcon name={tab.icon} size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`lab-panel-${activeTab}`}
        aria-labelledby={`lab-tab-${activeTab}`}
      >
        {activeTab === "models" && <RelicChamberSection mode="forge" />}
        {activeTab === "mesh" && <MeshFailoverSim />}
        {activeTab === "ml" && <MlBenchmarkBench />}
      </div>
    </div>
  );
}
