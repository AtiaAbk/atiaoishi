"use client";

import React from "react";

export type StencilChar = "A" | "T" | "I" | "S" | "N" | "J" | "D";

const GLYPH_PATHS: Record<StencilChar, string[]> = {
  // Matches reference A: slanted apex, diagonal chamfered shoulders, open left crossbar stencil cut
  A: [
    "M38 6 L64 6 L90 94 L68 94 L51 28 L33 94 L11 94 Z",
    "M42 54 L67 54 L72 70 L37 70 Z",
  ],
  // Matches reference T: wide chamfered top bar (left & right angled cuts), sturdy centered stem
  T: [
    "M12 6 L92 6 L85 25 L61 25 L61 94 L40 94 L40 25 L6 25 Z",
  ],
  // Matches reference I: vertical slab with clipped top-left & notched bottom-right step
  I: [
    "M43 6 L66 6 L66 80 L55 94 L34 94 L34 22 Z",
  ],
  // Matching mechanical stencil S: chamfered terminals with crisp horizontal mid stencil cut
  S: [
    "M24 6 L82 6 L75 24 L35 24 L31 38 L78 38 L86 50 L80 82 L68 94 L14 94 L21 76 L62 76 L66 56 L20 56 L12 44 L18 18 Z",
  ],
  // Matching mechanical stencil N: chamfered vertical bars with floating diagonal bridge
  N: [
    "M14 6 L34 6 L34 94 L14 94 Z",
    "M66 6 L86 6 L86 94 L66 94 Z",
    "M38 14 L54 14 L63 86 L47 86 Z",
  ],
  // Matching mechanical stencil J: clipped top bar with chamfered lower hook
  J: [
    "M54 6 L76 6 L76 76 L58 94 L24 94 L14 82 L20 68 L32 76 L54 76 Z",
  ],
  // Matching mechanical stencil D: flat left slab with chamfered outer curve
  D: [
    "M14 6 L34 6 L34 94 L14 94 Z",
    "M38 6 L64 6 L86 24 L86 76 L64 94 L38 94 L38 76 L58 76 L66 68 L66 32 L58 24 L38 24 Z",
  ],
};

interface MechanicalStencilLetterProps {
  char: StencilChar;
  size: number;
  gradId: string;
}

export function MechanicalStencilLetter({
  char,
  size,
  gradId,
}: MechanicalStencilLetterProps) {
  const paths = GLYPH_PATHS[char];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="block overflow-visible"
      style={{
        transform: "skewX(-6deg)",
        filter:
          "drop-shadow(-1px -1px 0px rgba(255,255,255,0.06)) drop-shadow(3px 5px 8px rgba(8,8,8,0.72))",
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#454545" />
          <stop offset="50%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#1b1b1b" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.2"
          strokeLinejoin="miter"
        />
      ))}
    </svg>
  );
}
