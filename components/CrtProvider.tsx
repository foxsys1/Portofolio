"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { playBeep, type RetroSfxType } from "@/lib/retroAudio";

export type CrtTheme = "phosphor" | "amber";

interface CrtState {
  crtTheme: CrtTheme;
  scanlines: boolean;
  soundEnabled: boolean;
}

const DEFAULT_STATE: CrtState = {
  crtTheme: "phosphor",
  scanlines: true,
  soundEnabled: false,
};

const KEY_THEME = "yazid-crt-theme";
const KEY_SCANLINES = "yazid-crt-scanlines";
const KEY_SOUND = "yazid-crt-sound";

let currentState: CrtState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function readStoredState(): CrtState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const rawTheme = window.localStorage.getItem(KEY_THEME);
    const rawScan = window.localStorage.getItem(KEY_SCANLINES);
    const rawSound = window.localStorage.getItem(KEY_SOUND);
    return {
      crtTheme: rawTheme === "amber" ? "amber" : "phosphor",
      scanlines: rawScan === "off" ? false : true,
      soundEnabled: rawSound === "on",
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function applyDomAttributes(state: CrtState) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-crt-theme", state.crtTheme);
  root.setAttribute("data-crt-scanlines", state.scanlines ? "on" : "off");
}

function updateState(partial: Partial<CrtState>) {
  currentState = { ...currentState, ...partial };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(KEY_THEME, currentState.crtTheme);
      window.localStorage.setItem(KEY_SCANLINES, currentState.scanlines ? "on" : "off");
      window.localStorage.setItem(KEY_SOUND, currentState.soundEnabled ? "on" : "off");
    } catch {
      // Ignore storage quota / private mode failures
    }
  }
  applyDomAttributes(currentState);
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): CrtState {
  return currentState;
}

function getServerSnapshot(): CrtState {
  return DEFAULT_STATE;
}

interface CrtContextValue {
  crtTheme: CrtTheme;
  scanlines: boolean;
  soundEnabled: boolean;
  paletteOpen: boolean;
  setCrtTheme: (theme: CrtTheme) => void;
  toggleCrtTheme: () => void;
  setScanlines: (on: boolean) => void;
  toggleScanlines: () => void;
  setSoundEnabled: (on: boolean) => void;
  toggleSound: () => void;
  setPaletteOpen: (open: boolean) => void;
  triggerSfx: (type: RetroSfxType) => void;
}

const CrtContext = createContext<CrtContextValue | null>(null);

export default function CrtProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [paletteOpen, setPaletteOpenState] = useState(false);

  useEffect(() => {
    const hydrated = readStoredState();
    currentState = hydrated;
    applyDomAttributes(hydrated);
    notify();
  }, []);

  const triggerSfx = useCallback((type: RetroSfxType) => {
    playBeep(type, currentState.soundEnabled);
  }, []);

  const setCrtTheme = useCallback((theme: CrtTheme) => {
    updateState({ crtTheme: theme });
    playBeep("toggle", currentState.soundEnabled);
  }, []);

  const toggleCrtTheme = useCallback(() => {
    const next: CrtTheme = currentState.crtTheme === "phosphor" ? "amber" : "phosphor";
    updateState({ crtTheme: next });
    playBeep("toggle", currentState.soundEnabled);
  }, []);

  const setScanlines = useCallback((on: boolean) => {
    updateState({ scanlines: on });
    playBeep("toggle", currentState.soundEnabled);
  }, []);

  const toggleScanlines = useCallback(() => {
    updateState({ scanlines: !currentState.scanlines });
    playBeep("toggle", currentState.soundEnabled);
  }, []);

  const setSoundEnabled = useCallback((on: boolean) => {
    updateState({ soundEnabled: on });
    if (on) playBeep("confirm", true);
  }, []);

  const toggleSound = useCallback(() => {
    const next = !currentState.soundEnabled;
    updateState({ soundEnabled: next });
    if (next) playBeep("confirm", true);
  }, []);

  const setPaletteOpen = useCallback((open: boolean) => {
    setPaletteOpenState(open);
    if (open) playBeep("open", currentState.soundEnabled);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpenState((prev) => {
          const next = !prev;
          if (next) playBeep("open", currentState.soundEnabled);
          return next;
        });
      } else if (e.key === "Escape") {
        setPaletteOpenState(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo<CrtContextValue>(
    () => ({
      crtTheme: state.crtTheme,
      scanlines: state.scanlines,
      soundEnabled: state.soundEnabled,
      paletteOpen,
      setCrtTheme,
      toggleCrtTheme,
      setScanlines,
      toggleScanlines,
      setSoundEnabled,
      toggleSound,
      setPaletteOpen,
      triggerSfx,
    }),
    [
      state.crtTheme,
      state.scanlines,
      state.soundEnabled,
      paletteOpen,
      setCrtTheme,
      toggleCrtTheme,
      setScanlines,
      toggleScanlines,
      setSoundEnabled,
      toggleSound,
      setPaletteOpen,
      triggerSfx,
    ]
  );

  return <CrtContext.Provider value={value}>{children}</CrtContext.Provider>;
}

export function useCrt(): CrtContextValue {
  const ctx = useContext(CrtContext);
  if (!ctx) {
    throw new Error("useCrt must be used inside CrtProvider");
  }
  return ctx;
}
