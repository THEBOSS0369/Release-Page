import React from "react";

/**
 * 4x3 alternating checkerboard mark used in the Hero and Listening Room player.
 */
export function CheckerMark({ className = "w-14 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Row 1: cols 1 & 3 */}
      <rect x="0" y="0" width="10" height="10" fill="#ffffff" />
      <rect x="20" y="0" width="10" height="10" fill="#ffffff" />
      {/* Row 2: cols 2 & 4 */}
      <rect x="10" y="10" width="10" height="10" fill="#ffffff" />
      <rect x="30" y="10" width="10" height="10" fill="#ffffff" />
      {/* Row 3: cols 1 & 3 */}
      <rect x="0" y="20" width="10" height="10" fill="#ffffff" />
      <rect x="20" y="20" width="10" height="10" fill="#ffffff" />
    </svg>
  );
}

const BRUSH_PATHS = [
  // Variant 0: jagged paint stroke
  "M3,8 L18,4 L45,7 L85,3 L130,6 L172,2 L196,6 L199,18 L195,31 L198,46 L193,55 L162,53 L125,57 L78,52 L35,56 L6,53 L2,42 L5,26 L1,14 Z",
  // Variant 1: rough torn block
  "M2,5 L32,8 L74,2 L115,6 L158,3 L197,7 L195,22 L199,38 L194,54 L152,57 L108,52 L60,56 L18,54 L4,44 L1,24 Z",
  // Variant 2: heavy ink swipe
  "M5,6 L42,3 L92,7 L142,2 L195,5 L198,19 L194,35 L197,52 L168,56 L120,53 L68,57 L24,52 L3,47 L6,29 L2,15 Z",
  // Variant 3: wide banner swipe (for Latest / Catalogue)
  "M4,10 L26,4 L64,8 L108,3 L152,7 L194,4 L198,17 L195,32 L199,48 L193,56 L146,53 L102,57 L55,52 L16,56 L3,46 L5,28 L1,17 Z",
];

/**
 * Distressed #ef5582 pink brush-stroke block used as redactions and header banners.
 */
export function BrushBlock({
  variant = 0,
  className = "",
  children,
}: {
  variant?: 0 | 1 | 2 | 3;
  className?: string;
  children?: React.ReactNode;
}) {
  const d = BRUSH_PATHS[variant % BRUSH_PATHS.length];
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        <path d={d} fill="#ef5582" />
      </svg>
      {children ? <span className="relative z-10">{children}</span> : null}
    </span>
  );
}

const GREEK_ROWS = [
  "Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ",
  "Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ",
  "Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω Δ",
  "Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ",
];

/**
 * Faint oversized Greek-alphabet backdrop visible behind dark sections.
 */
export function GreekWatermark({ rows = 3 }: { rows?: number }) {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 overflow-hidden flex flex-col justify-between py-4"
      aria-hidden="true"
    >
      {GREEK_ROWS.slice(0, rows).map((row, idx) => (
        <div
          key={idx}
          className="whitespace-nowrap font-sans font-light tracking-[0.22em] text-[88px] sm:text-[120px] md:text-[156px] leading-none text-white/[0.013] -mx-6"
        >
          {row}
        </div>
      ))}
    </div>
  );
}
