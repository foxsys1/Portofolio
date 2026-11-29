interface MarginDashProps {
  className?: string;
}

export default function MarginDash({ className = "" }: MarginDashProps) {
  return (
    <svg
      width={36}
      height={12}
      viewBox="0 0 36 12"
      fill="none"
      aria-hidden="true"
      data-svg-mark="margin-dash"
      className={`pointer-events-none shrink-0 select-none ${className}`}
    >
      <path
        d="M2 6.8 C9 5.1, 15.5 7.2, 21.5 6.0"
        stroke="#A85C33"
        strokeOpacity={0.45}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d="M25.2 6.2 C28.2 5.4, 31.2 6.6, 34 5.7"
        stroke="#A85C33"
        strokeOpacity={0.45}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d="M6.2 2.7 C9.8 2.0, 13.2 2.9, 16.4 2.2"
        stroke="#A85C33"
        strokeOpacity={0.24}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
