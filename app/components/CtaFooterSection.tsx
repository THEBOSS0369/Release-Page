import Image from "next/image";

const FOOTER_LINKS = [
  { label: "ABOUT", href: "#hero" },
  { label: "RELEASES", href: "#latest-release" },
  { label: "ARTISTS", href: "#catalogue" },
  { label: "EVENTS", href: "#listening-room" },
  { label: "ARCHIVE", href: "#catalogue" },
  { label: "CONTACT", href: "#cta" },
];

export function CtaFooterSection() {
  return (
    <section
      id="cta"
      className="relative w-full min-h-[88vh] lg:min-h-[820px] bg-[#060606] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Background Stage Photo */}
      <Image
        src="/media/CTA.webp"
        alt="Live performers silhouetted against pink smoke"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Top/Bottom Subtle Gradient Vignette & Grain */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060606]/70 via-transparent to-[#060606]"
        aria-hidden="true"
      />
      <div className="grunge-noise pointer-events-none absolute inset-0 opacity-45 mix-blend-screen" />

      {/* Giant Watermark MONOLITH */}
      {/* <div
        className="pointer-events-none select-none absolute inset-x-0 top-[20%] md:top-[22%] z-10 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-sans font-black uppercase text-[15.5vw] leading-none tracking-[-0.02em] text-white/[0.16] whitespace-nowrap">
          MONOLITH
        </span>
      </div> */}

      {/* Top Spacer */}
      <div className="relative z-20 pt-24 md:pt-36" />

      {/* Center CTA Block */}
      <div className="relative z-20 flex flex-col items-center justify-center px-6 text-center my-auto pt-12 md:pt-20">
        <h2 className="metal-mania-regular uppercase text-4xl sm:text-5xl md:text-[64px] leading-[1.02] tracking-[0.03em] text-white">
          STEP INTO THE NOISE.
        </h2>

        <p className="mt-4 font-sans text-[11px] md:text-xs leading-[1.45] text-white/90 max-w-[355px]">
          Explore the world of Monolith — a brutalist music identity built from
          sound, distortion, atmosphere, and controlled chaos.
        </p>

        <a
          href="#catalogue"
          className="mt-6 inline-flex items-center gap-2.5 bg-[#e6e6e6] hover:bg-white text-[#111111] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[#ef5582]" aria-hidden="true" />
          <span>EXPLORE RELEASES</span>
        </a>
      </div>

      {/* Bottom Footer */}
      <footer className="relative z-20 w-full px-6 md:px-10 pt-16 pb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="metal-mania-regular text-[11px] md:text-xs leading-[1.3] tracking-[0.05em] text-white uppercase text-center md:text-left">
          A BRUTALIST MUSIC
          <br />
          LABEL IDENTITY
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 md:gap-9"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="metal-mania-regular text-[11px] md:text-xs tracking-[0.08em] text-white hover:text-[#ef5582] transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="metal-mania-regular text-[11px] md:text-xs leading-[1.3] tracking-[0.05em] text-white uppercase text-center md:text-right">
          BUILT FROM DISTORTION, AND
          <br />
          CONTROLLED CHAOS.
        </p>
      </footer>
    </section>
  );
}
