import HeroSection from "@/components/ui/HeroSection";
import AppointmentSteps from "@/components/intervention/AppointmentSteps";
import AppointmentForm from "@/components/intervention/AppointmentForm";
import ServiceAreaBanner from "@/components/ui/ServiceAreaBanner";

export default function RendezVousPage() {
    return (
        <>
            <HeroSection
                title="Demande d'Intervention"
                subtitle="Décrivez votre besoin et nous vous recontacterons pour organiser l'intervention sur site."
            />
            <AppointmentSteps/>
            <section className="max-w-5xl mx-auto px-4 sm:px-6">
                <h2
                    className="text-2xl font-bold text-gray-900 text-center"
                    style={{fontFamily: "var(--font-display)"}}
                >
                    Remplir le formulaire
                </h2>
            </section>
            <AppointmentForm/>
            <ServiceAreaBanner/>
        </>
    );
}
