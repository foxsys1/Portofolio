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
  const { muted, toggleMuted, setDeckPlaying, sfx } = useTheme();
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

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  useEffect(() => {
    setDeckPlaying(playing && !muted);
    return () => {
      setDeckPlaying(false);
    };
  }, [playing, muted, setDeckPlaying]);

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
      if (audioError) return "AUDIO STREAM UNAVAILABLE // SWITCH TRACK";
      if (playing && audioLoading) return "LOADING PREVIEW...";
      if (playing) return "PLAYING // 30S PREVIEW";
      return "CLICK PLAY FOR SOLO";
    }
    return "SYNTH // CLICK PLAY";
  })();

  return (
    <section
      aria-label="Music and synth audio player"
      className="rw-panel-recessed overflow-hidden"
    >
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

      {/* Uniform Industrial Shelter Audio Header */}
      <div className="rw-header-strip flex flex-wrap items-center justify-between gap-2 px-3.5 py-2">
        <span className="flex items-center gap-2 font-rpg text-xs font-bold tracking-wider uppercase">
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
          className="w-full min-w-0 border-2 border-[var(--border-muted)] bg-[var(--bg-recessed)] px-2.5 py-1 text-xs font-bold text-[var(--accent-ochre)] uppercase sm:w-auto sm:max-w-[260px]"
        >
          {DECK_TRACKS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="p-3.5 sm:p-4">
        {/* Cover Art + Metadata + EQ + Weathered Stone Transport */}
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rw-panel-karma shrink-0 p-0.5">
              <div className="h-16 w-16 overflow-hidden border border-[var(--border-muted)] bg-[#0A0B0D]">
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
            </div>

            <div className="min-w-0">
              <p className="truncate font-rpg text-sm font-bold tracking-wide text-[var(--text-primary)] uppercase">
                {track.title}
              </p>
              <p className="mt-0.5 text-[10px] leading-snug font-bold text-[var(--text-secondary)]">
                {track.subtitle}
              </p>

              {/* Muted Rain World EQ Bars */}
              <div aria-hidden="true" className="mt-2 flex h-4 items-end gap-1">
                {EQ_HEIGHTS.map((base, idx) => (
                  <span
                    key={idx}
                    className={`eq-bar inline-block w-2 border border-[var(--border-muted)] ${
                      idx >= 6
                        ? "bg-[var(--accent-ochre)]"
                        : idx >= 3
                          ? "bg-[var(--accent-rain)]"
                          : "bg-[var(--accent-moss)]"
                    } ${playing && !muted && !audioLoading ? "eq-bar-active" : ""}`}
                    style={{
                      height: `${Math.round(base * 100)}%`,
                      animationDelay: `${idx * 0.07}s`,
                    }}
                  />
                ))}
                <span className="ml-2 truncate text-[10px] font-bold text-[var(--accent-ochre)] uppercase">
                  {eqStatusLabel}
                </span>
              </div>
            </div>
          </div>

          {/* 9-Slice Stone Transport Buttons */}
          <div className="grid w-full grid-cols-5 gap-1.5 sm:flex sm:w-auto sm:shrink-0 sm:items-center sm:gap-1">
            <button
              type="button"
              onClick={toggleMuted}
              aria-label={muted ? "Unmute audio" : "Mute audio"}
              aria-pressed={muted}
              title={muted ? "Sound: Muted" : "Sound: On"}
              className={`rw-btn h-10 w-full sm:h-9 sm:w-9 ${
                muted ? "rw-btn-rust" : "rw-btn-stone"
              }`}
            >
              <PixelIcon name={muted ? "volume-x" : "volume"} size={15} />
            </button>

            <button
              type="button"
              onClick={() => selectTrack(trackIndex - 1, "click")}
              aria-label="Previous track"
              className="rw-btn rw-btn-stone h-10 w-full sm:h-9 sm:w-9"
            >
              <PixelIcon name="prev" size={14} />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={playing ? "Pause track" : "Play track"}
              aria-pressed={playing}
              className={`rw-btn h-10 w-full sm:h-11 sm:w-11 ${
                playing ? "rw-btn-ochre-active" : "rw-btn-stone"
              }`}
            >
              <PixelIcon name={playing ? "pause" : "play"} size={18} />
            </button>

            <button
              type="button"
              onClick={() => selectTrack(trackIndex + 1, "click")}
              aria-label="Next track"
              className="rw-btn rw-btn-stone h-10 w-full sm:h-9 sm:w-9"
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
              className={`rw-btn h-10 w-full sm:h-9 sm:w-9 ${
                repeat ? "rw-btn-ochre-active" : "rw-btn-stone"
              }`}
            >
              <PixelIcon name="repeat" size={14} />
            </button>
          </div>
        </div>

        {/* Real Kenney Grooved Progress Trough + Faceted Ochre Gem Thumb */}
        <div className="mt-4">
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
              className="peer absolute inset-0 z-20 h-full w-full opacity-0"
            />
            <div
              className="rw-bar-housing peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--border-active)]"
              aria-hidden="true"
            >
              <div
                className="rw-bar-fill-ochre transition-[width] duration-100"
                style={{ width: `${pct}%` }}
              />
            </div>
            <img
              src="/assets/rw-ui/slider-gem-ochre.png"
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
              className="pixelated pointer-events-none absolute top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pct}%` }}
            />
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)] tabular-nums">
            <span className="text-[var(--accent-ochre)]">
              {formatClock(elapsedSec)}
            </span>
            <span className="hidden text-[var(--accent-moss)] sm:inline">
              {footerStatusText}
            </span>
            <span className="text-[var(--text-primary)]">
              {formatClock(durationSec)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
