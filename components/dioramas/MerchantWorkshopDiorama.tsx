"use client";

import { motion } from "framer-motion";
import KraftStageFrame from "@/components/dioramas/KraftStageFrame";

export default function MerchantWorkshopDiorama({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <KraftStageFrame
      ratio="16/10"
      caption={
        compact
          ? undefined
          : "Plate V · Mediterranean Merchant & Housing Craft: KosCheck Flutter client and GDGOC backend APIs."
      }
    >
      {(tilt, reducedMotion) => (
        <>
          <motion.img
            src="/assets/dioramas/workshop-backdrop-v2.webp"
            alt="Warm Aegean sunset courtyard over coastal mountain terrace"
            animate={{
              x: reducedMotion ? 0 : -tilt.x * 0.5,
              y: reducedMotion ? 0 : -tilt.y * 0.5,
              scale: 1.03,
            }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241A13]/62 via-[#241A13]/14 to-transparent"
          />

          <motion.svg
            viewBox="0 0 960 600"
            className="pointer-events-none relative z-10 h-full w-full"
            aria-hidden="true"
            animate={{
              x: reducedMotion ? 0 : tilt.x * 0.65,
              y: reducedMotion ? 0 : tilt.y * 0.5,
            }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <defs>
              <filter id="workshop-cut-shadow" x="-15%" y="-15%" width="130%" height="135%">
                <feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#1C1510" floodOpacity="0.42" />
              </filter>
            </defs>

            {/* Limestone Harbor Quay Base */}
            <path
              d="M0 472 L960 472 L960 600 L0 600 Z"
              fill="#D7C3A3"
              opacity="0.9"
            />
            <line x1="0" y1="472" x2="960" y2="472" stroke="#3A281A" strokeWidth="3.5" />

            {/* KosCheck Architectural Housing Blueprint Tablet */}
            <motion.g
              filter="url(#workshop-cut-shadow)"
              animate={
                reducedMotion ? undefined : { y: [0, -8, 0] }
              }
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect
                x="164"
                y="182"
                width="268"
                height="278"
                rx="14"
                fill="#FAF4E8"
                stroke="#241A13"
                strokeWidth="4"
              />
              <rect
                x="186"
                y="206"
                width="224"
                height="134"
                rx="8"
                fill="#D5E0D6"
                stroke="#355446"
                strokeWidth="2.5"
              />
              {/* Cut-Paper Mediterranean House Elevation */}
              <polygon
                points="232,276 298,230 364,276"
                fill="#A43828"
                stroke="#241A13"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="246"
                y="276"
                width="104"
                height="50"
                fill="#FAF4E8"
                stroke="#241A13"
                strokeWidth="3"
              />
              <rect
                x="286"
                y="294"
                width="24"
                height="32"
                rx="12"
                fill="#544132"
              />
              {/* Verified Inspection Rows */}
              <circle cx="204" cy="368" r="10" fill="#355446" />
              <line x1="228" y1="368" x2="394" y2="368" stroke="#544132" strokeWidth="5" strokeLinecap="round" />
              <circle cx="204" cy="404" r="10" fill="#9E6818" />
              <line x1="228" y1="404" x2="366" y2="404" stroke="#544132" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
            </motion.g>

            {/* Golden REST Contract Signal Arc */}
            <motion.path
              d="M 432 308 C 495 256, 560 256, 618 308"
              fill="none"
              stroke="#FFE082"
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeLinecap="round"
              animate={
                reducedMotion ? undefined : { strokeDashoffset: [36, 0] }
              }
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />

            {/* Right Trade Amphora & Rocking Brass Merchant Compass (GDGOC API & Storefront) */}
            <g filter="url(#workshop-cut-shadow)">
              {/* Terracotta Trade Amphora */}
              <path
                d="M674 286 L746 286 L732 316 C776 348 774 434 728 472 L692 472 C646 434 644 348 688 316 Z"
                fill="#A43828"
                stroke="#241A13"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M676 312 C640 318 640 374 670 380 M744 312 C780 318 780 374 750 380"
                fill="none"
                stroke="#241A13"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path d="M666 376 L754 376" stroke="#D69A48" strokeWidth="6" strokeLinecap="round" />

              {/* Gently Rocking Brass Merchant Dividers Compass */}
              <motion.g
                style={{ transformOrigin: "618px 256px" }}
                animate={
                  reducedMotion ? undefined : { rotate: [-6, 6, -6] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="618" cy="256" r="18" fill="#D69A48" stroke="#241A13" strokeWidth="3.5" />
                <path
                  d="M610 272 L568 468 L586 468 L618 286 L650 468 L668 468 L626 272 Z"
                  fill="#C48528"
                  stroke="#241A13"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="618" cy="256" r="6" fill="#241A13" />
              </motion.g>
            </g>
          </motion.svg>
        </>
      )}
    </KraftStageFrame>
  );
}
