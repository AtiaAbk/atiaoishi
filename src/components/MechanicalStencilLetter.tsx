"use client";

import React from "react";

export type StencilChar = "A" | "T" | "I" | "S" | "N" | "J" | "D";

/**
 * Custom upright geometric mechanical stencil display glyphs modeled directly
 * on the reference ATIA lettering: straight vertical stems (0 deg), bold ~21px
 * stroke weight on a 100x100 grid, parallel diagonal end-cuts, and clean
 * stencil gaps shared uniformly across A, T, I, S, N, J, and D.
 */
const GLYPH_PATHS: Record<StencilChar, string[]> = {
  // Exact A: narrow chamfered apex, straight-tapered legs, right-attached crossbar with slanted left gap
  A: [
    "M39 5 L61 5 L63 8 L90 95 L68 95 L50 28 L32 95 L10 95 L37 8 Z",
    "M46 57 L68 57 L74 75 L40 75 Z",
  ],
  // Exact T: straight vertical stem with parallel forward-slant (/) cuts on both ends of the top bar
  T: [
    "M14 5 L92 5 L84 26 L61 26 L61 95 L39 95 L39 26 L6 26 Z",
  ],
  // Exact I: straight vertical slab with large top-left chamfer, subtle top-right step, and bottom-right chamfer
  I: [
    "M49 5 L66 5 L66 15 L62 21 L62 84 L51 95 L38 95 L38 22 Z",
  ],
  // Matching S: upright vertical outer walls, uniform 21px weight, parallel diagonal cuts & center stencil break
  S: [
    "M27 5 L86 5 L78 25 L35 25 L35 40 L76 40 L84 52 L84 80 L70 95 L14 95 L22 75 L63 75 L63 59 L22 59 L14 47 L14 19 Z",
  ],
  // Matching N: straight vertical slabs with chamfered floating diagonal bridge
  N: [
    "M14 5 L35 5 L35 95 L14 95 Z",
    "M65 5 L86 5 L86 95 L65 95 Z",
    "M39 10 L51 10 L61 90 L49 90 Z",
  ],
  // Matching J: straight vertical right slab matching I, chamfered lower hook
  J: [
    "M54 5 L75 5 L75 80 L60 95 L22 95 L14 85 L22 69 L32 75 L54 75 Z",
  ],
  // Matching D: straight vertical left slab with chamfered outer wall matching S/J
  D: [
    "M14 5 L35 5 L35 95 L14 95 Z",
    "M40 5 L68 5 L86 23 L86 77 L68 95 L40 95 L40 75 L59 75 L65 69 L65 31 L59 25 L40 25 Z",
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
        filter:
          "drop-shadow(-1px -1px 0px rgba(255,255,255,0.065)) drop-shadow(3px 5px 8px rgba(8,8,8,0.74))",
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#464646" />
          <stop offset="52%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#1b1b1b" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.065)"
          strokeWidth="1.1"
          strokeLinejoin="miter"
        />
      ))}
    </svg>
  );
}
