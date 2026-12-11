import Link from "next/link";

const NAV_LINK_CLASS =
  "metal-mania-regular text-base md:text-lg tracking-[0.06em] text-white underline underline-offset-4 decoration-1 hover:no-underline uppercase";

export function Navbar() {
  return (
    <header className="animate-nav-enter fixed top-0 inset-x-0 z-40 w-full px-6 md:px-10 pt-6 md:pt-7 pb-4 flex items-center justify-between bg-gradient-to-b from-[#060606]/85 via-[#060606]/40 to-transparent pointer-events-none">
      <nav
        aria-label="Primary left navigation"
        className="pointer-events-auto flex items-center gap-6 md:gap-8"
      >
        <Link href="/#latest-release" className={NAV_LINK_CLASS}>
          ABOUT
        </Link>
        <Link href="/#catalogue" className={NAV_LINK_CLASS}>
          RELEASES
        </Link>
      </nav>

      <nav
        aria-label="Primary right navigation"
        className="pointer-events-auto flex items-center gap-6 md:gap-8"
      >
        <Link href="/#listening-room" className={NAV_LINK_CLASS}>
          EVENT
        </Link>
        <Link href="/#cta" className={NAV_LINK_CLASS}>
          ARCHIVE
        </Link>
      </nav>
    </header>
  );
}
