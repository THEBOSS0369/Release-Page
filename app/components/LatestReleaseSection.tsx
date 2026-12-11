import Image from "next/image";
import { BrushBlock, GreekWatermark } from "./Textures";
import { Reveal } from "./Reveal";

export function LatestReleaseSection() {
  return (
    <section
      id="latest-release"
      className="relative w-full bg-[#060606] text-white overflow-hidden pt-16 md:pt-24 pb-12 md:pb-16"
    >
      <GreekWatermark rows={4} />
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 w-full px-6 md:px-10">
        {/* Top 3-column Header */}
        <Reveal>
          <div className="flex items-center justify-between mb-10 md:mb-14">
            <span className="metal-mania-regular text-xl md:text-2xl tracking-[0.06em] text-[#ef5582] uppercase">
              LATEST
            </span>
            <span className="metal-mania-regular text-xl md:text-2xl tracking-[0.06em] text-white uppercase">
              MNLTH-012
            </span>
            <span className="metal-mania-regular text-xl md:text-2xl tracking-[0.06em] text-[#ef5582] uppercase">
              RELEASE
            </span>
          </div>
        </Reveal>

        {/* Middle Row: Redacted Typography + Album Artwork */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12">
          {/* Left Typographic Block */}
          <Reveal delay={100} className="w-full lg:w-[63%] flex flex-col gap-2 sm:gap-3">
            {/* Row 1: [brush] FORMAT [brush] 12" VINYL / DIGITAL */}
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-2xl sm:text-4xl xl:text-[60px] leading-[1.1] uppercase">
              <BrushBlock variant={0} className="w-16 sm:w-24 xl:w-28 h-8 sm:h-11 xl:h-13" />
              <span>FORMAT</span>
              <BrushBlock variant={1} className="w-12 sm:w-16 xl:w-20 h-8 sm:h-11 xl:h-13" />
              <span>12&quot; VINYL / DIGITAL</span>
            </div>

            {/* Row 2: [brush] TRACKS [brush] 8 [brush] [brush] */}
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-2xl sm:text-4xl xl:text-[60px] leading-[1.1] uppercase">
              <BrushBlock variant={2} className="w-8 sm:w-10 xl:w-12 h-8 sm:h-11 xl:h-13" />
              <span>TRACKS</span>
              <BrushBlock variant={0} className="w-16 sm:w-28 xl:w-36 h-8 sm:h-11 xl:h-13" />
              <span>8</span>
              <BrushBlock variant={1} className="w-20 sm:w-28 xl:w-36 h-8 sm:h-11 xl:h-13" />
              <BrushBlock variant={2} className="w-28 sm:w-44 xl:w-56 h-8 sm:h-11 xl:h-13" />
            </div>

            {/* Row 3: [brush] RUNTIME [brush] 42 MINUTES [brush] */}
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-2xl sm:text-4xl xl:text-[60px] leading-[1.1] uppercase">
              <BrushBlock variant={1} className="w-24 sm:w-36 xl:w-44 h-8 sm:h-11 xl:h-13" />
              <span>RUNTIME</span>
              <BrushBlock variant={2} className="w-12 sm:w-16 xl:w-20 h-8 sm:h-11 xl:h-13" />
              <span>42 MINUTES</span>
              <BrushBlock variant={0} className="w-8 sm:w-12 xl:w-14 h-8 sm:h-11 xl:h-13" />
            </div>

            {/* Row 4: RELEASE DATE [brush] OCTOBER 24 [brush] 2026 */}
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 metal-mania-regular text-[#ef5582] text-2xl sm:text-4xl xl:text-[60px] leading-[1.1] uppercase">
              <span>RELEASE DATE</span>
              <BrushBlock variant={0} className="w-8 sm:w-10 xl:w-12 h-8 sm:h-11 xl:h-13" />
              <span>OCTOBER 24</span>
              {/* <BrushBlock variant={1} className="w-16 sm:w-20 xl:w-24 h-8 sm:h-11 xl:h-13" /> */}
              <span>2026</span>
            </div>
          </Reveal>

          {/* Right Album Artwork */}
          <Reveal delay={200} className="w-full max-w-[380px] lg:w-[31%] lg:max-w-none mx-auto lg:mx-0">
            <div className="relative aspect-[1229/1280] w-full overflow-hidden">
              <Image
                src="/media/Album.webp"
                alt="MNLTH-012 Pressure Memory album artwork"
                fill
                sizes="(max-width: 1024px) 380px, 31vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Left Short Caption */}
        <Reveal delay={120} className="mt-8 md:mt-6 mb-6 md:mb-8">
          <p className="font-sans text-[11px] leading-[1.4] text-white/90 max-w-[270px]">
            Pressure Memory moves between industrial rhythm, distorted ambience,
            and moments of suspended silence.
          </p>
        </Reveal>
      </div>

      {/* Bottom Bar with Checkerboard Strips + Center Paragraph */}
      <Reveal delay={160}>
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center gap-6">
          {/* Left Checkerboard Strip with ARTIST *BY VANTA */}
          <div className="md:col-span-4 relative h-24 md:h-28 flex items-center pl-6 md:pl-10">
            <div
              className="checker-pink-fade-right absolute inset-y-0 left-0 w-72 sm:w-80 pointer-events-none"
              aria-hidden="true"
            />
            <p className="relative z-10 metal-mania-regular text-xl md:text-3xl tracking-[0.04em] text-white uppercase">
              ARTIST *BY VANTA
            </p>
          </div>

          {/* Center Paragraph */}
          <div className="md:col-span-4 px-6 md:px-0 flex justify-center">
            <p className="font-sans text-[11px] leading-[1.4] text-white/90 max-w-[360px]">
              Built from fractured percussion, submerged vocals, and dense
              low-frequency movement, the record captures the feeling of
              remembering something through interference — incomplete, unstable,
              but impossible to ignore.
            </p>
          </div>

          {/* Right Checkerboard Strip */}
          <div className="hidden md:block md:col-span-4 relative h-24 md:h-28">
            <div
              className="checker-pink-fade-left absolute inset-y-0 right-0 w-72 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
