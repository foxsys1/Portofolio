"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CHIPTUNE_TRACKS,
  playChiptuneNote,
} from "@/lib/zzfx";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const EQ_HEIGHTS = [0.45, 0.8, 0.6, 1.0, 0.72, 0.9, 0.52, 0.76];

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function ChiptuneSynthDeck() {
  const { muted, toggleMuted, sfx } = useTheme();
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [step, setStep] = useState(0);

  const track = CHIPTUNE_TRACKS[trackIndex] ?? CHIPTUNE_TRACKS[0];
  const stepMs = Math.round((60 / track.bpm / 2) * 1000);
  const totalSteps = track.melody.length;
  const elapsedSec = (step * stepMs) / 1000;
  const durationSec = (totalSteps * stepMs) / 1000;
  const pct = totalSteps > 0 ? Math.min(100, Math.round(((step + (playing ? 1 : 0)) / totalSteps) * 100)) : 0;

  const advanceTrack = useCallback(
    (delta: number) => {
      setTrackIndex((prev) => (prev + delta + CHIPTUNE_TRACKS.length) % CHIPTUNE_TRACKS.length);
      setStep(0);
      sfx("click");
    },
    [sfx]
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((prev) => {
        const next = prev + 1;
        if (next >= totalSteps) {
          if (repeat) return 0;
          setPlaying(false);
          return 0;
        }
        if (!muted) {
          const leadNote = track.melody[next];
          const bassNote = track.bass[next];
          if (leadNote > 0) {
            playChiptuneNote(leadNote, track.leadWave, (stepMs / 1000) * 0.9, 0.075);
          }
          if (bassNote > 0 && next % 2 === 0) {
            playChiptuneNote(bassNote, track.bassWave, (stepMs / 1000) * 1.6, 0.06);
          }
        }
        return next;
      });
    }, stepMs);

    return () => window.clearInterval(id);
  }, [playing, stepMs, totalSteps, repeat, muted, track]);

  const handleTogglePlay = () => {
    if (!playing) {
      setPlaying(true);
      if (!muted) {
        const leadNote = track.melody[step] || track.melody[0];
        if (leadNote > 0) {
          playChiptuneNote(leadNote, track.leadWave, (stepMs / 1000) * 0.9, 0.075);
        }
      }
    } else {
      setPlaying(false);
      sfx("click");
    }
  };

  return (
    <section
      aria-label="Interactive ZzFX chiptune and homelab deck"
      className="border-[3px] border-[var(--border)] bg-[#50E3C2] p-4 text-[#101010] shadow-[6px_6px_0_var(--shadow-color)]"
    >
      {/* Top Row: Label + Track Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
          <PixelIcon name="music" size={14} />
          <span>NOW PLAYING:</span>
        </span>

        <select
          aria-label="Select chiptune synth track"
          value={track.id}
          onChange={(e) => {
            const idx = CHIPTUNE_TRACKS.findIndex((t) => t.id === e.target.value);
            if (idx >= 0) {
              setTrackIndex(idx);
              setStep(0);
              sfx("toggle");
            }
          }}
          className="border-2 border-[#101010] bg-[#FFFEFA] px-2.5 py-1 text-xs font-bold text-[#101010] uppercase shadow-[3px_3px_0_#101010]"
        >
          {CHIPTUNE_TRACKS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      {/* Middle Row: Mascot + EQ + Metadata + Transport */}
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border-[3px] border-[#101010] bg-[#FFFBE4] shadow-[3px_3px_0_#101010]">
            <img
              src="/assets/pixel-pop/mascot-alfred.png"
              width={48}
              height={48}
              alt="Alfred pixel mascot"
              className="pixelated h-11 w-11"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate font-bold tracking-tight text-sm uppercase">
              {track.title}
            </p>
            <p className="mt-0.5 truncate text-[11px] font-bold text-[#101010]/80">
              {track.subtitle}
            </p>

            {/* 8 Animated Pixel EQ Bars */}
            <div
              aria-hidden="true"
              className="mt-2 flex h-4 items-end gap-1"
            >
              {EQ_HEIGHTS.map((base, idx) => (
                <span
                  key={idx}
                  className={`eq-bar inline-block w-2 border border-[#101010] bg-[#101010] ${
                    playing ? "eq-bar-active" : ""
                  }`}
                  style={{
                    height: `${Math.round(base * 100)}%`,
                    animationDelay: `${idx * 0.07}s`,
                  }}
                />
              ))}
              <span className="ml-2 text-[10px] font-bold uppercase">
                {playing ? `${track.bpm} BPM` : "MUTED UNTIL PLAY"}
              </span>
            </div>
          </div>
        </div>

        {/* Arcade Transport Buttons */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            title={muted ? "Sound: Muted" : "Sound: On"}
            className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              muted ? "bg-[#FF554D] text-white" : "bg-[#FFFEFA] text-[#101010]"
            }`}
          >
            <PixelIcon name={muted ? "volume-x" : "volume"} size={15} />
          </button>

          <button
            type="button"
            onClick={() => advanceTrack(-1)}
            aria-label="Previous track"
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] bg-[#FFFEFA] text-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <PixelIcon name="prev" size={14} />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={playing ? "Pause chiptune synth" : "Play chiptune synth"}
            aria-pressed={playing}
            className="inline-flex h-11 w-11 items-center justify-center border-[3px] border-[#101010] bg-[#FF79C6] text-[#101010] shadow-[4px_4px_0_#101010] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            <PixelIcon name={playing ? "pause" : "play"} size={18} />
          </button>

          <button
            type="button"
            onClick={() => advanceTrack(1)}
            aria-label="Next track"
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] bg-[#FFFEFA] text-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <PixelIcon name="forward" size={14} />
          </button>

          <button
            type="button"
            onClick={() => {
              setRepeat((r) => !r);
              sfx("toggle");
            }}
            aria-label={repeat ? "Disable loop" : "Enable loop"}
            aria-pressed={repeat}
            className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              repeat ? "bg-[#F8E71C] text-[#101010]" : "bg-[#FFFEFA] text-[#101010]"
            }`}
          >
            <PixelIcon name="repeat" size={14} />
          </button>
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div className="mt-4">
        <div
          className="h-3 w-full border-2 border-[#101010] bg-[#C8FFEE]"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#101010] transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold tabular-nums">
          <span>{formatClock(elapsedSec)}</span>
          <span className="hidden sm:inline">ZZFX 8-BIT // SILENT UNTIL CLICK</span>
          <span>{formatClock(durationSec)}</span>
        </div>
      </div>
    </section>
  );
}
