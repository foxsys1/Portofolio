"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SHELTER_ROUTES } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";
import PixelIcon from "@/components/PixelIcon";

const SLUG_LORE_LINES = [
  "Cycle 402: Dual-node Linux cluster humming on 3.2 GiB RAM, $0.00 spent.",
  "CatBoost hit 0.7491 on 3,799 dated Lichess games. Zero leakage.",
  "Press Play on Estranged: Slash's solo drops right around 0:11.",
  "Layered Go/Gin in dune-api with explicit handlers, services, and JWT auth.",
  "Dead free endpoints get quarantined for 24h so 429s never stall workflows.",
  "Drag any 3D model below to orbit and click to trigger a light pulse.",
];

const SENTINEL_LINES = [
  "PROBES GREEN",
  "$0.00 MESH UP",
  "2 NODES ONLINE",
  "CYCLE 402 OK",
];

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function SlugBytePatrol({
  variant = "hero",
}: {
  variant?: "hero" | "footer";
}) {
  const { bossModalOpen, deckPlaying, sfx } = useTheme();
  const reducedMotion = usePrefersReducedMotion();

  const size = variant === "hero" ? 64 : 48;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(variant === "hero" ? 48 : 28);
  const dirRef = useRef<1 | -1>(1);
  const modeRef = useRef<"walk" | "idle">("walk");
  const modeTimerRef = useRef(2600);
  const animTimerRef = useRef(0);
  const walkIdxRef = useRef(0);

  const [x, setX] = useState(variant === "hero" ? 48 : 28);
  const [trackWidth, setTrackWidth] = useState(640);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [frame, setFrame] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [musicBob, setMusicBob] = useState(false);
  const [dialogueIdx, setDialogueIdx] = useState<number | null>(null);

  const hoveredRef = useRef(false);
  const bossRef = useRef(bossModalOpen);
  const musicRef = useRef(deckPlaying);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    bossRef.current = bossModalOpen;
  }, [bossModalOpen]);

  useEffect(() => {
    musicRef.current = deckPlaying;
  }, [deckPlaying]);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (ts: number) => {
      const dt = Math.min(80, ts - lastTs);
      lastTs = ts;

      const currentWidth = trackRef.current?.clientWidth ?? 360;
      setTrackWidth((prev) => (prev === currentWidth ? prev : currentWidth));
      const minX = 12;
      const maxX = Math.max(minX + 24, currentWidth - size - 16);

      if (bossRef.current) {
        setFrame(7);
        setMusicBob(false);
      } else if (hoveredRef.current) {
        setFrame(6);
        setMusicBob(false);
      } else if (musicRef.current) {
        animTimerRef.current += dt;
        if (animTimerRef.current >= 220) {
          animTimerRef.current = 0;
          walkIdxRef.current = (walkIdxRef.current + 1) % 4;
          const grooveFrames = [0, 6, 1, 6];
          setFrame(grooveFrames[walkIdxRef.current] ?? 0);
          setMusicBob(walkIdxRef.current % 2 === 1);
        }
      } else {
        setMusicBob(false);
        modeTimerRef.current -= dt;
        if (modeTimerRef.current <= 0) {
          if (modeRef.current === "walk") {
            modeRef.current = "idle";
            modeTimerRef.current = 1800 + Math.random() * 1400;
            animTimerRef.current = 0;
            setFrame(0);
          } else {
            modeRef.current = "walk";
            modeTimerRef.current = 2800 + Math.random() * 2400;
            if (Math.random() < 0.35) {
              dirRef.current = dirRef.current === 1 ? -1 : 1;
              setFacing(dirRef.current);
            }
          }
        }

        if (modeRef.current === "walk") {
          const speed = variant === "hero" ? 0.036 : 0.028;
          let nextX = posRef.current + dirRef.current * speed * dt;
          if (nextX >= maxX) {
            nextX = maxX;
            dirRef.current = -1;
            setFacing(-1);
          } else if (nextX <= minX) {
            nextX = minX;
            dirRef.current = 1;
            setFacing(1);
          }
          posRef.current = nextX;
          const snapped = Math.round(nextX);
          setX((prev) => (prev === snapped ? prev : snapped));

          animTimerRef.current += dt;
          if (animTimerRef.current >= 145) {
            animTimerRef.current = 0;
            walkIdxRef.current = (walkIdxRef.current + 1) % 4;
            setFrame(2 + walkIdxRef.current);
          }
        } else {
          animTimerRef.current += dt;
          if (animTimerRef.current >= 520) {
            animTimerRef.current = 0;
            walkIdxRef.current = (walkIdxRef.current + 1) % 2;
            setFrame(walkIdxRef.current);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, size, variant]);

  useEffect(() => {
    if (dialogueIdx === null) return;
    const t = window.setTimeout(() => setDialogueIdx(null), 6500);
    return () => window.clearTimeout(t);
  }, [dialogueIdx]);

  const handleClick = () => {
    sfx("coin");
    if (trackRef.current) {
      setTrackWidth(trackRef.current.clientWidth);
    }
    setHopping(true);
    window.setTimeout(() => setHopping(false), 260);
    setDialogueIdx((prev) =>
      prev === null ? 0 : (prev + 1) % SLUG_LORE_LINES.length
    );
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHovered(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const cursorX = e.clientX;
    const centerX = rect.left + rect.width / 2;
    const nextFacing: 1 | -1 = cursorX < centerX ? -1 : 1;
    dirRef.current = nextFacing;
    setFacing(nextFacing);
  };

  const activeFrame = bossModalOpen ? 7 : frame;
  const isNarrowTrack = trackWidth > 0 && trackWidth < 520;
  const balloonNearRight = trackWidth > 0 && x > trackWidth - 360;
  const balloonWidth = variant === "hero" ? 300 : 280;
  const heroBalloonLeft = balloonNearRight
    ? Math.max(8, x - balloonWidth - 14)
    : Math.min(Math.max(8, x + size + 14), Math.max(8, trackWidth - balloonWidth - 8));
  const balloonTailClass =
    variant === "hero"
      ? isNarrowTrack
        ? "rw-balloon-tail-up"
        : balloonNearRight
          ? "rw-balloon-tail-right"
          : "rw-balloon-tail-left"
      : "rw-balloon-tail-down";

  return (
    <div
      ref={trackRef}
      className={`relative w-full select-none ${
        variant === "hero" ? "h-12 sm:h-14" : "h-10 sm:h-11"
      }`}
    >
      {variant === "hero" && (
        <div className="pointer-events-none absolute right-2 bottom-2 hidden items-center gap-1.5 text-[10px] font-bold tracking-widest text-[var(--text-secondary)] uppercase sm:flex">
          <span
            className="inline-block h-2 w-2"
            style={{
              backgroundColor: bossModalOpen
                ? "var(--accent-rust)"
                : deckPlaying
                  ? "var(--accent-ochre)"
                  : "var(--accent-rain)",
            }}
          />
          <span>
            {bossModalOpen
              ? "SLUG-BYTE: HUDDLE"
              : deckPlaying
                ? "SLUG-BYTE: JAMMING"
                : "SLUG-BYTE: CLICK TO CHAT"}
          </span>
        </div>
      )}

      {dialogueIdx !== null && (
        <div
          role="status"
          className={`rw-balloon ${balloonTailClass} absolute z-30 p-3 text-xs leading-relaxed ${
            variant === "hero" && isNarrowTrack
              ? "inset-x-2"
              : "w-[260px] max-w-[calc(100vw-3rem)] sm:w-[300px]"
          } ${variant !== "hero" && balloonNearRight ? "right-2" : ""}`}
          style={
            variant === "hero"
              ? isNarrowTrack
                ? { top: "calc(100% + 10px)" }
                : { top: "-4px", left: `${heroBalloonLeft}px` }
              : {
                  bottom: `${size - 4}px`,
                  ...(balloonNearRight ? {} : { left: `${Math.max(4, x - 12)}px` }),
                }
          }
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="font-rpg text-[11px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase">
              SLUG-BYTE {"//"} {dialogueIdx + 1}/{SLUG_LORE_LINES.length}
            </span>
            <button
              type="button"
              onClick={() => setDialogueIdx(null)}
              aria-label="Close Slug-Byte dialogue"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <PixelIcon name="close" size={12} />
            </button>
          </div>
          <p className="text-[11px] text-[var(--text-primary)] sm:text-xs">
            {SLUG_LORE_LINES[dialogueIdx]}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setHovered(false)}
        aria-label="Interact with Slug-Byte companion"
        title="Click Slug-Byte for homelab & ML lore"
        className="absolute bottom-[-8px] z-20 block border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--border-active)]"
        style={{
          left: `${x}px`,
          width: `${size}px`,
          height: `${size}px`,
          transform: `translateY(${hopping ? -10 : musicBob ? -3 : 0}px)`,
          transition: "transform 110ms steps(2, end)",
          filter: hovered
            ? "drop-shadow(0 0 6px rgba(234, 230, 223, 0.5))"
            : bossModalOpen
              ? "drop-shadow(0 0 5px rgba(166, 93, 75, 0.65))"
              : "drop-shadow(0 2px 0 rgba(5, 6, 8, 0.72))",
        }}
      >
        <span
          aria-hidden="true"
          className="pixelated block h-full w-full"
          style={{
            backgroundImage: 'url("/assets/sprites/slug-byte-sheet.png")',
            backgroundRepeat: "no-repeat",
            backgroundSize: `${size * 8}px ${size}px`,
            backgroundPosition: `-${activeFrame * size}px 0px`,
            transform: facing === -1 ? "scaleX(-1)" : "scaleX(1)",
          }}
        />
      </button>
    </div>
  );
}

export function LanternMoteBadge() {
  const { visitedShelters, sfx } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [frame, setFrame] = useState(0);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % 4);
    }, 240);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const count = visitedShelters.length;
  const total = SHELTER_ROUTES.length;
  const size = 28;

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          sfx("powerup");
        }}
        aria-expanded={open}
        aria-label={`Shelter discovery map: ${count} of ${total} visited`}
        title={`Shelters visited: ${count}/${total}`}
        className="rw-btn rw-btn-stone h-10 px-2.5 text-[12px] leading-none"
      >
        <span
          aria-hidden="true"
          className="pixelated float-gentle inline-block shrink-0"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundImage: 'url("/assets/sprites/lantern-mote-sheet.png")',
            backgroundRepeat: "no-repeat",
            backgroundSize: `${size * 4}px ${size}px`,
            backgroundPosition: `-${frame * size}px 0px`,
          }}
        />
        <span className="font-bold tabular-nums text-[var(--accent-ochre)]">
          {count}/{total}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Shelter discovery checklist"
          className="rw-balloon rw-balloon-tail-up absolute right-0 top-[calc(100%+12px)] z-50 w-64 p-3.5"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[var(--border-muted)] pb-1.5">
            <span className="font-rpg text-[11px] font-bold tracking-wider text-[var(--accent-ochre)] uppercase">
              SHELTERS VISITED: {count} / {total}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close shelter checklist"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <PixelIcon name="close" size={12} />
            </button>
          </div>
          <ul className="space-y-1">
            {SHELTER_ROUTES.map((shelter) => {
              const visited = visitedShelters.includes(shelter.id);
              return (
                <li key={shelter.id}>
                  <Link
                    href={shelter.href}
                    onClick={() => {
                      sfx("nav");
                      setOpen(false);
                    }}
                    className="flex items-center justify-between gap-2 px-2 py-1 text-[11px] transition-colors hover:bg-[var(--bg-card)]"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`inline-flex h-4 w-4 items-center justify-center border ${
                          visited
                            ? "border-[var(--accent-moss)] bg-[var(--accent-moss)] text-[#0A0B0D]"
                            : "border-[var(--border-default)] bg-transparent text-transparent"
                        }`}
                      >
                        <PixelIcon name="check" size={10} />
                      </span>
                      <span className="truncate font-bold text-[var(--text-primary)]">
                        {shelter.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-[9px] text-[var(--text-secondary)]">
                      {shelter.code}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export function AlfredSentinelBadge({
  size = 64,
  compact = false,
}: {
  size?: number;
  compact?: boolean;
}) {
  const { sfx } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [frame, setFrame] = useState(0);
  const [sparking, setSparking] = useState(false);
  const [lineIdx, setLineIdx] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const sequence = [0, 1, 2, 1];
    let idx = 0;
    const id = window.setInterval(() => {
      idx = (idx + 1) % sequence.length;
      setFrame(sequence[idx] ?? 0);
    }, 340);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const handleClick = () => {
    sfx("confirm");
    setSparking(true);
    setLineIdx((prev) =>
      prev === null ? 0 : (prev + 1) % SENTINEL_LINES.length
    );
    window.setTimeout(() => setSparking(false), 620);
    window.setTimeout(() => setLineIdx(null), 2600);
  };

  const activeFrame = sparking ? 3 : frame;

  return (
    <div className="relative inline-flex items-center justify-center">
      {lineIdx !== null && !compact && (
        <span
          role="status"
          className="rw-slot pointer-events-none absolute -top-8 right-0 z-20 whitespace-nowrap px-2 py-0.5 text-[10px] font-bold text-[var(--accent-ochre)]"
        >
          {SENTINEL_LINES[lineIdx]}
        </span>
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-label="Ping Alfred Sentinel automaton"
        title="Click Alfred Sentinel for live check blip"
        className={`rw-panel-recessed flex items-center justify-center p-1 transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
          sparking ? "ring-1 ring-[var(--accent-ochre)]" : ""
        }`}
        style={{
          filter: sparking
            ? "drop-shadow(0 0 6px rgba(184, 150, 90, 0.55))"
            : undefined,
        }}
      >
        <span
          aria-hidden="true"
          className="pixelated block shrink-0"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundImage: 'url("/assets/sprites/alfred-sentinel-sheet.png")',
            backgroundRepeat: "no-repeat",
            backgroundSize: `${size * 4}px ${size}px`,
            backgroundPosition: `-${activeFrame * size}px 0px`,
          }}
        />
      </button>
    </div>
  );
}
