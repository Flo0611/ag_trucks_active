import { ClipboardList, CalendarDays, Wrench } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "1",
    title: "Décrivez votre besoin",
    description: "Renseignez les informations sur votre véhicule et la nature de l'intervention souhaitée.",
  },
  {
    icon: CalendarDays,
    step: "2",
    title: "Choisissez votre créneau",
    description: "Sélectionnez la date et l'heure qui vous conviennent parmi nos disponibilités.",
  },
  {
    icon: Wrench,
    step: "3",
    title: "Confirmation & intervention",
    description: "Nous confirmons votre rendez-vous et intervenons directement sur site.",
  },
];

export default function AppointmentSteps() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <h2
        className="text-2xl font-bold text-gray-900 text-center mb-10"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Comment ça marche ?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {steps.map(({ icon: Icon, step, title, description }) => (
          <div
            key={step}
            className="relative bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Step number badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[#1a2f7a] text-white text-xs font-bold flex items-center justify-center shadow">
              {step}
            </div>

            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4 mt-2">
              <Icon className="w-7 h-7 text-[#1a2f7a]" strokeWidth={1.5} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1.5 text-[15px]">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
