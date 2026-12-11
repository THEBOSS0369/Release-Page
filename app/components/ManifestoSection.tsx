import React from "react";
import Image from "next/image";
import {
  BrushBlock,
  ExploreReleasesButton,
  GreekWatermark,
} from "./Textures";
import { Reveal } from "./Reveal";

interface LeafShape {
  d: string;
  vein?: string;
  speckles?: string;
  layer: "back" | "front";
}

const BOTANICAL_LEAVES: LeafShape[] = [
  // Back weeping & lower arching blades (behind main stalk)
  {
    layer: "back",
    d: "M122,334 C94,316 58,334 34,394 C30,404 28,415 32,418 C40,402 66,348 118,346 Z",
    vein: "M114,340 C86,334 58,360 36,406",
  },
  {
    layer: "back",
    d: "M120,308 C88,288 52,308 32,362 C29,371 34,376 40,368 C58,330 88,308 118,320 Z",
    vein: "M114,314 C86,304 58,326 38,362",
  },
  {
    layer: "back",
    d: "M132,340 C168,334 202,362 228,426 C232,434 226,438 220,428 C194,376 164,350 130,352 Z",
    vein: "M136,346 C168,348 196,374 222,422",
  },
  {
    layer: "back",
    d: "M132,276 C168,266 206,294 234,368 C236,376 230,378 224,368 C198,308 166,284 130,288 Z",
    vein: "M136,282 C168,280 200,308 226,360",
  },
  {
    layer: "back",
    d: "M126,368 C100,366 74,390 60,432 L68,434 C82,398 102,380 124,380 Z",
    vein: "M120,374 C98,378 78,400 66,428",
  },
  {
    layer: "back",
    d: "M134,372 C164,374 188,398 202,436 L194,436 C180,404 160,386 132,384 Z",
  },
  // Small bottom-left secondary sprout cluster
  {
    layer: "back",
    d: "M14,436 C12,418 6,404 2,396 C10,402 18,416 22,436 Z M20,436 C24,416 32,402 38,394 C34,408 28,422 25,436 Z M10,426 C4,418 0,414 0,410 C6,414 12,420 16,430 Z",
  },

  // Foreground mid-to-upper twisted, serrated & curling leaves
  {
    layer: "front",
    d: "M124,254 C96,266 64,296 34,344 C26,356 26,364 34,358 C62,326 94,290 122,272 Z",
    vein: "M118,264 C90,282 62,314 38,348",
    speckles: "M76,300 h4 M58,320 h3 M94,284 h3",
  },
  {
    layer: "front",
    d: "M124,228 C98,236 66,258 38,286 C32,292 38,296 46,290 C74,268 100,248 122,242 Z",
    vein: "M118,235 C92,246 66,266 44,286",
    speckles: "M80,256 h4 M62,270 h3",
  },
  {
    layer: "front",
    d: "M132,230 C168,236 210,264 246,320 C252,330 256,334 248,334 C214,286 172,252 130,242 Z",
    vein: "M138,236 C174,248 212,278 242,324",
    speckles: "M186,266 h5 M212,288 h4",
  },
  {
    layer: "front",
    d: "M132,202 C164,202 198,218 228,248 C236,256 232,262 222,254 C194,230 164,216 130,214 Z",
    vein: "M136,208 C166,212 198,226 222,248",
    speckles: "M176,220 h4 M200,234 h3",
  },
  {
    layer: "front",
    d: "M124,186 C96,188 70,198 44,210 C36,214 38,218 48,214 C74,204 98,198 122,196 Z",
    vein: "M118,191 C94,194 70,202 48,211",
  },
  {
    layer: "front",
    d: "M126,164 C108,166 94,172 86,182 C82,188 88,190 94,184 C100,176 112,172 124,172 Z",
  },
  {
    layer: "front",
    d: "M132,144 C156,144 182,158 202,184 C208,192 214,202 206,204 C198,204 194,192 184,178 C168,160 150,154 130,154 Z",
    vein: "M136,149 C158,152 180,166 198,192",
    speckles: "M164,162 h4 M182,178 h3",
  },
  {
    layer: "front",
    d: "M134,124 C154,124 174,132 188,144 C194,149 190,154 182,148 C168,138 152,134 132,134 Z",
  },
  {
    layer: "front",
    d: "M126,154 C112,134 102,108 98,84 C96,74 102,74 106,86 C112,108 118,130 128,144 Z",
    vein: "M122,144 C112,124 106,102 102,84",
    speckles: "M110,114 v4 M114,126 v4",
  },
  {
    layer: "front",
    d: "M126,84 C104,76 80,82 62,98 C54,104 56,112 64,106 C80,92 102,88 124,94 Z",
    vein: "M118,88 C98,84 78,90 64,101",
  },
  {
    layer: "front",
    d: "M134,94 C154,94 172,104 186,120 C190,124 186,128 180,122 C166,110 150,104 132,104 Z",
  },
  // Crown apex shoots & curled leaves
  {
    layer: "front",
    d: "M130,68 C140,56 154,44 172,38 C178,36 180,40 172,44 C158,50 144,60 132,74 Z",
  },
  {
    layer: "front",
    d: "M128,54 C118,44 112,30 112,18 C114,28 122,40 130,48 Z",
  },
  {
    layer: "front",
    d: "M132,52 C146,42 164,34 186,28 C172,38 156,46 134,58 Z",
    vein: "M138,52 C154,44 168,38 180,32",
  },
  {
    layer: "front",
    d: "M132,62 C148,58 162,60 172,66 C160,68 146,68 132,68 Z",
  },
  {
    layer: "front",
    d: "M134,74 C146,72 156,78 160,86 C152,86 142,82 132,80 Z",
  },
];

function BotanicalSketch() {
  const rawId = React.useId();
  const etchId = `botanical-etch-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 260 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none absolute bottom-0 right-2 sm:right-6 md:right-10 w-44 sm:w-52 md:w-64 h-auto z-[1] opacity-90"
      aria-hidden="true"
    >
      <defs>
        <filter id={etchId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.14"
            numOctaves="3"
            seed="9"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter={`url(#${etchId})`}>
        {/* Back layer drooping leaves */}
        {BOTANICAL_LEAVES.filter((l) => l.layer === "back").map((leaf, i) => (
          <g key={`back-${i}`}>
            <path
              d={leaf.d}
              fill="#070707"
              stroke="#ef5582"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {leaf.vein ? (
              <path
                d={leaf.vein}
                stroke="#ef5582"
                strokeWidth="0.65"
                strokeOpacity="0.45"
              />
            ) : null}
          </g>
        ))}

        {/* Central gnarled stalk with internal etched bark lines */}
        <path
          d="M119,438 C120,378 122,315 124,250 C125,190 126,132 127,76 C127,54 128,36 130,22 L134,24 C132,40 132,58 132,80 C132,136 132,194 133,254 C134,318 135,380 137,438 Z"
          fill="#070707"
          stroke="#ef5582"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M126,432 C126,360 127,286 128,214 C129,154 129,96 130,44"
          stroke="#ef5582"
          strokeWidth="0.7"
          strokeOpacity="0.5"
          strokeDasharray="10 5 3 6"
        />
        <path
          d="M130,418 C130,368 130,318 131,268"
          stroke="#ef5582"
          strokeWidth="0.65"
          strokeOpacity="0.4"
          strokeDasharray="6 4"
        />

        {/* Foreground overlapping twisted leaves & crown shoots */}
        {BOTANICAL_LEAVES.filter((l) => l.layer === "front").map((leaf, i) => (
          <g key={`front-${i}`}>
            <path
              d={leaf.d}
              fill="#070707"
              stroke="#ef5582"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {leaf.vein ? (
              <path
                d={leaf.vein}
                stroke="#ef5582"
                strokeWidth="0.7"
                strokeOpacity="0.5"
              />
            ) : null}
            {leaf.speckles ? (
              <path
                d={leaf.speckles}
                stroke="#ef5582"
                strokeWidth="0.9"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
            ) : null}
          </g>
        ))}
      </g>
    </svg>
  );
}

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative w-full bg-[#060606] text-white py-16 md:py-24 overflow-hidden"
    >
      <GreekWatermark rows={4} />
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-40" />
      <BotanicalSketch />

      <div className="relative z-10 w-full px-6 md:px-10">
        {/* Top-Left Redacted Headline */}
        <Reveal>
          <h2 className="flex flex-col gap-2 sm:gap-3 mb-12 md:mb-16">
            <span className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.08] uppercase">
              <span>WE DO</span>
              <BrushBlock
                variant={0}
                className="w-20 sm:w-28 lg:w-32 h-8 sm:h-11 lg:h-13"
              />
              <span>NOT RELEASE</span>
            </span>
            <span className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.08] uppercase">
              <BrushBlock
                variant={1}
                className="w-28 sm:w-36 lg:w-44 h-8 sm:h-11 lg:h-13"
              />
              <span>MUSIC TO</span>
              <BrushBlock
                variant={2}
                className="w-10 sm:w-12 lg:w-14 h-8 sm:h-11 lg:h-13"
              />
              <span>FILL A SCHEDULE.</span>
            </span>
          </h2>
        </Reveal>

        {/* Main Asymmetric Grid */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-10">
          {/* Left Column: Statement overlapping top of Label_Two */}
          <Reveal delay={100} className="w-full lg:w-[41%] flex flex-col">
            <p className="relative z-20 metal-mania-regular uppercase text-sm sm:text-[15px] md:text-[16px] leading-[1.35] tracking-[0.02em] text-white max-w-[445px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
              SOUND, ARTWORK, TYPOGRAPHY, PHOTOGRAPHY, MOTION, AND PHYSICAL
              FORMAT ARE DEVELOPED AS ONE CONNECTED SYSTEM. NOTHING EXISTS ONLY
              AS DECORATION. EVERY ELEMENT MUST CARRY THE SAME PRESSURE,
              EMOTION, AND TENSION AS THE MUSIC ITSELF.
            </p>

            <div className="relative z-10 w-full aspect-[1229/1280] -mt-8 sm:-mt-11 lg:-mt-12 overflow-hidden">
              <Image
                src="/media/Label_Two.webp"
                alt="Distressed pink and black halftone typography texture"
                fill
                sizes="(max-width: 1024px) 100vw, 41vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Right Column: Label_One card + Notes & CTA */}
          <Reveal delay={200} className="w-full lg:w-[54%] lg:-mt-4 flex flex-col">
            <div className="relative w-full aspect-[1590/989] overflow-hidden">
              <Image
                src="/media/Label_One.webp"
                alt="Monolith dog graphic with Immersive, Uncompromised, and Physical principles"
                fill
                sizes="(max-width: 1024px) 100vw, 54vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-start justify-between gap-8">
              <div className="flex flex-col gap-16 md:gap-28 font-sans text-[10.5px] md:text-[11px] leading-[1.42] text-white/90 max-w-[275px]">
                <p>
                  Some records arrive with immediate force. Others unfold slowly
                  through silence, repetition, and atmosphere. Each release
                  follows its own rhythm, but every one is built to remain
                  present long after the final sound disappears.
                </p>
                <p>
                  The format may change, but the intention stays constant: to
                  create work that occupies space, carries weight, and leaves a
                  lasting trace. A Monolith release should not simply be
                  heard—it should be experienced.
                </p>
              </div>

              <div className="shrink-0">
                <ExploreReleasesButton />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
