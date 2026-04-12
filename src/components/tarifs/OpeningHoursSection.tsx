import {Calendar, Clock} from "lucide-react";

interface OpeningSlot {
    label: string;
    hours: string;
}

const openingSlots: OpeningSlot[] = [
    {label: "Lundi – Vendredi", hours: "8h – 18h"},
    {label: "Samedi (sur rendez-vous)", hours: "8h – 12h"},
];

export default function OpeningHoursSection() {
    return (
        <div className="mt-4">
            <h2
                className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"
                style={{fontFamily: "var(--font-display)"}}
            >
                <Clock className="w-5 h-5 text-[#1a2f7a]"/>
                Horaires d&apos;Ouverture
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {openingSlots.map(({label, hours}) => (
                    <div key={label} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                            <Calendar className="w-4 h-4"/>
                            <span className="text-sm font-medium">{label}</span>
                        </div>
                        <p className="text-[#1a2f7a] font-bold text-2xl">{hours}</p>
                    </div>
                ))}
            </div>

            <div
                className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-800 leading-relaxed">
                <strong>Note : </strong> Interventions d&apos;urgence disponibles en dehors des
                horaires d&apos;ouverture (nuit, week-end, jours fériés) selon les tarifs dépannage
                spécifiques.
            </div>
        </div>
    );
}
