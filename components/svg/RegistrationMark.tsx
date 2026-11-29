interface RegistrationMarkProps {
  className?: string;
}

export default function RegistrationMark({
  className = "",
}: RegistrationMarkProps) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      data-svg-mark="registration-mark"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M7 1 V13 M1 7 H13"
        stroke="currentColor"
        strokeWidth={1}
        strokeOpacity={0.4}
      />
    </svg>
  );
}
