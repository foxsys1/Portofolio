interface CalloutArrowProps {
  direction?: "down-left" | "down-right" | "subline-curve";
  className?: string;
}

export default function CalloutArrow({
  direction = "down-right",
  className = "",
}: CalloutArrowProps) {
  if (direction === "subline-curve") {
    return (
      <svg
        width={48}
        height={108}
        viewBox="0 0 48 108"
        fill="none"
        aria-hidden="true"
        data-svg-mark="callout-arrow"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M12 6 C36 22, 40 68, 16 98"
          stroke="#A85C33"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 87 L15 99 L26 95"
          stroke="#A85C33"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  const isLeft = direction === "down-left";

  return (
    <svg
      width={68}
      height={36}
      viewBox="0 0 84 44"
      fill="none"
      aria-hidden="true"
      data-svg-mark="callout-arrow"
      className={`pointer-events-none select-none ${className}`}
    >
      {isLeft ? (
        <>
          <path
            d="M74 6 C54 7, 30 14, 15 36"
            stroke="#A85C33"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 26 L14.5 36.5 L24.5 34"
            stroke="#A85C33"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <path
            d="M10 6 C30 7, 54 14, 69 36"
            stroke="#A85C33"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M71 26 L69.5 36.5 L59.5 34"
            stroke="#A85C33"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
