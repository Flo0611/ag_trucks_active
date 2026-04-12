import HeroSection from "@/components/ui/HeroSection";
import ContactInfoSection from "@/components/contact/ContactInfoSection";
import ServiceAreaPlaceholder from "@/components/contact/ServiceAreaPlaceholder";

export default function ContactPage() {
    return (
        <>
            <HeroSection
                title="Nous Contacter"
                subtitle="N'hésitez pas à nous contacter pour toute demande d'information ou de devis"
            />
            <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
                <ContactInfoSection/>
                {/*<QuoteCard />*/}
                <ServiceAreaPlaceholder/>
            </section>
        </>
    );
}
