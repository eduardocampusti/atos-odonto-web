import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { UnitsSection } from "@/components/sections/UnitsSection";
import { SpecialtiesSection } from "@/components/sections/SpecialtiesSection";
import { DoctorHighlightSection } from "@/components/sections/DoctorHighlightSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ClinicGallerySection } from "@/components/sections/ClinicGallerySection";
import { HowToBookSection } from "@/components/sections/HowToBookSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <UnitsSection />
        <SpecialtiesSection />
        <DoctorHighlightSection />
        <TeamSection />
        <ClinicGallerySection />
        <HowToBookSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
