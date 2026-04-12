import type {Metadata} from "next";
import CtaBanner from "@/components/ui/CtaBanner";
import AboutSection from "@/components/home/AboutSection";
import ValuesSection from "@/components/home/ValuesSection";
import HeroSectionHome from "@/components/hero/hero-section";

export const metadata: Metadata = {
    alternates: {
        canonical: "https://ag-truck-active.fr",
    },
};

export default function HomePage() {
    return (
        <>
            <HeroSectionHome/>
            <AboutSection/>
            <ValuesSection/>
            <CtaBanner
                title="Besoin d'une intervention ?"
                subtitle="Contactez-nous pour un devis gratuit"
                buttonLabel="Demande d'intervention"
                buttonHref="/intervention"
            />
        </>
    );
}
