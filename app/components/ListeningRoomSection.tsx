import Image from "next/image";
import { GreekWatermark } from "./Textures";

export function ListeningRoomSection() {
  return (
    <section
      id="listening-room"
      className="relative w-full bg-[#060606] text-white py-16 md:py-24 overflow-hidden"
    >
      <GreekWatermark rows={4} />
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative w-full px-6 md:px-10">
        {/* Top-Left Title */}
        <h2 className="metal-mania-regular text-4xl sm:text-[42px] md:text-[46px] leading-none text-[#ef5582] uppercase tracking-[0.03em] mb-10 md:mb-12">
          LISTENING ROOM
        </h2>

        {/* Main 3-Part Composition */}
        <div className="relative flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-8 lg:gap-0">
          {/* Left Overlapping Statement */}
          <div className="relative z-20 w-full lg:w-[36%] lg:mr-[-10%] flex items-center lg:py-16">
            <p className="metal-mania-regular uppercase text-base sm:text-lg md:text-[19px] leading-[1.3] tracking-[0.02em] text-white mix-blend-difference">
              ENTER A CONTINUOUS STREAM OF MONOLITH RELEASES, UNRELEASED
              MATERIAL, ARTIST SELECTIONS, LIVE RECORDINGS, AND FRAGMENTS
              RECOVERED FROM THE ARCHIVE.
            </p>
          </div>

          {/* Center Artwork */}
          <div className="relative z-10 w-full lg:w-[46%] mx-auto">
            <div className="relative aspect-[1457/1079] w-full overflow-hidden">
              <Image
                src="/media/Player.webp"
                alt="Monolith Listening Room graphic eye with checkerboard mark"
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side Metadata & Notes */}
          <div className="relative z-20 w-full lg:w-[28%] lg:pl-6 flex flex-col justify-between gap-8">
            <p className="metal-mania-regular uppercase text-xs sm:text-[13px] leading-[1.32] tracking-[0.04em] text-[#ef5582] pt-1">
              A TRANSMISSION
              <br />
              SELECTED FROM
              <br />
              INSIDE THE SYSTEM.
            </p>

            <div className="flex flex-col gap-4 font-sans text-[10.5px] md:text-[11px] leading-[1.38] text-[#ef5582] max-w-[285px]">
              <p>
                No algorithm. No predictable sequence. Each transmission moves
                between finished releases, hidden recordings, and sounds that
                may never exist anywhere else.
              </p>
              <p>
                The stream changes without warning—shifting from pressure and
                distortion to silence, atmosphere, and unresolved noise. Stay
                inside the frequency and let the system decide what comes next.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
