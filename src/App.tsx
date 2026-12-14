import { useState } from "react";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { CreatorSection } from "./components/sections/CreatorSection";
import { DefineSection } from "./components/sections/DefineSection";
import { EmpathizeSection } from "./components/sections/EmpathizeSection";
import { HeroSection } from "./components/sections/HeroSection";
import { IdeateSection } from "./components/sections/IdeateSection";
import { OverviewSection } from "./components/sections/OverviewSection";
import { PrototypeSection } from "./components/sections/PrototypeSection";
import { TestingSection } from "./components/sections/TestingSection";
import { ImageLightboxModal, type LightboxImage } from "./components/ui/ImageLightboxModal";
import { SplashIntroLogo } from "./components/ui/SplashIntroLogo";

export function App() {
  const [lightboxItem, setLightboxItem] = useState<LightboxImage | null>(null);
  const [introPlayKey, setIntroPlayKey] = useState(0);

  return (
    <div className="relative min-h-dvh bg-[#F2F1EC] text-[#2A211C]">
      {/* Fixed warm ambient light washes so frosted glassmorphism cards refract depth across all sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-[14%] size-[420px] rounded-full bg-[#DFB084]/30 blur-[110px]" />
        <div className="absolute -right-24 top-[38%] size-[460px] rounded-full bg-[#F1C4AE]/32 blur-[120px]" />
        <div className="absolute left-[18%] top-[68%] size-[440px] rounded-full bg-[#D2E2AC]/28 blur-[120px]" />
        <div className="absolute right-[10%] top-[86%] size-[380px] rounded-full bg-[#DFB084]/26 blur-[110px]" />
      </div>

      <div className="relative z-10">
        <SplashIntroLogo playKey={introPlayKey} />
        <Navbar />
        <main>
          <HeroSection
            onZoomImage={setLightboxItem}
            onReplayIntro={() => setIntroPlayKey((k) => k + 1)}
          />
          <OverviewSection onZoomImage={setLightboxItem} />
          <EmpathizeSection onZoomImage={setLightboxItem} />
          <DefineSection />
          <IdeateSection onZoomImage={setLightboxItem} />
          <PrototypeSection />
          <TestingSection onZoomImage={setLightboxItem} />
          <CreatorSection onZoomImage={setLightboxItem} />
        </main>
        <Footer />
        <ImageLightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>
    </div>
  );
}

export default App;
