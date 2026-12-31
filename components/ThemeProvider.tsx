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
import { usePathname } from "next/navigation";
import { SHELTER_ROUTES } from "@/lib/data";
import { playSfx, type SfxName } from "@/lib/zzfx";

export type ThemeMode = "light" | "dark";

interface ThemeStoreState {
  theme: ThemeMode;
  muted: boolean;
  deckPlaying: boolean;
  visitedShelters: string[];
}

const VALID_SHELTER_IDS = new Set(SHELTER_ROUTES.map((s) => s.id));

const DEFAULT_STORE: ThemeStoreState = {
  theme: "dark",
  muted: false,
  deckPlaying: false,
  visitedShelters: ["/"],
};

const KEY_THEME = "yazid-rw-theme";
const KEY_MUTED = "yazid-rw-muted";
const KEY_SHELTERS = "yazid-rw-shelters";

let storeState: ThemeStoreState = DEFAULT_STORE;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function applyThemeAttribute(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
}

function normalizeShelterRoute(pathname: string | null): string | null {
  if (!pathname) return null;
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (clean === "/") return "/";
  if (clean === "/projects" || clean === "/work" || clean.startsWith("/work/")) {
    return "/projects";
  }
  if (clean === "/lab" || clean.startsWith("/lab/")) return "/lab";
  if (clean === "/journey" || clean.startsWith("/journey/")) return "/journey";
  if (clean === "/contact" || clean.startsWith("/contact/")) return "/contact";
  return null;
}

function parseShelters(raw: string | null): string[] {
  const result = new Set<string>(["/"]);
  if (!raw) return Array.from(result);
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (typeof item === "string" && VALID_SHELTER_IDS.has(item)) {
          result.add(item);
        }
      }
    }
  } catch {
    return Array.from(result);
  }
  return Array.from(result);
}

function readPersistedState(): ThemeStoreState {
  if (typeof window === "undefined") return DEFAULT_STORE;
  try {
    const rawTheme = window.localStorage.getItem(KEY_THEME);
    const rawMuted = window.localStorage.getItem(KEY_MUTED);
    const rawShelters = window.localStorage.getItem(KEY_SHELTERS);
    return {
      theme: rawTheme === "light" ? "light" : "dark",
      muted: rawMuted === "1",
      deckPlaying: storeState.deckPlaying,
      visitedShelters: parseShelters(rawShelters),
    };
  } catch {
    return DEFAULT_STORE;
  }
}

function persistState(next: ThemeStoreState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY_THEME, next.theme);
    window.localStorage.setItem(KEY_MUTED, next.muted ? "1" : "0");
    window.localStorage.setItem(
      KEY_SHELTERS,
      JSON.stringify(next.visitedShelters)
    );
  } catch {
    // Ignore storage failures in private browsing
  }
}

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function updateStore(partial: Partial<ThemeStoreState>, persist = true) {
  const next: ThemeStoreState = { ...storeState, ...partial };
  if (
    next.theme === storeState.theme &&
    next.muted === storeState.muted &&
    next.deckPlaying === storeState.deckPlaying &&
    arraysEqual(next.visitedShelters, storeState.visitedShelters)
  ) {
    return;
  }
  const themeChanged = next.theme !== storeState.theme;
  storeState = next;
  if (persist) {
    persistState(storeState);
  }
  if (themeChanged) {
    applyThemeAttribute(storeState.theme);
  }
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
  deckPlaying: boolean;
  visitedShelters: string[];
  toggleTheme: () => void;
  toggleMuted: () => void;
  openBossModal: () => void;
  closeBossModal: () => void;
  setDeckPlaying: (playing: boolean) => void;
  sfx: (name: SfxName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [bossModalOpen, setBossModalOpen] = useState(false);

  // Hydrate persisted client preferences & shelter discovery on mount
  useEffect(() => {
    const persisted = readPersistedState();
    storeState = persisted;
    applyThemeAttribute(persisted.theme);
    notify();
  }, []);

  // Track visited shelter routes without calling React setState in effect
  useEffect(() => {
    const shelterId = normalizeShelterRoute(pathname);
    if (!shelterId) return;
    if (!storeState.visitedShelters.includes(shelterId)) {
      const nextVisited = [...storeState.visitedShelters, shelterId];
      updateStore({ visitedShelters: nextVisited }, true);
    }
  }, [pathname]);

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
    const next: ThemeMode = storeState.theme === "dark" ? "light" : "dark";
    updateStore({ theme: next }, true);
    playSfx("toggle", storeState.muted);
  }, []);

  const toggleMuted = useCallback(() => {
    const nextMuted = !storeState.muted;
    updateStore({ muted: nextMuted }, true);
    if (!nextMuted) {
      playSfx("confirm", false);
    }
  }, []);

  const setDeckPlaying = useCallback((playing: boolean) => {
    updateStore({ deckPlaying: playing }, false);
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
      deckPlaying: state.deckPlaying,
      visitedShelters: state.visitedShelters,
      toggleTheme,
      toggleMuted,
      openBossModal,
      closeBossModal,
      setDeckPlaying,
      sfx,
    }),
    [
      state.theme,
      state.muted,
      state.deckPlaying,
      state.visitedShelters,
      bossModalOpen,
      toggleTheme,
      toggleMuted,
      openBossModal,
      closeBossModal,
      setDeckPlaying,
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
