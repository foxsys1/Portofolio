"use client";

import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const SECRET_READOUT = [
  { key: "EVENT", val: "CURIOUS_VISITOR_CLICKED_RED_BUTTON" },
  { key: "NODE_01", val: "laptopold (3.2 GiB RAM // 0% VIBECODE)" },
  { key: "NODE_02", val: "oldlaptop (3.3 GiB RAM // pgvector UP)" },
  { key: "CLOUD_BILL", val: "$0.00 / MO (90+ FREE ROUTES // 9 PROVIDERS)" },
  { key: "CHESS_LIFT", val: "+11.54% OVER PURE ELO (3,799 HOLD-OUT)" },
  { key: "VERDICT", val: "RELAX. NOTHING BROKE. 23/23 GOSS GREEN." },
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`nb-sheet w-full max-w-xl overflow-hidden bg-[var(--paper)] ${
          glitching ? "boss-glitch" : ""
        }`}
      >
        {/* Hazard Stripe Title Bar */}
        <div className="hazard-stripe flex items-center justify-between border-b-4 border-[var(--border)] px-3 py-2">
          <div className="flex items-center gap-2 border-2 border-[#101010] bg-[#FF554D] px-2.5 py-1 text-white">
            <img
              src="/assets/pixel-pop/sprite-skull.png"
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="pixelated h-4 w-4"
            />
            <span className="font-display text-[10px] leading-none sm:text-[11px]">
              BOSS ALERT // 418
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close boss alert modal"
            className="nb-btn h-8 w-8 bg-[#FFFBE4] text-[#101010]"
          >
            <PixelIcon name="close" size={16} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="nb-box flex h-20 w-20 shrink-0 items-center justify-center bg-[#F8E71C] p-2">
              <img
                src="/assets/pixel-pop/mascot-alfred.png"
                width={64}
                height={64}
                alt="Alfred pixel mascot"
                className="pixelated h-16 w-16"
              />
            </div>
            <div>
              <h2
                id="boss-modal-title"
                className="font-display text-sm leading-relaxed text-[var(--ink)] sm:text-base"
              >
                ROOT@LAPTOPOLD: NICE TRY.
              </h2>
              <p className="mt-2 text-xs text-[var(--ink-muted)] sm:text-sm">
                You pressed the big coral button labeled DON&apos;T CLICK ME. Here is the
                secret homelab status readout anyway: completely reversible, zero
                containers harmed.
              </p>
            </div>
          </div>

          {/* Secret Homelab Readout */}
          <div className="nb-box mt-5 bg-[#101010] p-3.5 text-xs text-[#F4F4F0]">
            <p className="mb-2 flex items-center gap-2 font-bold text-[#50E3C2]">
              <PixelIcon name="terminal" size={14} />
              <span>$ cat /etc/alfred/secret-easter-egg.json</span>
            </p>
            <dl className="space-y-1.5 font-mono text-[11px] sm:text-xs">
              {SECRET_READOUT.map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col gap-0.5 border-b border-white/10 pb-1 last:border-b-0 sm:flex-row sm:justify-between sm:gap-4"
                >
                  <dt className="shrink-0 font-bold text-[#F8E71C]">{row.key}:</dt>
                  <dd className="text-left text-[#F4F4F0] sm:text-right">{row.val}</dd>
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
              className={`nb-btn px-3.5 py-2.5 text-xs ${
                glitching
                  ? "bg-[#FF79C6] text-[#101010]"
                  : "bg-[#F8E71C] text-[#101010]"
              }`}
            >
              <PixelIcon name="zap" size={15} />
              <span>{glitching ? "STOP GLITCH PULSE" : "TRIGGER GLITCH PULSE"}</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="nb-btn bg-[#50E3C2] px-3.5 py-2.5 text-xs text-[#101010]"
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
