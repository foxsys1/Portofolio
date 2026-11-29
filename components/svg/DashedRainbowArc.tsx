interface DashedRainbowArcProps {
  className?: string;
}

// 9-row warm studio color ramp (outer -> inner): Terracotta -> Amber -> last 2 rows Teal
const WARM_ARC_COLORS = [
  "#A85C33",
  "#B4673C",
  "#C07547",
  "#CA8452",
  "#C08A2E",
  "#CB983E",
  "#D4A753",
  "#246B62",
  "#17625B",
] as const;

const CX = 540;
const CY = 470;
const START_RAD = (198 * Math.PI) / 180;
const END_RAD = (342 * Math.PI) / 180;

const ARC_RINGS = WARM_ARC_COLORS.map((color, index) => {
  const r = 448 - index * 24;
  const x1 = +(CX + r * Math.cos(START_RAD)).toFixed(1);
  const y1 = +(CY + r * Math.sin(START_RAD)).toFixed(1);
  const x2 = +(CX + r * Math.cos(END_RAD)).toFixed(1);
  const y2 = +(CY + r * Math.sin(END_RAD)).toFixed(1);
  const dashOffset = (index % 3) * 11;

  return {
    r,
    color,
    dashOffset,
    d: `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`,
  };
});

export default function DashedRainbowArc({
  className = "",
}: DashedRainbowArcProps) {
  return (
    <svg
      viewBox="0 0 760 490"
      fill="none"
      aria-hidden="true"
      data-svg-mark="dashed-rainbow-arc"
      className={`pointer-events-none select-none opacity-40 lg:opacity-55 ${className}`}
    >
      {ARC_RINGS.map((ring) => (
        <path
          key={ring.r}
          d={ring.d}
          stroke={ring.color}
          strokeWidth={6}
          strokeDasharray="16 12"
          strokeDashoffset={ring.dashOffset}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
