import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { LatestReleaseSection } from "./components/LatestReleaseSection";
import { CatalogueSection } from "./components/CatalogueSection";
import { ManifestoSection } from "./components/ManifestoSection";
import { ListeningRoomSection } from "./components/ListeningRoomSection";
import { CtaFooterSection } from "./components/CtaFooterSection";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#060606] text-white">
      <Navbar />
      <HeroSection />
      <LatestReleaseSection />
      <CatalogueSection />
      <ManifestoSection />
      <ListeningRoomSection />
      <CtaFooterSection />
    </main>
  );
}
