import HeroSection from "@/components/ui/HeroSection";
import ServiceAreaBanner from "@/components/ui/ServiceAreaBanner";
import ServicesGrid from "@/components/prestations/ServicesGrid";
import VehiclesGrid from "@/components/prestations/VehiclesGrid";

export default function PrestationsPage() {
  return (
    <>
      <HeroSection
        title="Nos Prestations"
        subtitle="Services complets de mécanique mobile pour tous types de véhicules"
      />
      <ServicesGrid />
      <VehiclesGrid />
      <ServiceAreaBanner />
    </>
  );
}
