import { useId } from "react";

interface DoricPedimentProps {
  className?: string;
}

/**
 * Hand-authored Doric temple pediment and triglyph/metope entablature
 * framing the Hero illustration plate cleanly in its own block cell.
 */
export default function DoricPediment({ className = "" }: DoricPedimentProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const triglyphPatternId = `doric-triglyph-${safeId}`;

  return (
    <svg
      viewBox="0 0 600 68"
      fill="none"
      aria-hidden="true"
      data-svg-mark="doric-pediment"
      className={`pointer-events-none block h-auto w-full select-none ${className}`}
    >
      <defs>
        <pattern
          id={triglyphPatternId}
          width="48"
          height="16"
          patternUnits="userSpaceOnUse"
          y="50"
        >
          {/* Metope stone square */}
          <rect width="48" height="16" fill="#FBF7F0" />
          {/* Terracotta rosette dot inside metope */}
          <circle cx="32" cy="8" r="2.2" fill="#BD383F" />
          {/* Triglyph triple-fluted block */}
          <rect x="0" y="0" width="16" height="16" fill="#EAE0D0" />
          <line x1="4" y1="2" x2="4" y2="14" stroke="#191412" strokeWidth="1.2" />
          <line x1="8" y1="2" x2="8" y2="14" stroke="#191412" strokeWidth="1.2" />
          <line x1="12" y1="2" x2="12" y2="14" stroke="#191412" strokeWidth="1.2" />
        </pattern>
      </defs>

      {/* Outer triangular pediment cornice */}
      <polygon
        points="4,46 300,6 596,46"
        fill="#EAE0D0"
        stroke="#191412"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />

      {/* Inner recessed tympanum triangle */}
      <polygon
        points="46,42 300,13 554,42"
        fill="#191412"
      />

      {/* Cut-paper Hephaestus sun disc & olive rays inside tympanum */}
      <circle cx="300" cy="31" r="8" fill="#D58E1A" />
      <circle cx="300" cy="31" r="3.5" fill="#BD383F" />
      <path
        d="M270 34 C279 27, 286 26, 290 31 M330 34 C321 27, 314 26, 310 31"
        stroke="#F6EFE4"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M236 37 H262 M338 37 H364"
        stroke="#D58E1A"
        strokeWidth="1.4"
        strokeLinecap="square"
      />

      {/* Apex acroterion diamond */}
      <polygon points="300,0 306,6 300,12 294,6" fill="#BD383F" />

      {/* Architrave molding bar */}
      <rect
        x="0"
        y="46"
        width="600"
        height="4"
        fill="#D58E1A"
      />

      {/* Triglyph and metope frieze band */}
      <rect
        x="0"
        y="50"
        width="600"
        height="16"
        fill={`url(#${triglyphPatternId})`}
      />

      {/* Crisp amphora ink base rule */}
      <line
        x1="0"
        y1="50"
        x2="600"
        y2="50"
        stroke="#191412"
        strokeWidth="1.2"
      />
      <line
        x1="0"
        y1="67"
        x2="600"
        y2="67"
        stroke="#191412"
        strokeWidth="1.5"
      />
    </svg>
  );
}
