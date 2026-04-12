import HeroSection from "@/components/ui/HeroSection";
import AppointmentSteps from "@/components/rendez-vous/AppointmentSteps";
import AppointmentForm from "@/components/rendez-vous/AppointmentForm";
import ServiceAreaBanner from "@/components/ui/ServiceAreaBanner";

export default function RendezVousPage() {
  return (
    <>
      <HeroSection
        title="Prendre Rendez-vous"
        subtitle="Planifiez votre intervention mécanique en quelques clics. Nous intervenons directement sur votre site."
      />
      <AppointmentSteps />
      <AppointmentForm />
      <ServiceAreaBanner />
    </>
  );
}
