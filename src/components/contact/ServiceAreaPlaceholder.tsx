import { MapPin } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

export default function ServiceAreaPlaceholder() {
  return (
    <div className="mt-14">
      <SectionTitle>Notre Zone d&apos;Intervention</SectionTitle>
      <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm text-center">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <MapPin className="w-7 h-7 text-[#1a2f7a]" strokeWidth={1.75} />
        </div>
        <p className="text-gray-700 font-medium text-[15px]">
          Interventions dans un rayon de 50 km autour de Brive-la-Gaillarde
        </p>
        <p className="text-gray-500 text-sm mt-1.5">
          Corrèze (19) et départements limitrophes
        </p>
      </div>
    </div>
  );
}
