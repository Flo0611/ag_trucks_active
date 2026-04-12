import type { Metadata } from "next";
import HeroSection from "@/components/ui/HeroSection";
import ServiceAreaBanner from "@/components/ui/ServiceAreaBanner";
import ServicesGrid from "@/components/prestations/ServicesGrid";
import VehiclesGrid from "@/components/prestations/VehiclesGrid";

export const metadata: Metadata = {
    title: "Nos Prestations – Mécanique Mobile Poids Lourds et VL",
    description:
        "Découvrez nos services de mécanique mobile : diagnostic électrique et mécanique, réparation, entretien, préparation aux mines et dépannage d'urgence pour poids lourds et véhicules légers à Brive-la-Gaillarde.",
    alternates: {
        canonical: "https://ag-truck-active.fr/prestations",
    },
    openGraph: {
        title: "Nos Prestations – AG Truck Active",
        description:
            "Services complets de mécanique mobile pour poids lourds et véhicules particuliers : diagnostic, réparation, entretien, passage aux mines et dépannage d'urgence.",
    },
};

export default function PrestationsPage() {
    return (
        <>
            <HeroSection
                title="Nos Prestations"
                subtitle="Services complets de mécanique mobile pour tous types de véhicules"
            />
            <ServicesGrid/>
            <VehiclesGrid/>
            <ServiceAreaBanner/>
        </>
    );
}
