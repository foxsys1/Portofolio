"use client";

import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";
import { AlfredSentinelBadge } from "@/components/WanderingRpgCompanion";

const SECRET_READOUT = [
  { key: "EVENT", val: "CURIOUS_VISITOR_TRIGGERED_RAIN_CYCLE" },
  { key: "NODE_01", val: "laptopold (3.2 GiB RAM // 0% VIBECODE)" },
  { key: "NODE_02", val: "oldlaptop (3.3 GiB RAM // pgvector UP)" },
  { key: "CLOUD_BILL", val: "$0.00 / MO (90+ FREE ROUTES // 9 PROVIDERS)" },
  { key: "CHESS_LIFT", val: "+11.54% OVER PURE ELO (3,799 HOLD-OUT)" },
  { key: "VERDICT", val: "SHELTER SEALED. 23/23 GOSS GREEN." },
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050910]/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`rpg-frame-karma w-full max-w-xl overflow-hidden bg-[var(--surface-sheet)] ${
          glitching ? "boss-glitch" : ""
        }`}
      >
        {/* Rain World Hazard Stripe Header */}
        <div className="hazard-stripe flex items-center justify-between border-b-[3px] border-[#09101A] px-3 py-2">
          <div className="flex items-center gap-2 border-2 border-[#09101A] bg-[#C9243C] px-2.5 py-1 text-white">
            <img
              src="/assets/pixel-pop/sprite-skull.png"
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="pixelated h-4 w-4"
            />
            <span className="font-display text-[9px] leading-none sm:text-[10px]">
              RAIN CYCLE IMMINENT // BOSS ALERT 418
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close boss alert modal"
            className="rpg-btn rpg-btn-gold h-8 w-8"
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
                className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base"
              >
                ROOT@LAPTOPOLD: NICE TRY.
              </h2>
              <p className="mt-2 text-xs text-[var(--ink-muted)] sm:text-sm">
                You pressed the crimson button labeled DON&apos;T CLICK ME. Here is the
                secret homelab status readout: completely reversible, zero
                containers harmed.
              </p>
            </div>
          </div>

          {/* Shelter Huddle Notice */}
          <div className="rpg-chip mt-4 flex items-center gap-2 bg-[#3A161E] px-3 py-2 text-[11px] font-bold text-[#EEF4F6]">
            <PixelIcon name="shield" size={14} className="text-[#E6B83A]" />
            <span>
              SHELTER PROTOCOL ACTIVE: Slug-Byte huddled in cover.
            </span>
          </div>

          {/* Secret Homelab Readout */}
          <div className="rpg-frame-inset mt-4 bg-[#09101A] p-3.5 text-xs text-[#EEF4F6]">
            <p className="mb-2 flex items-center gap-2 font-bold text-[#3EB489]">
              <PixelIcon name="terminal" size={14} />
              <span>$ cat /etc/alfred/secret-easter-egg.json</span>
            </p>
            <dl className="space-y-1.5 font-mono text-[11px] sm:text-xs">
              {SECRET_READOUT.map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col gap-0.5 border-b border-[#4D5E66]/35 pb-1 last:border-b-0 sm:flex-row sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 font-bold text-[#E6B83A]">{row.key}:</dt>
                  <dd className="text-left text-[#EEF4F6] sm:text-right">{row.val}</dd>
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
              className={`rpg-btn px-3.5 py-2.5 text-xs ${
                glitching ? "rpg-btn-violet" : "rpg-btn-gold"
              }`}
            >
              <PixelIcon name="zap" size={15} />
              <span>{glitching ? "STOP GLITCH PULSE" : "TRIGGER GLITCH PULSE"}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="rpg-btn rpg-btn-emerald px-3.5 py-2.5 text-xs"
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
