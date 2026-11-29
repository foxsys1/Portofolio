export default function GrainOverlay() {
  return (
    <svg
      aria-hidden="true"
      data-svg-mark="grain-overlay"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.045] mix-blend-multiply select-none"
    >
      <filter id="global-paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.78"
          numOctaves={3}
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#global-paper-grain)" />
    </svg>
  );
}
