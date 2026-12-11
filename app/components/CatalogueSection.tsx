"use client";

import { useState } from "react";
import { BRUTALIST_BUTTON_CLASS, BrushBlock } from "./Textures";
import { Reveal } from "./Reveal";

interface CatalogueItem {
  code: string;
  artist: string;
  line1Words: string[];
  line2: string;
  description: string;
}

const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    code: "— T.12",
    artist: "VANTA",
    line1Words: ["MEMORY", "RECONSTRUCTED"],
    line2: "UNDER PRESSURE",
    description:
      "Fractured percussion, submerged voices, and dense atmospheric layers reconstruct memory as something unstable—distorted by tension, repetition, and interference.",
  },
  {
    code: "— T.11",
    artist: "STATIC FORM",
    line1Words: ["WHERE", "THE", "SIGNAL"],
    line2: "BEGINS TO COLLAPSE",
    description:
      "Broken frequencies and mechanical rhythms move toward complete silence, capturing the final moments of a transmission slowly disappearing from reach.",
  },
  {
    code: "— T.10",
    artist: "NERO VEIL",
    line1Words: ["BEAUTY", "CAST", "BENEATH"],
    line2: "CONCRETE SURFACES",
    description:
      "Industrial structures collide with distorted melodic fragments, revealing moments of movement, vulnerability, and unexpected life beneath a hardened surface.",
  },
  {
    code: "— T.01",
    artist: "VARIOUS ARTISTS",
    line1Words: ["THE", "FIRST", "IMPACT"],
    line2: "ENTERED THE SYSTEM",
    description:
      "A foundational compilation documenting the earliest Monolith experiments through raw electronics, industrial rhythm, and unresolved noise.",
  },
  {
    code: "— T.02",
    artist: "SABLE",
    line1Words: ["FAULT", "LINES", "BENEATH", "A"],
    line2: "SILENT SURFACE",
    description:
      "Dark ambient structures and restrained distortion reveal the pressure building beneath an atmosphere that appears almost motionless.",
  },
  {
    code: "— T.03",
    artist: "VANTA",
    line1Words: ["COLLAPSE", "BEGINS"],
    line2: "FROM WITHIN",
    description:
      "Submerged percussion and fractured vocal signals trace a gradual internal breakdown where rhythm, memory, and identity lose their shape.",
  },
];

function CatalogueCard({ item }: { item: CatalogueItem }) {
  return (
    <article className="relative h-full bg-[#ef5582] text-[#0a0a0a] min-h-[340px] md:min-h-[385px] p-6 md:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      {/* 4 Corner Registration Marks */}
      <span className="absolute top-2.5 left-2.5 w-1.5 h-1.5 bg-[#0a0a0a]" aria-hidden="true" />
      <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-[#0a0a0a]" aria-hidden="true" />
      <span className="absolute bottom-2.5 left-2.5 w-1.5 h-1.5 bg-[#0a0a0a]" aria-hidden="true" />
      <span className="absolute bottom-2.5 right-2.5 w-1.5 h-1.5 bg-[#0a0a0a]" aria-hidden="true" />

      {/* Top Row: Catalogue Code & Artist */}
      <div className="flex items-center justify-between pt-2">
        <span className="metal-mania-regular text-xl md:text-3xl tracking-[0.03em]">
          {item.code}
        </span>
        <span className="metal-mania-regular text-md tracking-[0.08em] uppercase">
          {item.artist}
        </span>
      </div>

      {/* Bottom Content */}
      <div className="mt-auto pt-12 pb-2">
        <h3 className="metal-mania-regular uppercase text-[20px] lg:text-[28px] leading-[1.18] tracking-[0.02em] mb-4">
          <span className="flex justify-between w-full gap-1">
            {item.line1Words.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
          <span className="block">{item.line2}</span>
        </h3>
        <p className="font-sans text-[10.5px] md:text-[12px] leading-[1.38] text-[#0a0a0a]/90 font-medium">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function CatalogueSection() {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const firstRow = CATALOGUE_ITEMS.slice(0, 3);
  const secondRow = CATALOGUE_ITEMS.slice(3);

  return (
    <section
      id="catalogue"
      className="relative w-full bg-[#060606] text-white py-16 md:py-24 overflow-hidden"
    >
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 w-full px-6 md:px-10">
        {/* Stacked Pink Brush Header */}
        <Reveal>
          <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
            <BrushBlock variant={3} className="px-7 sm:px-9 py-0.5">
              <h2 className="metal-mania-regular text-3xl sm:text-4xl md:text-[64px] leading-[1.05] text-[#0a0a0a] uppercase tracking-[0.04em]">
                LATEST
              </h2>
            </BrushBlock>
            <BrushBlock variant={1} className="px-8 sm:px-12 py-0.5 -mt-1">
              <span className="metal-mania-regular text-3xl sm:text-4xl md:text-[64px] leading-[1.05] text-[#0a0a0a] uppercase tracking-[0.04em] block">
                CATALOGUE
              </span>
            </BrushBlock>
          </div>
        </Reveal>

        {/* Row 1: Always visible (3 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {firstRow.map((item, idx) => (
            <Reveal key={item.code} delay={idx * 110} className="h-full">
              <CatalogueCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Row 2: Animated collapse/expand on mobile, always open on md+ */}
        <div
          className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-rows-[1fr] md:opacity-100 md:mt-5 md:pointer-events-auto ${
            showAllMobile
              ? "grid-rows-[1fr] opacity-100 mt-4 pointer-events-auto"
              : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
          }`}
        >
          <div className="overflow-hidden md:pt-0.5 md:-mt-0.5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {secondRow.map((item, idx) => (
                <div
                  key={item.code}
                  style={{ transitionDelay: showAllMobile ? `${idx * 70}ms` : "0ms" }}
                  className={`h-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:opacity-100 md:translate-y-0 ${
                    showAllMobile ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <Reveal delay={idx * 110} className="h-full">
                    <CatalogueCard item={item} />
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Show More / Show Less Toggle */}
        <div className="mt-8 flex justify-center md:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            aria-expanded={showAllMobile}
            className={BRUTALIST_BUTTON_CLASS}
          >
            <span className="w-2 h-2 rounded-full bg-[#ef5582]" aria-hidden="true" />
            <span>{showAllMobile ? "SHOW LESS" : "SHOW MORE"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
