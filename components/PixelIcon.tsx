import React from "react";

export type PixelIconName =
  | "github"
  | "linkedin"
  | "mail"
  | "terminal"
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-left"
  | "theme-phosphor"
  | "theme-amber"
  | "sound-on"
  | "sound-off"
  | "crt-on"
  | "crt-off"
  | "play"
  | "pause"
  | "copy"
  | "check"
  | "alert"
  | "shield"
  | "status-online"
  | "status-warn"
  | "status-error"
  | "pin"
  | "clock"
  | "grad"
  | "search";

interface PixelIconProps {
  name: PixelIconName;
  size?: 16 | 20 | 24 | 32;
  className?: string;
}

export default function PixelIcon({
  name,
  size = 16,
  className = "",
}: PixelIconProps) {
  return (
    <img
      src={`/pixel/icons/icon-${name}.png`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={`pixelated inline-block shrink-0 select-none ${className}`}
    />
  );
}
