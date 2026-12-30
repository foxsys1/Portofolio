"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCrt } from "@/components/CrtProvider";
import PixelIcon from "@/components/PixelIcon";
import { IDENTITY } from "@/lib/data";

interface LogEntry {
  id: number;
  kind: "cmd" | "ok" | "err" | "info";
  text: string;
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "status",
  "cd /work",
  "cd /lab",
  "theme amber",
  "theme phosphor",
  "copy email",
];

const INITIAL_LOGS: LogEntry[] = [
  { id: 1, kind: "info", text: "YAZID.SYS TERMINAL v2.6 // TYPE 'help' OR CLICK A COMMAND" },
  { id: 2, kind: "ok", text: "NODE: laptopold (3.2 GiB) + oldlaptop (3.3 GiB) // $0 MESH READY" },
];

export default function TerminalPalette() {
  const router = useRouter();
  const {
    paletteOpen,
    setPaletteOpen,
    crtTheme,
    setCrtTheme,
    scanlines,
    setScanlines,
    soundEnabled,
    setSoundEnabled,
    triggerSfx,
  } = useCrt();

  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(3);

  useEffect(() => {
    if (paletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [paletteOpen]);

  if (!paletteOpen) return null;

  const pushLog = (kind: LogEntry["kind"], text: string) => {
    const id = nextIdRef.current++;
    setLogs((prev) => [...prev.slice(-14), { id, kind, text }]);
  };

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    pushLog("cmd", `> ${trimmed}`);
    setInput("");

    if (lower === "clear") {
      setLogs(INITIAL_LOGS);
      triggerSfx("select");
      return;
    }

    if (lower === "help") {
      pushLog(
        "info",
        "COMMANDS: cd / | cd /work | cd /lab | cd /journey | cd /contact | open alfred|chess|api|campus"
      );
      pushLog(
        "info",
        "SYSTEM: theme phosphor|amber | crt on|off | sound on|off | whoami | status | copy email | clear"
      );
      triggerSfx("select");
      return;
    }

    if (lower === "whoami") {
      pushLog("ok", `${IDENTITY.fullName} (${IDENTITY.affiliation}, ${IDENTITY.location})`);
      pushLog("info", `ROLE: ${IDENTITY.roleTitle} // ${IDENTITY.availability}`);
      triggerSfx("confirm");
      return;
    }

    if (lower === "status") {
      pushLog(
        "ok",
        `THEME=${crtTheme.toUpperCase()} | CRT=${scanlines ? "ON" : "OFF"} | SFX=${soundEnabled ? "ON" : "OFF"} | ROUTES=90+ ($0)`
      );
      triggerSfx("confirm");
      return;
    }

    if (lower === "copy email") {
      try {
        await navigator.clipboard.writeText(IDENTITY.email);
        pushLog("ok", `COPIED TO CLIPBOARD: ${IDENTITY.email}`);
        triggerSfx("confirm");
      } catch {
        pushLog("err", `CLIPBOARD BLOCKED. EMAIL: ${IDENTITY.email}`);
        triggerSfx("alert");
      }
      return;
    }

    if (lower === "theme phosphor") {
      setCrtTheme("phosphor");
      pushLog("ok", "CRT PHOSPHOR GREEN ACTIVATED (#38b764)");
      return;
    }
    if (lower === "theme amber") {
      setCrtTheme("amber");
      pushLog("ok", "CRT AMBER PHOSPHOR ACTIVATED (#ffa300)");
      return;
    }
    if (lower === "crt on") {
      setScanlines(true);
      pushLog("ok", "CRT SCANLINE OVERLAY ENABLED");
      return;
    }
    if (lower === "crt off") {
      setScanlines(false);
      pushLog("ok", "CRT SCANLINE OVERLAY DISABLED");
      return;
    }
    if (lower === "sound on") {
      setSoundEnabled(true);
      pushLog("ok", "8-BIT CHIPTUNE SFX ENABLED");
      return;
    }
    if (lower === "sound off") {
      setSoundEnabled(false);
      pushLog("ok", "8-BIT CHIPTUNE SFX MUTED");
      return;
    }

    const navMap: Record<string, string> = {
      "cd /": "/",
      "cd /work": "/work",
      "cd /lab": "/lab",
      "cd /journey": "/journey",
      "cd /contact": "/contact",
      "open alfred": "/work/alfred-ai-homelab",
      "open chess": "/work/chess-move-predictor",
      "open api": "/work/go-gin-and-campus-apis",
      "open campus": "/work/ugm-campus-platforms",
    };

    const target = navMap[lower];
    if (target) {
      triggerSfx("confirm");
      pushLog("ok", `NAVIGATING -> ${target}`);
      router.push(target);
      setPaletteOpen(false);
      return;
    }

    triggerSfx("alert");
    pushLog("err", `UNKNOWN COMMAND '${trimmed}'. TYPE 'help' FOR AVAILABLE COMMANDS.`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CRT Terminal Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0b071b]/85 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) setPaletteOpen(false);
      }}
    >
      <div className="pixel-dialog-9slice w-full max-w-2xl bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b-2 border-[var(--border-strong)] pb-3">
          <div className="flex items-center gap-2.5">
            <PixelIcon name="terminal" size={20} />
            <span className="font-pixel-ui text-xs uppercase text-[var(--accent)] sm:text-sm">
              YAZID.SYS // COMMAND PALETTE
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPaletteOpen(false)}
            className="pixel-btn !min-h-[34px] !px-2.5 !py-1 text-xs"
            aria-label="Close terminal palette"
          >
            [ESC]
          </button>
        </div>

        <div className="pixel-box-dark mt-3 max-h-56 overflow-y-auto p-3 font-pixel-term text-lg leading-snug">
          {logs.map((entry) => (
            <p
              key={entry.id}
              className={
                entry.kind === "cmd"
                  ? "text-[var(--gold-bright)]"
                  : entry.kind === "ok"
                    ? "text-[var(--accent)]"
                    : entry.kind === "err"
                      ? "text-[var(--warm)]"
                      : "text-[var(--ink)]"
              }
            >
              {entry.text}
            </p>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runCommand(input);
          }}
          className="mt-3 flex items-center gap-2 border-2 border-[var(--accent)] bg-[var(--surface-2)] px-3 py-2"
        >
          <span className="font-pixel-term text-xl text-[var(--accent)]">root@yazid:~#</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (e.g. help, cd /lab, theme amber)"
            aria-label="Terminal command input"
            className="w-full bg-transparent font-pixel-term text-xl text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button type="submit" className="pixel-btn pixel-btn-primary !min-h-[36px] !px-3 text-xs">
            RUN
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => void runCommand(cmd)}
              className="border-2 border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-pixel-ui text-xs text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
