"use client";

import { useCrt } from "@/components/CrtProvider";

export default function CrtOverlay() {
  const { scanlines } = useCrt();
  if (!scanlines) return null;

  return (
    <div
      aria-hidden="true"
      className="crt-scanlines pointer-events-none fixed inset-0 z-50"
    />
  );
}
