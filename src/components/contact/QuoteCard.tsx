const EMAIL = "ag.ta19@hotmail.com";
const EMAIL_SUBJECT = "Demande de devis – AG Truck Active";
const EMAIL_BODY = `Bonjour,

Je souhaite obtenir un devis pour les informations suivantes :

- Type de véhicule (PL / VU / VL) : 
- Nature de l'intervention souhaitée : 
- Localisation : 
- Type d'intervention (urgence / sur rendez-vous) : 

Cordialement,`;

const requiredInfoItems = [
    "Type de véhicule (PL, VU, VL)",
    "Nature de l'intervention souhaitée",
    "Localisation",
    "Urgence ou sur intervention",
];

export default function QuoteCard() {
    const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;

    return (
        <div>
            <h2
                className="text-xl font-bold text-gray-900 mb-6"
                style={{fontFamily: "var(--font-display)"}}
            >
                Demande de Devis
            </h2>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    Pour une demande de devis ou d&apos;information, veuillez nous contacter par email
                    ou téléphone. Nous vous répondrons dans les plus brefs délais.
                </p>

                <div className="bg-blue-50 rounded-xl p-4 mb-5">
                    <p className="font-semibold text-gray-900 text-sm mb-3">
                        Informations à fournir :
                    </p>
                    <ul className="space-y-1.5 text-sm text-gray-600">
                        {requiredInfoItems.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1a2f7a] shrink-0"/>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <a
                    href={mailtoLink}
                    className="block w-full bg-[#1a2f7a] hover:bg-[#152568] text-white text-center font-semibold py-3.5 rounded-xl transition-colors text-sm"
                >
                    Envoyer un Email
                </a>
            </div>
        </div>
    );
}
