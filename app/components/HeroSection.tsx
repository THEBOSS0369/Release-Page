import Image from "next/image";
import { CheckerMark } from "./Textures";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[92vh] lg:h-screen lg:min-h-[700px] overflow-hidden bg-[#060606] flex flex-col justify-between"
    >
      {/* Full-bleed Hero Background */}
      <Image
        src="/media/hero.webp"
        alt="Drummer performing amidst pink smoke and distortion"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle distressed film grain overlay */}
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-50 mix-blend-screen" />

      {/* Top Navigation */}
      <header className="relative z-20 w-full px-6 md:px-10 pt-6 md:pt-7 flex items-center justify-between">
        <nav aria-label="Primary left navigation" className="flex items-center gap-6 md:gap-8">
          <a
            href="#latest-release"
            className="metal-mania-regular text-base md:text-lg tracking-[0.06em] text-white hover:text-[#ef5582] transition-colors uppercase"
          >
            ABOUT
          </a>
          <a
            href="#catalogue"
            className="metal-mania-regular text-base md:text-lg tracking-[0.06em] text-white hover:text-[#ef5582] transition-colors uppercase"
          >
            RELEASES
          </a>
        </nav>

        <nav aria-label="Primary right navigation" className="flex items-center gap-6 md:gap-8">
          <a
            href="#listening-room"
            className="metal-mania-regular text-base md:text-lg tracking-[0.06em] text-white hover:text-[#ef5582] transition-colors uppercase"
          >
            EVENT
          </a>
          <a
            href="#cta"
            className="metal-mania-regular text-base md:text-lg tracking-[0.06em] text-white hover:text-[#ef5582] transition-colors uppercase"
          >
            ARCHIVE
          </a>
        </nav>
      </header>

      {/* Bottom Row: Pink Brutalist Card & Checkerboard Mark */}
      <div className="relative z-20 w-full px-6 md:px-10 pb-6 md:pb-9 flex items-end justify-between gap-6">
        {/* Bottom-Left Pink Box with Distressed Black Frame */}
        <div className="relative w-full max-w-[330px] sm:max-w-[360px] md:max-w-[385px] min-h-[250px] md:min-h-[285px] bg-[#ef5582] text-[#0a0a0a] p-5 md:p-6 flex flex-col justify-between shadow-[0_0_0_2px_#0a0a0a]">
          {/* Inner distressed ink frame border */}
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M4,4 L120,3 L260,5 L395,3 L397,95 L395,210 L396,296 L280,295 L130,297 L4,295 L3,180 L5,70 Z"
              fill="none"
              stroke="#0a0a0a"
              strokeWidth="3.5"
            />
            {/* Gritty corner scratches */}
            <path d="M0,12 L18,2 M378,2 L399,18 M399,282 L382,299 M2,285 L16,299" stroke="#0a0a0a" strokeWidth="2.5" />
          </svg>

          {/* Headline: justified per row */}
          <h1 className="relative z-10 metal-mania-regular uppercase text-[#0a0a0a] text-[24px] sm:text-[26px] md:text-[28px] leading-[1.18] tracking-[0.03em] pt-1">
            <span className="flex justify-between w-full">
              <span>RECORDS</span>
              <span>BUILT</span>
              <span>TO</span>
            </span>
            <span className="flex justify-between w-full">
              <span>LEAVE</span>
              <span>A</span>
              <span>MARK.</span>
            </span>
          </h1>

          {/* Bottom Description */}
          <p className="relative z-10 font-sans text-[11px] md:text-[11.5px] leading-[1.38] text-[#0a0a0a] max-w-[265px] font-medium">
            Explore a catalogue of heavy sound, fractured emotion, and
            atmospheric pressure — released through the world of Monolith.
          </p>
        </div>

        {/* Bottom-Right Pixel Mark */}
        <div className="shrink-0 pb-1">
          <CheckerMark className="w-14 h-10 md:w-16 md:h-12" />
        </div>
      </div>
    </section>
  );
}
