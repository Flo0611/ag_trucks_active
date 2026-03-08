import { Truck, Car } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import IconCard from "@/components/ui/IconCard";
import SectionTitle from "@/components/ui/SectionTitle";

interface VehicleType {
  icon: LucideIcon;
  title: string;
  description: string;
}

const vehicleTypes: VehicleType[] = [
  { icon: Truck, title: "Poids lourds (PL)", description: "Camions, semi-remorques, bus" },
  { icon: Truck, title: "Véhicules utilitaires (VU)", description: "Fourgons, camionnettes" },
  { icon: Car, title: "Voitures particulières (VL)", description: "Tous types de véhicules légers" },
];

export default function VehiclesGrid() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionTitle>Types de Véhicules</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {vehicleTypes.map((vehicle) => (
            <IconCard key={vehicle.title} {...vehicle} variant="centered" />
          ))}
        </div>
      </div>
    </section>
  );
}
