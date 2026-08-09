"use client";

import React from "react";

interface CrestProps {
  size?: number;
  variant?: "full" | "icon-only";
  animated?: boolean;
  className?: string;
}

export default function Crest({
  size = 32,
  variant = "full",
  animated = false,
  className = "",
}: CrestProps) {
  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${
        animated ? "hover:scale-105 hover:drop-shadow-[0_0_12px_rgba(237,187,0,0.6)] transition-all duration-300" : ""
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? "animate-pulse-slow" : ""}
      >
        <defs>
          {/* Garnet Gradient */}
          <linearGradient id="barcaGarnet" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#A50044" />
            <stop offset="100%" stopColor="#7A0030" />
          </linearGradient>

          {/* Deep Blue Gradient */}
          <linearGradient id="barcaBlue" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#004D98" />
            <stop offset="100%" stopColor="#003166" />
          </linearGradient>

          {/* Gold Metallic Gradient */}
          <linearGradient id="barcaGold" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="50%" stopColor="#EDBB00" />
            <stop offset="100%" stopColor="#B38B00" />
          </linearGradient>

          {/* Diagonal Split Clip Path */}
          <clipPath id="leftDiagonal">
            <polygon points="0,0 50,0 50,100 0,100" />
          </clipPath>
          <clipPath id="rightDiagonal">
            <polygon points="50,0 100,0 100,100 50,100" />
          </clipPath>
        </defs>

        {/* Outer Shield Geometry */}
        {/* Diamond / Hexagonal Shield Contour */}
        <path
          d="M 50,4 L 92,24 L 92,62 L 50,96 L 8,62 L 8,24 Z"
          fill="url(#barcaGold)"
        />

        {/* Inner Shield Left (Garnet) */}
        <path
          d="M 50,8 L 88,26 L 88,60 L 50,92 L 12,60 L 12,26 Z"
          fill="url(#barcaGarnet)"
          clipPath="url(#leftDiagonal)"
        />

        {/* Inner Shield Right (Blue) */}
        <path
          d="M 50,8 L 88,26 L 88,60 L 50,92 L 12,60 L 12,26 Z"
          fill="url(#barcaBlue)"
          clipPath="url(#rightDiagonal)"
        />

        {/* Vertical Blaugrana Stripe Accents */}
        <rect x="25" y="24" width="8" height="48" fill="#004D98" opacity="0.8" />
        <rect x="67" y="24" width="8" height="48" fill="#A50044" opacity="0.8" />

        {/* Gold Center Divider Axis */}
        <line x1="50" y1="8" x2="50" y2="92" stroke="url(#barcaGold)" strokeWidth="2.5" />

        {/* Center Monogram / Pitch Circle Icon */}
        <circle cx="50" cy="50" r="18" fill="#0A0E1A" stroke="url(#barcaGold)" strokeWidth="3" />

        {/* Stylized TT Monogram */}
        <path
          d="M 38,42 H 46 V 62 H 42 V 46 H 38 V 42 Z M 54,42 H 62 V 62 H 58 V 46 H 54 V 42 Z"
          fill="url(#barcaGold)"
        />

        {/* Additional Gold Star Accent if Variant is Full */}
        {variant === "full" && (
          <polygon
            points="50,18 52.5,23 58,23 53.5,26.5 55,32 50,28.5 45,32 46.5,26.5 42,23 47.5,23"
            fill="url(#barcaGold)"
          />
        )}
      </svg>
    </div>
  );
}
