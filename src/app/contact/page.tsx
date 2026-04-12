import type { Metadata } from "next";
import HeroSection from "@/components/ui/HeroSection";
import ContactInfoSection from "@/components/contact/ContactInfoSection";
import ServiceAreaPlaceholder from "@/components/contact/ServiceAreaPlaceholder";

export const metadata: Metadata = {
    title: "Contact – Mécanique Mobile Poids Lourds Brive-la-Gaillarde",
    description:
        "Contactez AG Truck Active pour toute demande d'information, de devis ou d'intervention en mécanique mobile poids lourds à Brive-la-Gaillarde et dans un rayon de 50 km.",
    alternates: {
        canonical: "https://ag-truck-active.fr/contact",
    },
    openGraph: {
        title: "Contactez AG Truck Active",
        description:
            "Besoin d'un mécanicien mobile pour poids lourds ou véhicules légers ? Contactez-nous pour un devis gratuit. Intervention rapide à Brive-la-Gaillarde et alentours.",
    },
};

export default function ContactPage() {
    return (
        <>
            <HeroSection
                title="Nous Contacter"
                subtitle="N'hésitez pas à nous contacter pour toute demande d'information ou de devis"
            />
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <ContactInfoSection/>
                    <ServiceAreaPlaceholder/>
                </div>
            </section>
        </>
    );
}
