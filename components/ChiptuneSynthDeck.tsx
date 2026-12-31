"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  DECK_TRACKS,
  playChiptuneNote,
  type AudioDeckTrack,
  type ChiptuneDeckTrack,
  type DeckTrack,
} from "@/lib/zzfx";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const EQ_HEIGHTS = [0.45, 0.8, 0.6, 1.0, 0.72, 0.9, 0.52, 0.76];

function formatClock(sec: number): string {
  if (!Number.isFinite(sec)) return "0:00";
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function getInitialOffset(track: DeckTrack): number {
  return track.kind === "audio" ? track.startOffsetSec : 0;
}

function getInitialDuration(track: DeckTrack): number {
  if (track.kind === "audio") return track.durationSec;
  const stepMs = Math.round((60 / track.bpm / 2) * 1000);
  return (track.melody.length * stepMs) / 1000;
}

export default function ChiptuneSynthDeck() {
  const { muted, toggleMuted, sfx } = useTheme();
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [step, setStep] = useState(0);

  const initialTrack = DECK_TRACKS[0];
  const [audioTime, setAudioTime] = useState(() =>
    getInitialOffset(initialTrack)
  );
  const [audioDuration, setAudioDuration] = useState(() =>
    getInitialDuration(initialTrack)
  );
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentAudioUrlRef = useRef<string | null>(null);
  const pendingSeekRef = useRef<number | null>(
    initialTrack.kind === "audio" ? initialTrack.startOffsetSec : null
  );
  const userScrubbedEarlierRef = useRef(false);
  const stepRef = useRef(0);

  const track = DECK_TRACKS[trackIndex] ?? DECK_TRACKS[0];
  const isAudio = track.kind === "audio";

  const stepMs = !isAudio ? Math.round((60 / track.bpm / 2) * 1000) : 250;
  const totalSteps = !isAudio ? track.melody.length : 1;

  const durationSec = isAudio
    ? audioDuration > 0
      ? audioDuration
      : track.durationSec
    : (totalSteps * stepMs) / 1000;
  const elapsedSec = isAudio
    ? Math.min(durationSec, Math.max(0, audioTime))
    : (step * stepMs) / 1000;
  const pct =
    durationSec > 0
      ? Math.min(
          100,
          Math.max(
            0,
            isAudio
              ? (elapsedSec / durationSec) * 100
              : ((step + (playing ? 1 : 0)) / totalSteps) * 100
          )
        )
      : 0;

  // Prime default track metadata on mount without auto-playing
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const first = DECK_TRACKS[0];
    if (first && first.kind === "audio" && !currentAudioUrlRef.current) {
      currentAudioUrlRef.current = first.audioUrl;
      pendingSeekRef.current = first.startOffsetSec;
      audio.src = first.audioUrl;
    }
    return () => {
      audio.pause();
    };
  }, []);

  // Keep HTML5 audio muted state synced with ThemeProvider
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  const playChiptuneStep = useCallback(
    (chipTrack: ChiptuneDeckTrack, idx: number, isMuted: boolean) => {
      if (isMuted) return;
      const intervalMs = Math.round((60 / chipTrack.bpm / 2) * 1000);
      const leadNote = chipTrack.melody[idx] ?? 0;
      const bassNote = chipTrack.bass[idx] ?? 0;
      if (leadNote > 0) {
        playChiptuneNote(
          leadNote,
          chipTrack.leadWave,
          (intervalMs / 1000) * 0.9,
          0.075
        );
      }
      if (bassNote > 0 && idx % 2 === 0) {
        playChiptuneNote(
          bassNote,
          chipTrack.bassWave,
          (intervalMs / 1000) * 1.6,
          0.06
        );
      }
    },
    []
  );

  // ZzFX chiptune sequencer interval (active only for chiptune tracks while playing)
  useEffect(() => {
    if (!playing || track.kind !== "chiptune") return;

    const chipTrack = track;
    const intervalMs = Math.round((60 / chipTrack.bpm / 2) * 1000);
    const length = chipTrack.melody.length;

    const id = window.setInterval(() => {
      const next = stepRef.current + 1;
      if (next >= length) {
        if (!repeat) {
          stepRef.current = 0;
          setStep(0);
          setPlaying(false);
          return;
        }
        stepRef.current = 0;
        setStep(0);
      } else {
        stepRef.current = next;
        setStep(next);
      }
      playChiptuneStep(chipTrack, stepRef.current, muted);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [playing, repeat, muted, track, playChiptuneStep]);

  const startAudioElement = useCallback(
    (audioTrack: AudioDeckTrack, targetSec: number, forceUnmute: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      const sameUrl = currentAudioUrlRef.current === audioTrack.audioUrl;
      currentAudioUrlRef.current = audioTrack.audioUrl;
      audio.muted = forceUnmute ? false : muted;
      setAudioError(null);

      if (!sameUrl) {
        audio.src = audioTrack.audioUrl;
        pendingSeekRef.current = targetSec;
        audio.load();
      } else if (audio.readyState >= 1) {
        if (Math.abs(audio.currentTime - targetSec) > 0.35) {
          audio.currentTime = targetSec;
        }
        pendingSeekRef.current = null;
      } else {
        pendingSeekRef.current = targetSec;
      }

      setAudioLoading(audio.readyState < 3);
      const playPromise = audio.play();
      if (playPromise) {
        void playPromise.catch(() => {
          setAudioLoading(false);
          setPlaying(false);
          setAudioError("PREVIEW UNAVAILABLE");
        });
      }
    },
    [muted]
  );

  const selectTrack = useCallback(
    (nextIndex: number, clickSfx: "click" | "toggle") => {
      const normalized =
        ((nextIndex % DECK_TRACKS.length) + DECK_TRACKS.length) %
        DECK_TRACKS.length;
      const nextTrack = DECK_TRACKS[normalized];
      if (!nextTrack) return;

      const audio = audioRef.current;
      if (audio) {
        audio.pause();
      }

      userScrubbedEarlierRef.current = false;
      stepRef.current = 0;
      setStep(0);
      setAudioError(null);
      setAudioLoading(false);
      setTrackIndex(normalized);

      const nextOffset = getInitialOffset(nextTrack);
      setAudioTime(nextOffset);
      setAudioDuration(getInitialDuration(nextTrack));

      if (nextTrack.kind === "audio") {
        if (playing) {
          startAudioElement(nextTrack, nextOffset, false);
        } else if (audio) {
          const sameUrl = currentAudioUrlRef.current === nextTrack.audioUrl;
          currentAudioUrlRef.current = nextTrack.audioUrl;
          if (!sameUrl) {
            audio.src = nextTrack.audioUrl;
            pendingSeekRef.current = nextOffset;
            audio.load();
          } else if (audio.readyState >= 1) {
            audio.currentTime = nextOffset;
            pendingSeekRef.current = null;
          } else {
            pendingSeekRef.current = nextOffset;
          }
        }
      } else {
        pendingSeekRef.current = null;
        if (playing) {
          playChiptuneStep(nextTrack, 0, muted);
        }
      }

      sfx(clickSfx);
    },
    [muted, playing, playChiptuneStep, sfx, startAudioElement]
  );

  const handleTogglePlay = () => {
    if (!playing) {
      const willUnmute = muted;
      if (willUnmute) {
        toggleMuted();
      }

      setPlaying(true);

      if (track.kind === "audio") {
        const targetSec =
          elapsedSec >= durationSec - 0.25
            ? userScrubbedEarlierRef.current
              ? 0
              : track.startOffsetSec
            : elapsedSec;
        setAudioTime(targetSec);
        startAudioElement(track, targetSec, willUnmute);
      } else {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        playChiptuneStep(track, stepRef.current, false);
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setAudioLoading(false);
      setPlaying(false);
      sfx("click");
    }
  };

  const handleSeek = (nextSec: number) => {
    const clamped = Math.max(0, Math.min(durationSec, nextSec));
    if (track.kind === "audio") {
      if (track.startOffsetSec > 0 && clamped < track.startOffsetSec) {
        userScrubbedEarlierRef.current = true;
      }
      setAudioTime(clamped);
      const audio = audioRef.current;
      if (audio) {
        if (audio.readyState >= 1) {
          audio.currentTime = clamped;
          pendingSeekRef.current = null;
        } else {
          pendingSeekRef.current = clamped;
        }
      }
    } else {
      const nextStep = Math.max(
        0,
        Math.min(totalSteps - 1, Math.floor((clamped * 1000) / stepMs))
      );
      stepRef.current = nextStep;
      setStep(nextStep);
    }
  };

  const applyPendingSeek = (audio: HTMLAudioElement) => {
    if (track.kind !== "audio") return;
    if (pendingSeekRef.current !== null) {
      const target = pendingSeekRef.current;
      pendingSeekRef.current = null;
      if (Math.abs(audio.currentTime - target) > 0.2) {
        audio.currentTime = target;
      }
      setAudioTime(target);
    }
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio || track.kind !== "audio") return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setAudioDuration(audio.duration);
    }
    applyPendingSeek(audio);
  };

  const handleCanPlay = () => {
    const audio = audioRef.current;
    if (!audio || track.kind !== "audio") return;
    applyPendingSeek(audio);
    setAudioLoading(false);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || track.kind !== "audio") return;
    if (pendingSeekRef.current !== null) return;
    setAudioTime(audio.currentTime);
  };

  const handleAudioEnded = () => {
    const audio = audioRef.current;
    if (!audio || track.kind !== "audio") return;
    const loopStart = userScrubbedEarlierRef.current
      ? 0
      : track.startOffsetSec;

    if (repeat) {
      audio.currentTime = loopStart;
      setAudioTime(loopStart);
      const p = audio.play();
      if (p) {
        void p.catch(() => {
          setPlaying(false);
        });
      }
    } else {
      setPlaying(false);
      audio.currentTime = loopStart;
      setAudioTime(loopStart);
    }
  };

  const eqStatusLabel = (() => {
    if (isAudio) {
      if (audioError) return audioError;
      if (playing && muted) return "AUDIO MUTED";
      if (playing && audioLoading) return "BUFFERING...";
      if (playing) return "30S PREVIEW";
      if (track.startOffsetSec > 0) {
        return `SOLO @ ${formatClock(track.startOffsetSec)}`;
      }
      return "SILENT UNTIL PLAY";
    }
    if (playing && muted) return "SYNTH MUTED";
    return playing ? `${track.bpm} BPM` : "SILENT UNTIL PLAY";
  })();

  const footerStatusText = (() => {
    if (isAudio) {
      if (audioError) return "AUDIO STREAM UNAVAILABLE // SWITCH TO CHIPTUNE";
      if (playing && audioLoading) return "LOADING // 30S OFFICIAL PREVIEW";
      if (playing) return "PLAYING // 30S OFFICIAL PREVIEW";
      return "AUDIO PREVIEW // CLICK PLAY FOR SOLO";
    }
    return "ZZFX 8-BIT // SILENT UNTIL CLICK";
  })();

  return (
    <section
      aria-label="Interactive audio preview and ZzFX chiptune deck"
      className="border-[3px] border-[var(--border)] bg-[#50E3C2] p-4 text-[#101010] shadow-[6px_6px_0_var(--shadow-color)]"
    >
      {/* Plain HTML5 audio stream without crossOrigin for Apple preview CDN */}
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onCanPlay={handleCanPlay}
        onPlaying={() => {
          setAudioLoading(false);
          setAudioError(null);
        }}
        onWaiting={() => {
          if (playing && isAudio) setAudioLoading(true);
        }}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleAudioEnded}
        onError={() => {
          if (isAudio && currentAudioUrlRef.current) {
            setAudioLoading(false);
            setPlaying(false);
            setAudioError("PREVIEW UNAVAILABLE");
          }
        }}
      />

      {/* Top Row: Label + Track Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
          <PixelIcon name="music" size={14} />
          <span>NOW PLAYING:</span>
        </span>

        <select
          aria-label="Select track"
          value={track.id}
          onChange={(e) => {
            const idx = DECK_TRACKS.findIndex((t) => t.id === e.target.value);
            if (idx >= 0) {
              selectTrack(idx, "toggle");
            }
          }}
          className="max-w-full min-w-0 border-2 border-[#101010] bg-[#FFFEFA] px-2.5 py-1 text-xs font-bold text-[#101010] uppercase shadow-[3px_3px_0_#101010]"
        >
          {DECK_TRACKS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      {/* Middle Row: Square Cover Portrait + EQ + Metadata + Transport */}
      <div className="mt-3.5 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden border-[3px] border-[#101010] bg-[#FFFBE4] shadow-[3px_3px_0_#101010]">
            <img
              src={track.coverUrl}
              width={64}
              height={64}
              alt={track.coverAlt}
              className={`h-full w-full object-cover ${
                track.coverPixelated ? "pixelated" : ""
              }`}
            />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight uppercase">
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
                    playing && !muted && !audioLoading ? "eq-bar-active" : ""
                  }`}
                  style={{
                    height: `${Math.round(base * 100)}%`,
                    animationDelay: `${idx * 0.07}s`,
                  }}
                />
              ))}
              <span className="ml-2 truncate text-[10px] font-bold uppercase">
                {eqStatusLabel}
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
            aria-pressed={muted}
            title={muted ? "Sound: Muted" : "Sound: On"}
            className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              muted ? "bg-[#FF554D] text-white" : "bg-[#FFFEFA] text-[#101010]"
            }`}
          >
            <PixelIcon name={muted ? "volume-x" : "volume"} size={15} />
          </button>

          <button
            type="button"
            onClick={() => selectTrack(trackIndex - 1, "click")}
            aria-label="Previous track"
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010] bg-[#FFFEFA] text-[#101010] shadow-[3px_3px_0_#101010] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <PixelIcon name="prev" size={14} />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={playing ? "Pause track" : "Play track"}
            aria-pressed={playing}
            className="inline-flex h-11 w-11 items-center justify-center border-[3px] border-[#101010] bg-[#FF79C6] text-[#101010] shadow-[4px_4px_0_#101010] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            <PixelIcon name={playing ? "pause" : "play"} size={18} />
          </button>

          <button
            type="button"
            onClick={() => selectTrack(trackIndex + 1, "click")}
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

      {/* Bottom Interactive Seekable Progress Bar */}
      <div className="mt-3.5">
        <div className="relative flex h-6 items-center">
          <input
            type="range"
            min={0}
            max={durationSec}
            step={isAudio ? 0.1 : Math.max(0.05, stepMs / 1000)}
            value={Math.min(durationSec, elapsedSec)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label={`Seek ${track.title}`}
            aria-valuetext={`${formatClock(elapsedSec)} of ${formatClock(durationSec)}`}
            className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          />
          <div
            className="relative h-3 w-full overflow-hidden border-2 border-[#101010] bg-[#C8FFEE] transition-colors peer-hover:bg-[#A8FCE4] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4A90E2]"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#101010] transition-[width] duration-100"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="mt-0.5 flex items-center justify-between text-[11px] font-bold tabular-nums">
          <span>{formatClock(elapsedSec)}</span>
          <span className="hidden sm:inline">{footerStatusText}</span>
          <span>{formatClock(durationSec)}</span>
        </div>
      </div>
    </section>
  );
}
