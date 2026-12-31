"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

interface RainDrop {
  left: string;
  height: number;
  duration: string;
  delay: string;
}

interface SporeMote {
  left: string;
  top: string;
  size: number;
  tone: "bone" | "ochre";
  duration: string;
  delay: string;
}

const RAIN_DROPS: RainDrop[] = [
  { left: "4%", height: 22, duration: "2.1s", delay: "-0.3s" },
  { left: "11%", height: 30, duration: "2.6s", delay: "-1.1s" },
  { left: "18%", height: 18, duration: "1.9s", delay: "-0.7s" },
  { left: "26%", height: 28, duration: "2.4s", delay: "-1.8s" },
  { left: "34%", height: 20, duration: "2.2s", delay: "-0.5s" },
  { left: "42%", height: 32, duration: "2.8s", delay: "-1.5s" },
  { left: "49%", height: 24, duration: "2.0s", delay: "-0.9s" },
  { left: "57%", height: 26, duration: "2.5s", delay: "-2.1s" },
  { left: "65%", height: 19, duration: "2.3s", delay: "-0.4s" },
  { left: "73%", height: 29, duration: "2.7s", delay: "-1.3s" },
  { left: "80%", height: 21, duration: "1.95s", delay: "-0.8s" },
  { left: "87%", height: 31, duration: "2.55s", delay: "-1.6s" },
  { left: "92%", height: 20, duration: "2.15s", delay: "-0.2s" },
  { left: "97%", height: 25, duration: "2.45s", delay: "-1.9s" },
];

const SPORE_MOTES: SporeMote[] = [
  { left: "8%", top: "18%", size: 4, tone: "bone", duration: "5.2s", delay: "-0.8s" },
  { left: "16%", top: "62%", size: 4, tone: "ochre", duration: "6.1s", delay: "-2.1s" },
  { left: "28%", top: "30%", size: 4, tone: "bone", duration: "4.8s", delay: "-1.4s" },
  { left: "39%", top: "76%", size: 4, tone: "ochre", duration: "5.8s", delay: "-0.5s" },
  { left: "52%", top: "22%", size: 4, tone: "bone", duration: "6.4s", delay: "-3.0s" },
  { left: "63%", top: "54%", size: 4, tone: "ochre", duration: "5.1s", delay: "-1.7s" },
  { left: "74%", top: "28%", size: 4, tone: "bone", duration: "5.9s", delay: "-2.5s" },
  { left: "84%", top: "68%", size: 4, tone: "ochre", duration: "4.9s", delay: "-0.9s" },
  { left: "91%", top: "40%", size: 4, tone: "bone", duration: "6.2s", delay: "-3.2s" },
  { left: "46%", top: "86%", size: 4, tone: "bone", duration: "5.5s", delay: "-1.2s" },
];

export default function RainWorldBackdrop() {
  const { theme } = useTheme();
  const farLayerRef = useRef<HTMLDivElement | null>(null);
  const nearLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const updateParallax = () => {
      const y = window.scrollY || 0;
      if (farLayerRef.current) {
        farLayerRef.current.style.transform = `translate3d(0, ${Math.round(y * -0.05)}px, 0)`;
      }
      if (nearLayerRef.current) {
        nearLayerRef.current.style.transform = `translate3d(0, ${Math.round(y * -0.12)}px, 0)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isLight = theme === "light";
  const ruinsUrl = isLight
    ? "/assets/rw-ui/parallax-ruins-light.png"
    : "/assets/rw-ui/parallax-ruins-dark.png";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Shaded Concrete / Sky Islands Overcast Sky */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background: isLight
            ? "linear-gradient(180deg, #CBC5B9 0%, #D7D2C7 46%, #CFC9BD 100%)"
            : "linear-gradient(180deg, #07080A 0%, #0A0B0D 45%, #111318 100%)",
        }}
      />

      {/* Layer 1b: Subtle Neutral Pixel Dither */}
      <div className="rw-dither-overlay absolute inset-0" />

      {/* Layer 2: Distant Ruins Silhouette (Subtle Scroll Parallax) */}
      <div
        ref={farLayerRef}
        className="pixelated absolute inset-x-0 bottom-20 h-[240px]"
        style={{
          backgroundImage: `url("${ruinsUrl}")`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "bottom -320px left",
          backgroundSize: "768px 240px",
          opacity: isLight ? 0.28 : 0.34,
          willChange: "transform",
        }}
      />

      {/* Layer 3: Near Industrial Truss / Megastructure Skyline */}
      <div
        ref={nearLayerRef}
        className="pixelated absolute inset-x-0 bottom-0 h-[240px]"
        style={{
          backgroundImage: `url("${ruinsUrl}")`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "bottom left",
          backgroundSize: "640px 240px",
          opacity: isLight ? 0.58 : 0.72,
          willChange: "transform",
        }}
      />

      {/* Bottom Atmospheric Fog Veil */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: isLight
            ? "linear-gradient(to top, rgba(215, 210, 199, 0.88), transparent)"
            : "linear-gradient(to top, rgba(10, 11, 13, 0.9), transparent)",
        }}
      />

      {/* Layer 4: Muted Ash-Mist Pixel Rain Streaks */}
      {RAIN_DROPS.map((drop, idx) => (
        <span
          key={`rain-${idx}`}
          className="pixel-rain-drop absolute top-0 block w-[2px]"
          style={{
            left: drop.left,
            height: `${drop.height}px`,
            animationDuration: drop.duration,
            animationDelay: drop.delay,
            backgroundColor: isLight
              ? "rgba(92, 87, 81, 0.22)"
              : "rgba(169, 164, 178, 0.22)",
          }}
        />
      ))}

      {/* Layer 5: Floating Bone-Mist & Aged Ochre Spore Motes */}
      {SPORE_MOTES.map((mote, idx) => (
        <span
          key={`spore-${idx}`}
          className="spore-mote absolute block"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDuration: mote.duration,
            animationDelay: mote.delay,
            backgroundColor:
              mote.tone === "bone"
                ? isLight
                  ? "rgba(92, 87, 81, 0.3)"
                  : "rgba(234, 230, 223, 0.34)"
                : isLight
                  ? "rgba(125, 93, 34, 0.34)"
                  : "rgba(184, 150, 90, 0.38)",
          }}
        />
      ))}
    </div>
  );
}
