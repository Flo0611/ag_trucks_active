import HeroSection from "@/components/ui/HeroSection";
import CtaBanner from "@/components/ui/CtaBanner";
import AboutSection from "@/components/home/AboutSection";
import ValuesSection from "@/components/home/ValuesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="AG TRUCKS ACTIVE"
        subtitle="Mécanique mobile poids lourds et véhicules particuliers"
        caption="Plus de 10 ans d'expérience à votre service"
      />
      <AboutSection />
      <ValuesSection />
      <CtaBanner
        title="Besoin d'une intervention ?"
        subtitle="Contactez-nous pour un devis gratuit ou une intervention d'urgence"
        buttonLabel="Nous Contacter"
        buttonHref="/contact"
      />
    </>
  );
}
