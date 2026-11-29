interface WaveDividerProps {
  variant: "hero-horizon" | "light-to-dark" | "dark-to-light";
  flip?: boolean;
  className?: string;
}

const WAVE_PALETTES = {
  "hero-horizon": {
    topBg: "bg-[#F4EFE6]",
    back: "#EAE3D6",
    backStroke: "rgba(25, 22, 19, 0.14)",
    mid: "#FBF7F0",
    midStroke: "rgba(168, 92, 51, 0.24)",
    front: "#F4EFE6",
    frontStroke: "rgba(25, 22, 19, 0.16)",
    heightClass: "h-[92px] sm:h-[118px] lg:h-[136px]",
  },
  "light-to-dark": {
    topBg: "bg-[#F4EFE6]",
    back: "#EAE3D6",
    backStroke: "rgba(25, 22, 19, 0.14)",
    mid: "#F4EFE6",
    midStroke: "rgba(168, 92, 51, 0.22)",
    front: "#17140F",
    frontStroke: "rgba(237, 230, 216, 0.12)",
    heightClass: "h-[104px] sm:h-[138px] lg:h-[168px]",
  },
  "dark-to-light": {
    topBg: "bg-[#17140F]",
    back: "#2E271E",
    backStroke: "rgba(237, 230, 216, 0.16)",
    mid: "#EAE3D6",
    midStroke: "rgba(168, 92, 51, 0.24)",
    front: "#F4EFE6",
    frontStroke: "rgba(25, 22, 19, 0.14)",
    heightClass: "h-[104px] sm:h-[138px] lg:h-[168px]",
  },
} as const;

const BACK_CREST =
  "M0 86 C125 6, 245 14, 360 78 C468 136, 560 8, 696 34 C824 58, 902 142, 1036 90 C1150 46, 1236 6, 1344 54 C1392 76, 1420 98, 1440 84";
const MID_CREST =
  "M0 124 C146 52, 268 156, 412 104 C536 60, 628 42, 764 114 C884 176, 984 56, 1118 82 C1232 104, 1312 158, 1396 112 C1416 102, 1430 96, 1440 100";
const FRONT_CREST =
  "M0 166 C152 108, 286 92, 428 148 C562 200, 678 100, 816 128 C948 154, 1042 204, 1172 142 C1274 94, 1364 128, 1440 160";

export default function WaveDivider({
  variant,
  flip = false,
  className = "",
}: WaveDividerProps) {
  const palette = WAVE_PALETTES[variant];

  return (
    <div
      aria-hidden="true"
      data-svg-mark="wave-divider"
      data-variant={variant}
      className={`pointer-events-none relative z-[35] -my-px w-full overflow-hidden select-none ${palette.topBg} ${className}`}
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block w-full ${palette.heightClass} ${
          flip ? "-scale-x-100" : ""
        }`}
      >
        {/* Back irregular ridge */}
        <path
          d={`${BACK_CREST} L1440 200 L0 200 Z`}
          fill={palette.back}
        />
        <path
          d={BACK_CREST}
          fill="none"
          stroke={palette.backStroke}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />

        {/* Mid phase-shifted organic contour */}
        <path
          d={`${MID_CREST} L1440 200 L0 200 Z`}
          fill={palette.mid}
        />
        <path
          d={MID_CREST}
          fill="none"
          stroke={palette.midStroke}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />

        {/* Front horizon matching following band fill */}
        <path
          d={`${FRONT_CREST} L1440 200 L0 200 Z`}
          fill={palette.front}
        />
        <path
          d={FRONT_CREST}
          fill="none"
          stroke={palette.frontStroke}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
