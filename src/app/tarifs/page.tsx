import HeroSection from "@/components/ui/HeroSection";
import PricingTable from "@/components/ui/PricingTable";
import OpeningHoursSection from "@/components/tarifs/OpeningHoursSection";
import type { PricingRow } from "@/components/ui/PricingTable";

const appointmentRates: PricingRow[] = [
  { service: "Taux MO VL", priceExTax: "50 €", priceIncTax: "60 €" },
  { service: "Taux MO PL", priceExTax: "65 €", priceIncTax: "78 €" },
  { service: "Frais Déplacement <10km", priceExTax: "0 €", priceIncTax: "0 €" },
  { service: "Frais Déplacement >10km", priceExTax: "2 € / KM", priceIncTax: "2,40 € / KM" },
];

const breakdownRates: PricingRow[] = [
  { service: "Prise en charge", priceExTax: "110 €", priceIncTax: "132 €" },
  { service: "Taux MO VL", priceExTax: "70 €", priceIncTax: "84 €" },
  { service: "Taux MO PL", priceExTax: "95 €", priceIncTax: "114 €" },
  { service: "Frais Déplacement", priceExTax: "2 € / KM", priceIncTax: "2,40 € / KM" },
];

const nightRates: PricingRow[] = [
  { service: "Prise en charge", priceExTax: "130 €", priceIncTax: "156 €" },
  { service: "Taux MO VL", priceExTax: "85 €", priceIncTax: "102 €" },
  { service: "Taux MO PL", priceExTax: "115 €", priceIncTax: "138 €" },
  { service: "Frais Déplacement", priceExTax: "2,5 € / KM", priceIncTax: "3 € / KM" },
];

export default function TarifsPage() {
  return (
    <>
      <HeroSection
        title="Tarifs & Horaires"
        subtitle="Tarification transparente et horaires flexibles"
      />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <PricingTable
          title="Travaux sur place sur RDV"
          subtitle="Intervention chez le client professionnel ou particulier"
          rows={appointmentRates}
        />
        <PricingTable
          title="Dépannage"
          subtitle="Intervention d'urgence en journée"
          rows={breakdownRates}
        />
        <PricingTable
          title="Tarif dépannage Nuit / Week-end / Jour férié"
          rows={nightRates}
        />
        <OpeningHoursSection />
      </section>
    </>
  );
}
