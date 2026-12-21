"use client";

import { useReducedMotion } from "framer-motion";

// Aikya's "Orbit" wordmark, drawn from the same path data as the product
// (creator-studio apps/web/src/components/logo-art.ts). The lime spark rides
// the orbit, passing behind the letters; it stays still for reduced motion.
const VIEWBOX = "-23 2 170 70";
const STROKES =
  "M3 37A10 10 0 1 0 23 37A10 10 0 1 0 3 37ZM23 24L23 50M35 50L35 24M47 50L47 4M101 37A10 10 0 1 0 121 37A10 10 0 1 0 101 37ZM121 24L121 50";
const FILLS =
  "M32 11h6v6h-6ZM50 38L59.5 24L66.5 24L50 46.5ZM54.5 36.5L59 32L67.5 50L60.5 50ZM71 24L77.6 24L83.5 41L80.6 49ZM88.4 24L95 24L80.3 66L73.7 66Z";
const ORBIT_BACK = "M-16.78 51.39A80 21 -10 0 1 -2.96 36.06M53 17.81A80 21 -10 0 1 140.78 23.61";
const ORBIT_FRONT = "M140.78 23.61A80 21 -10 0 1 -16.78 51.39";
const ORBIT_PATH = "M140.78 23.61A80 21 -10 0 1 -16.78 51.39A80 21 -10 0 1 140.78 23.61";
const SPARK =
  "M0 -6.6L0.19 -5.2L0.5 -3.96L0.94 -2.89L1.5 -1.98L2.19 -1.24L3 -0.66L3.94 -0.25L5 0L3.94 0.25L3 0.66L2.19 1.24L1.5 1.98L0.94 2.89L0.5 3.96L0.19 5.2L0 6.6L-0.19 5.2L-0.5 3.96L-0.94 2.89L-1.5 1.98L-2.19 1.24L-3 0.66L-3.94 0.25L-5 0L-3.94 -0.25L-3 -0.66L-2.19 -1.24L-1.5 -1.98L-0.94 -2.89L-0.5 -3.96L-0.19 -5.2Z";

export const AIKYA_INK = "#ECEAE3";
export const AIKYA_LIME = "#CCFF3D";

export default function AikyaLogo({ className = "", ink = AIKYA_INK }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox={VIEWBOX} className={className} role="img" aria-label="Aikya">
      <path d={ORBIT_BACK} fill="none" stroke={ink} strokeWidth="1.6" />
      <path d={STROKES} fill="none" stroke={ink} strokeWidth="6" />
      <path d={FILLS} fill={ink} />
      <path d={ORBIT_FRONT} fill="none" stroke={ink} strokeWidth="1.6" />
      {reduce ? (
        <path d={SPARK} transform="translate(112.01 12.84)" fill={AIKYA_LIME} />
      ) : (
        <path d={SPARK} fill={AIKYA_LIME}>
          <animateMotion dur="10s" repeatCount="indefinite" path={ORBIT_PATH} />
        </path>
      )}
    </svg>
  );
}
