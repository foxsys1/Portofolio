// Adapted from ZzFXMicro v1.4.0 by Frank Force (MIT License)
// https://github.com/KilledByAPixel/ZzFX
// Uses lazy AudioContext initialization so SSR / static export never throws.

const ZZFX_VOLUME = 0.25;

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const win = window as Window & {
      webkitAudioContext?: typeof AudioContext;
    };
    const Ctx = window.AudioContext ?? win.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {
      // Autoplay blocked until direct user gesture
    });
  }
  return audioCtx;
}

export function zzfx(
  volume = 1,
  randomness = 0.05,
  frequency = 220,
  attack = 0,
  sustain = 0,
  release = 0.1,
  shape = 0,
  shapeCurve = 1,
  slide = 0,
  deltaSlide = 0,
  pitchJump = 0,
  pitchJumpTime = 0,
  repeatTime = 0,
  noise = 0,
  modulation = 0,
  bitCrush = 0,
  delay = 0,
  sustainVolume = 1,
  decay = 0,
  tremolo = 0,
  filter = 0
): AudioBufferSourceNode | null {
  const ctx = getAudioContext();
  if (!ctx) return null;

  const sampleRate = 44100;
  const PI2 = Math.PI * 2;
  const abs = Math.abs;
  const sign = (v: number) => (v < 0 ? -1 : 1);

  let localSlide = (slide * 500 * PI2) / sampleRate / sampleRate;
  const startSlide = localSlide;
  let localFreq =
    (frequency * (1 + randomness * 2 * Math.random() - randomness) * PI2) /
    sampleRate;
  let startFrequency = localFreq;
  const localDeltaSlide = (deltaSlide * 500 * PI2) / sampleRate ** 3;
  const localMod = (modulation * PI2) / sampleRate;
  const localPitchJump = (pitchJump * PI2) / sampleRate;
  const localPitchJumpTime = pitchJumpTime * sampleRate;
  const localRepeatTime = (repeatTime * sampleRate) | 0;

  const minAttack = 9;
  const atk = attack * sampleRate || minAttack;
  const dec = decay * sampleRate;
  const sus = sustain * sampleRate;
  const rel = release * sampleRate;
  const del = delay * sampleRate;
  const vol = volume * ZZFX_VOLUME;

  const w = (PI2 * abs(filter) * 2) / sampleRate;
  const cos = Math.cos(w);
  const alpha = Math.sin(w) / 4;
  const a0 = 1 + alpha;
  const a1 = (-2 * cos) / a0;
  const a2 = (1 - alpha) / a0;
  const b0 = (1 + sign(filter) * cos) / 2 / a0;
  const b1 = -(sign(filter) + cos) / a0;
  const b2 = b0;
  let x2 = 0;
  let x1 = 0;
  let y2 = 0;
  let y1 = 0;

  let modOffset = 0;
  let repeat = 0;
  let crush = 0;
  let jump = 1;
  let t = 0;
  let s = 0;

  const length = Math.max(1, (atk + dec + sus + rel + del) | 0);
  const samples = new Float32Array(length);
  const crushStep = (bitCrush * 100) | 0;

  for (let i = 0; i < length; i++) {
    crush += 1;
    if (!crushStep || !(crush % crushStep)) {
      if (shape === 0) {
        s = Math.sin(t);
      } else if (shape === 1) {
        s = 1 - 4 * abs(Math.round(t / PI2) - t / PI2);
      } else if (shape === 2) {
        s = 1 - ((((2 * t) / PI2) % 2) + 2) % 2;
      } else if (shape === 3) {
        s = Math.max(Math.min(Math.tan(t), 1), -1);
      } else if (shape === 4) {
        s = Math.sin(t ** 3);
      } else {
        s = ((((t / PI2) % 1) + 1) % 1 < shapeCurve / 2 ? 1 : 0) * 2 - 1;
      }

      const env =
        i < atk
          ? i / atk
          : i < atk + dec
            ? 1 - ((i - atk) / Math.max(1, dec)) * (1 - sustainVolume)
            : i < atk + dec + sus
              ? sustainVolume
              : i < length - del
                ? ((length - i - del) / Math.max(1, rel)) * sustainVolume
                : 0;

      const trem = localRepeatTime
        ? 1 - tremolo + tremolo * Math.sin((PI2 * i) / localRepeatTime)
        : 1;

      s =
        trem *
        (shape > 4 ? s : sign(s) * abs(s) ** shapeCurve) *
        env;

      if (del && i >= del) {
        const echoFactor = i < length - del ? 1 : (length - i) / del;
        s = s / 2 + (echoFactor * samples[(i - del) | 0]) / 2 / Math.max(0.001, vol);
      }

      if (filter) {
        const next = b2 * x2 + b1 * x1 + b0 * s - a2 * y2 - a1 * y1;
        x2 = x1;
        x1 = s;
        y2 = y1;
        y1 = next;
        s = next;
      }
    }

    samples[i] = Math.max(-1, Math.min(1, s * vol));

    localSlide += localDeltaSlide;
    localFreq += localSlide;
    const f = localFreq * Math.cos(localMod * modOffset++);
    t += f + f * noise * (((i * i * PI2) % 2) - 1);

    if (jump && ++jump > localPitchJumpTime) {
      localFreq += localPitchJump;
      startFrequency += localPitchJump;
      jump = 0;
    }

    if (localRepeatTime && !(++repeat % localRepeatTime)) {
      localFreq = startFrequency;
      localSlide = startSlide;
      jump = jump || 1;
    }
  }

  try {
    const buffer = ctx.createBuffer(1, samples.length, sampleRate);
    buffer.getChannelData(0).set(samples);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
    return source;
  } catch {
    return null;
  }
}

export type SfxName =
  | "click"
  | "nav"
  | "toggle"
  | "confirm"
  | "alert"
  | "glitch"
  | "boss"
  | "failover"
  | "recover"
  | "coin"
  | "powerup"
  | "laser";

export interface SfxPreset {
  label: string;
  tag: string;
  color: "yellow" | "mint" | "pink" | "blue" | "coral" | "cream";
  summary: string;
  params: (number | undefined)[];
}

export const SFX_PRESETS: Record<SfxName, SfxPreset> = {
  click: {
    label: "CLICK",
    tag: "UI",
    color: "cream",
    summary: "Short square-pulse button click (520 Hz)",
    params: [0.65, 0.02, 520, 0.002, 0.015, 0.04, 1, 1.2, 1.5],
  },
  nav: {
    label: "NAV",
    tag: "UI",
    color: "blue",
    summary: "Crisp step blip for route switches (440 Hz)",
    params: [0.6, 0.02, 440, 0.003, 0.02, 0.05, 5, 0.6, 0, 0, 120, 0.02],
  },
  toggle: {
    label: "TOGGLE",
    tag: "UI",
    color: "yellow",
    summary: "Dual-pitch switch snap (360 -> 540 Hz)",
    params: [0.65, 0.01, 360, 0.002, 0.02, 0.06, 5, 0.5, 0, 0, 180, 0.03],
  },
  confirm: {
    label: "CONFIRM",
    tag: "OK",
    color: "mint",
    summary: "Clean arpeggiated save chirp (660 Hz)",
    params: [0.75, 0.01, 660, 0.004, 0.05, 0.14, 1, 1.1, 0, 0, 220, 0.04],
  },
  alert: {
    label: "ALERT",
    tag: "ERR",
    color: "coral",
    summary: "Saw warning tone for errors (290 Hz)",
    params: [0.7, 0.03, 290, 0.005, 0.06, 0.12, 2, 1.4, -2, 0, -60, 0.05],
  },
  failover: {
    label: "FAILOVER",
    tag: "429",
    color: "coral",
    summary: "BGP 429 reroute double-beep (310 Hz)",
    params: [0.75, 0.02, 310, 0.004, 0.05, 0.15, 2, 1.6, -1.5, 0, 140, 0.06, 0.09],
  },
  recover: {
    label: "RECOVER",
    tag: "200",
    color: "mint",
    summary: "Route restored triad chirp (523 Hz)",
    params: [0.75, 0.01, 523, 0.005, 0.07, 0.16, 1, 1.0, 2, 0, 260, 0.05],
  },
  coin: {
    label: "COIN",
    tag: "SFX",
    color: "yellow",
    summary: "Classic arcade pickup jump (988 -> 1319 Hz)",
    params: [0.8, 0.01, 988, 0.003, 0.07, 0.22, 5, 0.5, 0, 0, 331, 0.06],
  },
  powerup: {
    label: "POWERUP",
    tag: "SFX",
    color: "mint",
    summary: "Rising triangle synth sweep (330 -> 880 Hz)",
    params: [0.75, 0.02, 330, 0.006, 0.14, 0.22, 1, 1.1, 4.2, 0.1, 160, 0.05, 0.06],
  },
  laser: {
    label: "LASER",
    tag: "SFX",
    color: "blue",
    summary: "Retro sawtooth drop pew (920 Hz down)",
    params: [0.7, 0.02, 920, 0.002, 0.04, 0.18, 2, 1.5, -18, 0.2],
  },
  glitch: {
    label: "GLITCH",
    tag: "HEX",
    color: "pink",
    summary: "Bit-crushed noise burst (0.14 crush)",
    params: [0.7, 0.08, 240, 0.002, 0.08, 0.14, 3, 2.1, -6, 0, 190, 0.02, 0.04, 0.35, 18, 0.14],
  },
  boss: {
    label: "BOSS SIREN",
    tag: "!",
    color: "coral",
    summary: "Two-stage square siren for DO NOT CLICK",
    params: [0.8, 0.02, 196, 0.006, 0.16, 0.28, 2, 1.8, 3.2, -0.1, 110, 0.09, 0.16, 0.08],
  },
};

export function playSfx(name: SfxName, muted = false): void {
  if (muted) return;
  const preset = SFX_PRESETS[name];
  if (!preset) return;
  zzfx(...preset.params);
}

export function midiToFreq(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function playChiptuneNote(
  midi: number,
  type: OscillatorType,
  durationSec: number,
  volume = 0.09
): void {
  if (midi <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(midiToFreq(midi), now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.04, durationSec));

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + Math.max(0.05, durationSec + 0.02));
}

export interface BaseDeckTrack {
  id: string;
  title: string;
  subtitle: string;
  coverUrl: string;
  coverAlt: string;
  coverPixelated: boolean;
}

export interface AudioDeckTrack extends BaseDeckTrack {
  kind: "audio";
  audioUrl: string;
  startOffsetSec: number;
  durationSec: number;
}

export interface ChiptuneDeckTrack extends BaseDeckTrack {
  kind: "chiptune";
  bpm: number;
  melody: number[];
  bass: number[];
  leadWave: OscillatorType;
  bassWave: OscillatorType;
}

export type DeckTrack = AudioDeckTrack | ChiptuneDeckTrack;
export type ChiptuneTrack = DeckTrack;

export const DECK_TRACKS: DeckTrack[] = [
  {
    id: "estranged-solo",
    kind: "audio",
    title: "ESTRANGED (GUITAR SOLO)",
    subtitle: "GUNS N' ROSES // USE YOUR ILLUSION II",
    audioUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/cd/66/88cd663e-6e81-973c-4d78-b0fbd46a8bbb/mzaf_7039512846041747701.plus.aac.p.m4a",
    startOffsetSec: 11,
    durationSec: 30,
    coverUrl:
      "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/db/8e/35/db8e356d-76e8-1e10-d7cb-87870bdbfad2/18UMGIM31437.rgb.jpg/600x600bb.jpg",
    coverAlt: "Guns N' Roses Use Your Illusion II album cover",
    coverPixelated: false,
  },
  {
    id: "estranged-live-full",
    kind: "audio",
    title: "ESTRANGED (LIVE '87-'93)",
    subtitle: "GUNS N' ROSES // PIANO INTRO -> SOLO",
    audioUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/88/cd/66/88cd663e-6e81-973c-4d78-b0fbd46a8bbb/mzaf_7039512846041747701.plus.aac.p.m4a",
    startOffsetSec: 0,
    durationSec: 30,
    coverUrl:
      "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/cf/d7/0a/cfd70aa5-a0e7-e474-9f49-896d08290c4b/00606949055127.rgb.jpg/600x600bb.jpg",
    coverAlt: "Guns N' Roses Live Era 87-93 album cover",
    coverPixelated: false,
  },
  {
    id: "estranged-studio",
    kind: "audio",
    title: "ESTRANGED (STUDIO CUT)",
    subtitle: "GUNS N' ROSES // 2022 REMASTER",
    audioUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/e2/15/39e21572-f373-1e8f-83dc-35c766b1ec87/mzaf_9900317874481934645.plus.aac.p.m4a",
    startOffsetSec: 0,
    durationSec: 30,
    coverUrl:
      "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/c9/f3/b6/c9f3b617-28ac-7c38-36c0-0fdc20dd8400/22UMGIM84637.rgb.jpg/600x600bb.jpg",
    coverAlt: "Guns N' Roses Use Your Illusion II 2022 Remaster cover",
    coverPixelated: false,
  },
  {
    id: "laptopold-mod",
    kind: "chiptune",
    title: "LAPTOPOLD_8BIT.MOD",
    subtitle: "$0 MESH // 90+ MODELS · 2 NODES",
    coverUrl: "/assets/pixel-pop/mascot-alfred.png",
    coverAlt: "Alfred pixel mascot cover portrait",
    coverPixelated: true,
    bpm: 138,
    leadWave: "square",
    bassWave: "triangle",
    melody: [64, 67, 71, 74, 71, 67, 69, 0, 64, 67, 72, 71, 69, 67, 64, 0],
    bass: [40, 40, 47, 47, 45, 45, 43, 43, 40, 40, 48, 48, 45, 45, 47, 43],
  },
  {
    id: "bgp-failover",
    kind: "chiptune",
    title: "BGP_FAILOVER_BEAT",
    subtitle: "429 DETECTED -> REROUTE IN 12ms",
    coverUrl: "/assets/pixel-pop/banner-alfred-mesh.png",
    coverAlt: "Alfred multi-node mesh pixel cover portrait",
    coverPixelated: true,
    bpm: 152,
    leadWave: "sawtooth",
    bassWave: "square",
    melody: [69, 0, 72, 76, 74, 72, 71, 0, 67, 71, 74, 79, 76, 74, 72, 0],
    bass: [45, 45, 48, 48, 43, 43, 47, 47, 41, 41, 45, 45, 40, 40, 43, 43],
  },
  {
    id: "lichess-endgame",
    kind: "chiptune",
    title: "LICHESS_ENDGAME_LOOP",
    subtitle: "CATBOOST 0.7491 // DATED HOLD-OUT",
    coverUrl: "/assets/pixel-pop/banner-chess-ml.png",
    coverAlt: "Lichess endgame ML pixel cover portrait",
    coverPixelated: true,
    bpm: 124,
    leadWave: "triangle",
    bassWave: "triangle",
    melody: [62, 65, 69, 72, 74, 0, 72, 69, 67, 70, 74, 70, 69, 67, 65, 0],
    bass: [38, 38, 45, 45, 41, 41, 43, 43, 46, 46, 43, 43, 45, 45, 40, 38],
  },
  {
    id: "yogya-midnight",
    kind: "chiptune",
    title: "YOGYA_MIDNIGHT_CHIP",
    subtitle: "UTC+7 WIB // DUNE-API & GO/GIN SESSION",
    coverUrl: "/assets/pixel-pop/banner-dune-api.png",
    coverAlt: "Dune API pixel cover portrait",
    coverPixelated: true,
    bpm: 118,
    leadWave: "square",
    bassWave: "triangle",
    melody: [60, 64, 67, 71, 0, 69, 67, 64, 62, 65, 69, 72, 71, 69, 67, 0],
    bass: [36, 36, 43, 43, 45, 45, 40, 40, 38, 38, 41, 41, 43, 43, 43, 36],
  },
];

export const CHIPTUNE_TRACKS = DECK_TRACKS;
