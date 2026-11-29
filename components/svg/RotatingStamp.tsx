interface RotatingStampProps {
  className?: string;
}

export default function RotatingStamp({ className = "" }: RotatingStampProps) {
  return (
    <div
      aria-hidden="true"
      data-svg-mark="rotating-stamp"
      className={`pointer-events-none select-none rounded-full border border-[#191613]/20 bg-[#FBF7F0] p-1 shadow-[0_6px_18px_-8px_rgba(25,22,19,0.22)] ${className}`}
    >
        <svg
        width={116}
        height={116}
        viewBox="0 0 132 132"
        fill="none"
        aria-hidden="true"
        className="block h-[110px] w-[110px]"
      >
        <defs>
          <path
            id="yazid-stamp-ring"
            d="M 66,66 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
          />
        </defs>

        {/* Rotating circular editorial ring */}
        <g className="animate-stamp-spin">
          <text
            fill="#191613"
            fontSize="13.5"
            letterSpacing="1.6"
            className="font-mono uppercase"
          >
            <textPath href="#yazid-stamp-ring" startOffset="0%">
              OPEN TO WORK · YOGYAKARTA ·
            </textPath>
          </text>
        </g>

        {/* Static inner concentric circle & terracotta registration crosshair */}
        <circle
          cx="66"
          cy="66"
          r="24"
          stroke="#191613"
          strokeOpacity={0.22}
          strokeWidth={1}
        />
        <circle
          cx="66"
          cy="66"
          r="4"
          fill="#17625B"
        />
        <path
          d="M66 51 V59 M66 73 V81 M51 66 H59 M73 66 H81"
          stroke="#A85C33"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
