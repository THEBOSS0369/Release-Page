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

const BRUSH_SEEDS = [3, 17, 31, 47] as const;

/**
 * Distressed #ef5582 pink dry-brush stroke block used as redactions and header banners.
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
  const rawId = React.useId();
  const filterId = `dry-brush-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const seed = BRUSH_SEEDS[variant % BRUSH_SEEDS.length];

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="-30%"
            y="-40%"
            width="160%"
            height="180%"
            filterUnits="objectBoundingBox"
            primitiveUnits="userSpaceOnUse"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="6 4" result="softEdge" />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.38"
              numOctaves="5"
              seed={seed}
              result="streaks"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.24 0.24"
              numOctaves="3"
              seed={seed + 13}
              result="grit"
            />
            <feComposite
              in="streaks"
              in2="grit"
              operator="arithmetic"
              k1="0"
              k2="0.65"
              k3="0.35"
              k4="0"
              result="brushTex"
            />
            <feComposite
              in="softEdge"
              in2="brushTex"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3="1.35"
              k4="-0.675"
              result="noisyAlpha"
            />
            <feComponentTransfer in="noisyAlpha" result="hardMask">
              <feFuncA type="linear" slope="36" intercept="-17.5" />
            </feComponentTransfer>
            <feFlood floodColor="#ef5582" result="pinkFill" />
            <feComposite in="pinkFill" in2="hardMask" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#${filterId})`}>
          <rect x="4%" y="10%" width="92%" height="80%" fill="#ef5582" />
        </g>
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

export const BRUTALIST_BUTTON_CLASS =
  "inline-flex items-center gap-2.5 bg-[#e6e6e6] hover:bg-white text-[#111111] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer";

/**
 * Shared light brutalist CTA button with pink indicator dot.
 */
export function ExploreReleasesButton({
  href = "#catalogue",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a href={href} className={`${BRUTALIST_BUTTON_CLASS} ${className}`}>
      <span className="w-2 h-2 rounded-full bg-[#ef5582]" aria-hidden="true" />
      <span>EXPLORE RELEASES</span>
    </a>
  );
}
