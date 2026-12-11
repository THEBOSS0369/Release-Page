import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./components/Navbar";
import { BRUTALIST_BUTTON_CLASS, BrushBlock, CheckerMark } from "./components/Textures";

export default function NotFound() {
  return (
    <main className="relative w-full min-h-screen overflow-hidden bg-[#060606] text-white flex flex-col justify-between">
      {/* Full-bleed Hero Background */}
      <Image
        src="/media/hero.webp"
        alt="Drummer performing amidst pink smoke and distortion"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center animate-hero-settle"
      />

      {/* Subtle dark contrast overlay & distressed grain */}
      <div className="pointer-events-none absolute inset-0 bg-[#060606]/50" aria-hidden="true" />
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-50 mix-blend-screen" />

      <Navbar />

      {/* Top Spacer for Fixed Navbar */}
      <div className="relative z-20 pt-24" />

      {/* Centered 404 Monolith Block */}
      <section className="relative z-20 px-6 md:px-10 my-auto flex flex-col items-center text-center">
        <div className="animate-fade-up flex flex-col items-center">
          <BrushBlock variant={3} className="px-8 sm:px-12 py-1 mb-4">
            <span className="metal-mania-regular text-6xl sm:text-7xl md:text-[96px] leading-none text-[#0a0a0a] tracking-[0.04em]">
              404
            </span>
          </BrushBlock>

          <h1 className="metal-mania-regular uppercase text-3xl sm:text-4xl md:text-[52px] leading-[1.08] tracking-[0.04em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            PAGE NOT FOUND
          </h1>

          <p className="mt-4 font-sans text-xs sm:text-[13px] leading-[1.45] text-white/90 max-w-[380px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            Signal lost. The transmission you are looking for does not exist or
            has been removed from the Monolith archive.
          </p>

          <Link href="/" className={`${BRUTALIST_BUTTON_CLASS} mt-7`}>
            <span className="w-2 h-2 rounded-full bg-[#ef5582]" aria-hidden="true" />
            <span>BACK TO HOME</span>
          </Link>
        </div>
      </section>

      {/* Bottom Bar */}
      <footer className="relative z-20 w-full px-6 md:px-10 pb-6 md:pb-9 flex items-end justify-between gap-6">
        <p className="metal-mania-regular text-[11px] md:text-xs leading-[1.3] tracking-[0.05em] text-white/90 uppercase">
          MNLTH — ERR 404
          <br />
          OUT OF FREQUENCY
        </p>

        <CheckerMark className="w-14 h-10 md:w-16 md:h-12 shrink-0" />
      </footer>
    </main>
  );
}
