interface SteleCornerProps {
  position: "tl" | "tr" | "bl" | "br";
  tone?: "amphora" | "parchment" | "bronze";
  className?: string;
}

const ROTATION: Record<SteleCornerProps["position"], string> = {
  tl: "rotate-0",
  tr: "rotate-90",
  br: "rotate-180",
  bl: "-rotate-90",
};

const COLOR: Record<NonNullable<SteleCornerProps["tone"]>, string> = {
  amphora: "#191412",
  parchment: "#F6EFE4",
  bronze: "#D58E1A",
};

/**
 * Crisp 14x14 classical Greek stepped architectural corner bracket.
 */
export default function SteleCorner({
  position,
  tone = "amphora",
  className = "",
}: SteleCornerProps) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      data-svg-mark={`stele-corner-${position}`}
      className={`pointer-events-none select-none ${ROTATION[position]} ${className}`}
    >
      <path
        d="M1 13 V1 H13 M4 10 V4 H10"
        stroke={COLOR[tone]}
        strokeOpacity={tone === "amphora" ? 0.45 : 0.65}
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}
