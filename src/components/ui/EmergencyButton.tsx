import { Phone } from "lucide-react";

export default function EmergencyButton() {
  return (
    <a
      href="tel:0671061987"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm pl-4 pr-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
    >
      <Phone className="w-4 h-4" strokeWidth={2.5} />
      <span className="hidden sm:inline">Appelez-nous en cas d&apos;urgence</span>
      <span className="sm:hidden">Urgence</span>
    </a>
  );
}
