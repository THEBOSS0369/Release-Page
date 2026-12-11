import Image from "next/image";
import {
  BrushBlock,
  ExploreReleasesButton,
  GreekWatermark,
} from "./Textures";

function BotanicalSketch() {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none absolute bottom-0 right-4 md:right-10 w-32 sm:w-40 md:w-44 h-auto z-10 opacity-85"
      aria-hidden="true"
    >
      {/* Main stems */}
      <path
        d="M84,220 C84,185 88,150 96,115 C102,88 104,55 102,24"
        stroke="#ef5582"
        strokeWidth="1.2"
      />
      <path
        d="M96,220 C102,192 108,164 114,132"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      {/* Top leaves */}
      <path
        d="M102,28 C94,20 82,16 74,24 C84,30 94,32 102,28 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M102,38 C114,24 128,16 142,22 C132,34 118,40 102,38 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      {/* Upper-mid leaves */}
      <path
        d="M100,62 C86,52 68,54 58,64 C72,68 88,68 100,62 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M101,74 C116,66 134,68 144,78 C130,82 114,80 101,74 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      {/* Mid leaves */}
      <path
        d="M96,102 C78,94 60,98 48,112 C66,114 84,110 96,102 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M98,118 C116,110 134,114 148,128 C132,130 112,126 98,118 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      {/* Lower leaves */}
      <path
        d="M91,148 C74,136 52,138 38,154 C56,158 76,154 91,148 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M110,156 C126,148 144,154 156,170 C140,172 122,166 110,156 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M86,184 C72,176 58,182 48,196 C62,198 76,192 86,184 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
      <path
        d="M104,192 C118,184 134,192 146,208 C130,210 116,202 104,192 Z"
        stroke="#ef5582"
        strokeWidth="1.1"
      />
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

      <div className="relative z-10 w-full px-6 md:px-10">
        {/* Top-Left Redacted Headline */}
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

        {/* Main Asymmetric Grid */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-10">
          {/* Left Column: Statement overlapping top of Label_Two */}
          <div className="w-full lg:w-[41%] flex flex-col">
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
          </div>

          {/* Right Column: Label_One card + Notes & CTA */}
          <div className="w-full lg:w-[54%] lg:-mt-4 flex flex-col">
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
          </div>
        </div>
      </div>

      <BotanicalSketch />
    </section>
  );
}
