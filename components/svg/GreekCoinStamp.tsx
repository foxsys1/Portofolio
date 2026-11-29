import { useId } from "react";

interface GreekCoinStampProps {
  className?: string;
}

/**
 * Ancient Greek drachma wax-seal coin stamp.
 * viewBox 120x120 rendered at 120x120 guarantees rendered textPath fontSize = 12.2px (>= 11.5px).
 */
export default function GreekCoinStamp({
  className = "",
}: GreekCoinStampProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const ringId = `greek-coin-ring-${safeId}`;

  return (
    <div
      aria-hidden="true"
      data-svg-mark="greek-coin-stamp"
      className={`pointer-events-none inline-flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full border border-[#191412]/20 bg-[#FBF7F0] select-none ${className}`}
    >
      <svg
        width={120}
        height={120}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="block h-[120px] w-[120px]"
      >
        <defs>
          <path
            id={ringId}
            d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>

        {/* Outer struck-coin dotted rim */}
        <circle
          cx="60"
          cy="60"
          r="55"
          stroke="#D58E1A"
          strokeWidth="1.2"
          strokeDasharray="2.5 3.5"
        />

        {/* Slowly spinning classical inscription ring (28s linear) */}
        <g className="animate-coin-spin">
          <text
            fill="#191412"
            fontSize="12.2"
            letterSpacing="1.35"
            className="font-mono uppercase"
          >
            <textPath href={`#${ringId}`} startOffset="0%">
              YOGYAKARTA · AI/ML · UGM ·
            </textPath>
          </text>
        </g>

        {/* Inner hammered medallion ring */}
        <circle
          cx="60"
          cy="60"
          r="25"
          fill="#EAE0D0"
          stroke="#191412"
          strokeOpacity={0.28}
          strokeWidth="1.1"
        />

        {/* Stylized Hephaestus anvil + spark emblem */}
        <path
          d="M48 64 H72 L68 70 H52 L48 64 Z"
          fill="#191412"
        />
        <path
          d="M54 57 H66 V64 H54 Z"
          fill="#BD383F"
        />
        <circle cx="60" cy="50" r="3" fill="#2B5B51" />
        <path
          d="M60 42 V45 M52 46 L54.5 48.5 M68 46 L65.5 48.5"
          stroke="#8A5908"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
