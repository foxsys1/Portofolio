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
import { playSfx, type SfxName } from "@/lib/zzfx";

export type ThemeMode = "light" | "dark";

interface ThemeStoreState {
  theme: ThemeMode;
  muted: boolean;
}

const DEFAULT_STORE: ThemeStoreState = {
  theme: "light",
  muted: false,
};

const KEY_THEME = "yazid-nb-theme";
const KEY_MUTED = "yazid-nb-muted";

let storeState: ThemeStoreState = DEFAULT_STORE;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function applyThemeAttribute(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
}

function readPersistedState(): ThemeStoreState {
  if (typeof window === "undefined") return DEFAULT_STORE;
  try {
    const rawTheme = window.localStorage.getItem(KEY_THEME);
    const rawMuted = window.localStorage.getItem(KEY_MUTED);
    return {
      theme: rawTheme === "dark" ? "dark" : "light",
      muted: rawMuted === "1",
    };
  } catch {
    return DEFAULT_STORE;
  }
}

function updateStore(partial: Partial<ThemeStoreState>) {
  const next: ThemeStoreState = { ...storeState, ...partial };
  if (next.theme === storeState.theme && next.muted === storeState.muted) return;
  storeState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(KEY_THEME, storeState.theme);
      window.localStorage.setItem(KEY_MUTED, storeState.muted ? "1" : "0");
    } catch {
      // Ignore storage failures in private browsing
    }
  }
  applyThemeAttribute(storeState.theme);
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): ThemeStoreState {
  return storeState;
}

function getServerSnapshot(): ThemeStoreState {
  return DEFAULT_STORE;
}

interface ThemeContextValue {
  theme: ThemeMode;
  muted: boolean;
  bossModalOpen: boolean;
  toggleTheme: () => void;
  toggleMuted: () => void;
  openBossModal: () => void;
  closeBossModal: () => void;
  sfx: (name: SfxName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [bossModalOpen, setBossModalOpen] = useState(false);

  useEffect(() => {
    const persisted = readPersistedState();
    storeState = persisted;
    applyThemeAttribute(persisted.theme);
    notify();
  }, []);

  useEffect(() => {
    if (!bossModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBossModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bossModalOpen]);

  const sfx = useCallback((name: SfxName) => {
    playSfx(name, storeState.muted);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = storeState.theme === "light" ? "dark" : "light";
    updateStore({ theme: next });
    playSfx("toggle", storeState.muted);
  }, []);

  const toggleMuted = useCallback(() => {
    const nextMuted = !storeState.muted;
    updateStore({ muted: nextMuted });
    if (!nextMuted) {
      playSfx("confirm", false);
    }
  }, []);

  const openBossModal = useCallback(() => {
    setBossModalOpen(true);
    playSfx("boss", storeState.muted);
  }, []);

  const closeBossModal = useCallback(() => {
    playSfx("recover", storeState.muted);
    setBossModalOpen(false);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: state.theme,
      muted: state.muted,
      bossModalOpen,
      toggleTheme,
      toggleMuted,
      openBossModal,
      closeBossModal,
      sfx,
    }),
    [
      state.theme,
      state.muted,
      bossModalOpen,
      toggleTheme,
      toggleMuted,
      openBossModal,
      closeBossModal,
      sfx,
    ]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
