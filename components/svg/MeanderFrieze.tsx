import { useId } from "react";

export type MeanderVariant =
  | "parchment-band"
  | "parchment-to-obsidian"
  | "obsidian-to-parchment";

interface MeanderFriezeProps {
  variant: MeanderVariant;
  className?: string;
}

/**
 * Full-bleed Greek Key (Meander) frieze seam using SVG <pattern>
 * so repeated architectural fretwork stays lightweight and razor sharp.
 */
export default function MeanderFrieze({
  variant,
  className = "",
}: MeanderFriezeProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const patternId = `meander-tile-${variant}-${safeId}`;

  const topFill =
    variant === "obsidian-to-parchment" ? "#191412" : "#F6EFE4";
  const bottomFill =
    variant === "parchment-to-obsidian" ? "#191412" : "#F6EFE4";
  const bandBg =
    variant === "parchment-band" ? "#EAE0D0" : "#241D1A";
  const keyStroke =
    variant === "parchment-band" ? "#8A5908" : "#D58E1A";
  const ruleStroke =
    variant === "parchment-band" ? "#191412" : "#BD383F";
  const accentDot =
    variant === "parchment-band" ? "#BD383F" : "#63BDBB";

  return (
    <div
      aria-hidden="true"
      data-svg-mark={`meander-${variant}`}
      className={`pointer-events-none relative w-full overflow-x-clip select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="block h-[44px] w-full"
        fill="none"
      >
        <defs>
          {/* Single 36x24 Greek key meander unit repeated via pattern */}
          <pattern
            id={patternId}
            width="36"
            height="24"
            patternUnits="userSpaceOnUse"
            y="10"
          >
            <rect width="36" height="24" fill={bandBg} />
            {/* Classic continuous Greek key spiral fret */}
            <path
              d="M0 20 H14 V6 H28 V16 H20 V11 H23 M28 20 H36"
              stroke={keyStroke}
              strokeWidth="2.1"
              strokeLinecap="square"
              strokeLinejoin="miter"
              fill="none"
            />
            <path
              d="M0 4 H36"
              stroke={keyStroke}
              strokeOpacity={0.35}
              strokeWidth="1"
            />
            <rect x="6" y="10" width="3" height="3" fill={accentDot} />
          </pattern>
        </defs>

        {/* Top and bottom ground strips */}
        <rect x="0" y="0" width="1440" height="10" fill={topFill} />
        <rect x="0" y="34" width="1440" height="10" fill={bottomFill} />

        {/* Meander frieze channel */}
        <rect x="0" y="10" width="1440" height="24" fill={`url(#${patternId})`} />

        {/* Architectural top and bottom hairline rules */}
        <line
          x1="0"
          y1="10"
          x2="1440"
          y2="10"
          stroke={ruleStroke}
          strokeOpacity={variant === "parchment-band" ? 0.24 : 0.7}
          strokeWidth="1.25"
        />
        <line
          x1="0"
          y1="34"
          x2="1440"
          y2="34"
          stroke={ruleStroke}
          strokeOpacity={variant === "parchment-band" ? 0.24 : 0.7}
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
