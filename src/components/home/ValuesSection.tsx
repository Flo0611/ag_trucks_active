import { Shield, Clock, CheckCircle, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

const values: Value[] = [
  { icon: Shield, title: "Professionnalisme", description: "Expertise et savoir-faire reconnus" },
  { icon: Clock, title: "Réactivité", description: "Interventions rapides et efficaces" },
  { icon: CheckCircle, title: "Transparence", description: "Devis clairs et détaillés" },
  { icon: MapPin, title: "Proximité", description: "Service mobile sur site" },
];

export default function ValuesSection() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionTitle className="mb-12">Nos Valeurs</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <Icon className="w-6 h-6 text-[#1a2f7a]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-[15px]">{title}</p>
                <p className="text-gray-500 text-sm mt-0.5">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
