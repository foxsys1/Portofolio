"use client";

import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import { AlfredSentinelBadge } from "@/components/WanderingRpgCompanion";

const SECRET_READOUT = [
  { key: "EVENT", val: "CURIOUS_VISITOR_TRIGGERED_RAIN_CYCLE" },
  { key: "CONTROL_NODE", val: "Node A (3.2 GiB RAM // Control Plane)" },
  { key: "WORKER_NODE", val: "Node B (3.3 GiB RAM // Data & Workers)" },
  { key: "CLOUD_BILL", val: "$0.00 / MO (90+ FREE ROUTES // 9 PROVIDERS)" },
  { key: "CHESS_LIFT", val: "+11.54% OVER PURE ELO (3,799 HOLD-OUT)" },
  { key: "VERDICT", val: "SHELTER SEALED. ALL HEALTH PROBES GREEN." },
];

export default function BossAlertModal() {
  const { bossModalOpen, closeBossModal, sfx } = useTheme();
  const [glitching, setGlitching] = useState(false);

  if (!bossModalOpen) return null;

  const handleClose = () => {
    setGlitching(false);
    closeBossModal();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="boss-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/85 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`rw-panel-karma w-full max-w-xl overflow-hidden ${
          glitching ? "boss-glitch" : ""
        }`}
      >
        {/* Ochre Hazard Strip Header */}
        <div className="rw-hazard-strip flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2 border-2 border-[#0A0B0D] bg-[#A65D4B] px-2.5 py-1 text-white">
            <img
              src="/assets/pixel-pop/sprite-skull.png"
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="pixelated h-4 w-4"
            />
            <span className="font-rpg text-[11px] font-bold leading-none tracking-wider uppercase">
              RAIN CYCLE IMMINENT {"//"} BOSS ALERT 418
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close boss alert modal"
            className="rw-btn rw-btn-stone h-8 w-8"
          >
            <PixelIcon name="close" size={16} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <AlfredSentinelBadge size={64} compact />
            <div>
              <h2
                id="boss-modal-title"
                className="font-display text-2xl leading-none text-[var(--text-primary)] sm:text-3xl"
              >
                SHELTER LOCKDOWN: NICE TRY.
              </h2>
              <p className="mt-2 text-xs text-[var(--text-secondary)] sm:text-sm">
                You pressed the rust button labeled DON&apos;T CLICK ME. Here is the
                secret homelab status readout: completely reversible, zero
                containers harmed.
              </p>
            </div>
          </div>

          {/* Shelter Huddle Notice */}
          <div className="mt-4 flex items-center gap-2 border-2 border-[var(--accent-rust)] bg-[#1C1212] px-3 py-2 text-[11px] font-bold text-[#EAE6DF]">
            <PixelIcon name="shield" size={14} className="text-[#B8965A]" />
            <span>SHELTER PROTOCOL ACTIVE: Slug-Byte huddled in cover.</span>
          </div>

          {/* Secret Homelab Readout */}
          <div className="rw-panel-recessed mt-4 bg-[#0E1014] p-3.5 text-xs text-[#EAE6DF]">
            <p className="mb-2 flex items-center gap-2 font-bold text-[#6F8776]">
              <PixelIcon name="terminal" size={14} />
              <span>$ ./shelter-status --check</span>
            </p>
            <dl className="space-y-1.5 text-[11px] sm:text-xs">
              {SECRET_READOUT.map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col gap-0.5 border-b border-[#4B4653]/50 pb-1 last:border-b-0 sm:flex-row sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 font-bold text-[#B8965A]">{row.key}:</dt>
                  <dd className="text-left text-[#EAE6DF] sm:text-right">{row.val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setGlitching((prev) => !prev);
                sfx("glitch");
              }}
              className={`rw-btn px-3.5 py-2 text-xs ${
                glitching ? "rw-btn-active" : "rw-btn-rust"
              }`}
            >
              <PixelIcon name="zap" size={15} />
              <span>{glitching ? "STOP GLITCH PULSE" : "TRIGGER GLITCH PULSE"}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="rw-btn rw-btn-moss px-3.5 py-2 text-xs"
            >
              <PixelIcon name="check" size={15} />
              <span>ABORT &amp; RESTORE PEACE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
