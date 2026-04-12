"use client";

import {useState} from "react";
import {
    Calendar,
    CheckCircle2,
    ChevronDown,
    Hash,
    Loader2,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Truck,
    User,
    Wrench,
} from "lucide-react";

const vehicleTypes = [
    {value: "pl", label: "Poids Lourd (PL)"},
    {value: "vu", label: "Véhicule Utilitaire (VU)"},
    {value: "vl", label: "Véhicule Léger (VL)"},
];

const interventionTypes = [
    {value: "mecanique", label: "Mécanique générale"},
    {value: "freinage", label: "Système de freinage"},
    {value: "pneumatique", label: "Pneumatiques"},
    {value: "electricite", label: "Électricité / Électronique"},
    {value: "entretien", label: "Entretien / Vidange"},
    {value: "diagnostic", label: "Diagnostic"},
    {value: "autre", label: "Autre"},
];

export default function AppointmentForm() {
    const [selectedVehicle, setSelectedVehicle] = useState("");
    const [selectedIntervention, setSelectedIntervention] = useState("");
    const [immat, setImmat] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    function formatImmat(value: string): string {
        // On ne garde que les lettres et chiffres
        const raw = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
        // Format SIV : AA-123-AA
        let formatted = "";
        for (let i = 0; i < raw.length && i < 7; i++) {
            if (i === 2 || i === 5) formatted += "-";
            formatted += raw[i];
        }
        return formatted;
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        const payload = {
            nom: formData.get("nom") as string,
            telephone: formData.get("telephone") as string,
            email: (formData.get("email") as string) || undefined,
            adresse: formData.get("adresse") as string,
            typeVehicule: formData.get("typeVehicule") as string,
            typeIntervention: formData.get("typeIntervention") as string,
            marqueModele: formData.get("marqueModele") as string,
            annee: (formData.get("annee") as string) || undefined,
            immat: formData.get("immat") as string,
            vin: (formData.get("vin") as string) || undefined,
            message: (formData.get("message") as string) || undefined,
        };

        try {
            const res = await fetch("/api/send-intervention", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Erreur lors de l'envoi.");
            }

            setIsSubmitted(true);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Une erreur est survenue. Veuillez réessayer."
            );
        } finally {
            setIsLoading(false);
        }
    }

    if (isSubmitted) {
        return (
            <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-10">
                <div className="bg-white border border-gray-100 rounded-2xl p-10 shadow-sm text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                        <CheckCircle2 className="w-8 h-8 text-green-600" strokeWidth={1.5}/>
                    </div>
                    <h2
                        className="text-2xl font-bold text-gray-900 mb-3"
                        style={{fontFamily: "var(--font-display)"}}
                    >
                        Demande envoyée !
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
                        Nous avons bien reçu votre demande d&apos;intervention. Notre équipe vous
                        contactera dans les plus brefs délais pour organiser l&apos;intervention.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-10">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
                <h2
                    className="text-xl font-bold text-gray-900 mb-1"
                    style={{fontFamily: "var(--font-display)"}}
                >
                    Demande d&apos;intervention
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                    Remplissez le formulaire ci-dessous et nous vous recontacterons pour confirmer.
                </p>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* --- Informations personnelles --- */}
                    <fieldset>
                        <legend
                            className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2"
                            style={{fontFamily: "var(--font-display)"}}
                        >
                            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                                <User className="w-3.5 h-3.5 text-[#1a2f7a]" strokeWidth={2}/>
                            </div>
                            Vos informations
                        </legend>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Nom */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Nom complet <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                    <input
                                        name="nom"
                                        type="text"
                                        required
                                        placeholder="Jean Dupont"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>

                            {/* Téléphone */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Téléphone <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                           strokeWidth={1.75}/>
                                    <input
                                        name="telephone"
                                        type="tel"
                                        required
                                        placeholder="06 12 34 56 78"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="jean@exemple.fr"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>

                            {/* Localisation */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Adresse d&apos;intervention <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                            strokeWidth={1.75}/>
                                    <input
                                        name="adresse"
                                        type="text"
                                        required
                                        placeholder="Ville ou adresse complète"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>
                        </div>
                    </fieldset>

                    {/* --- Véhicule & intervention --- */}
                    <fieldset>
                        <legend
                            className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2"
                            style={{fontFamily: "var(--font-display)"}}
                        >
                            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                                <Truck className="w-3.5 h-3.5 text-[#1a2f7a]" strokeWidth={2}/>
                            </div>
                            Véhicule & intervention
                        </legend>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Type de véhicule */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Type de véhicule <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <Truck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                           strokeWidth={1.75}/>
                                    <select
                                        name="typeVehicule"
                                        required
                                        value={selectedVehicle}
                                        onChange={(e) => setSelectedVehicle(e.target.value)}
                                        className={`w-full pl-10 pr-9 py-2.5 border border-gray-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50 ${
                                            selectedVehicle ? "text-gray-800" : "text-gray-400"
                                        }`}
                                    >
                                        <option value="" disabled>
                                            Sélectionnez
                                        </option>
                                        {vehicleTypes.map(({value, label}) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"/>
                                </div>
                            </div>

                            {/* Type d'intervention */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Type d&apos;intervention <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                            strokeWidth={1.75}/>
                                    <select
                                        name="typeIntervention"
                                        required
                                        value={selectedIntervention}
                                        onChange={(e) => setSelectedIntervention(e.target.value)}
                                        className={`w-full pl-10 pr-9 py-2.5 border border-gray-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50 ${
                                            selectedIntervention ? "text-gray-800" : "text-gray-400"
                                        }`}
                                    >
                                        <option value="" disabled>
                                            Sélectionnez
                                        </option>
                                        {interventionTypes.map(({value, label}) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"/>
                                </div>
                            </div>

                            {/* Marque / Modèle */}
                            <div className="sm:col-span-2">
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Marque & modèle du véhicule <span className="text-red-400">*</span>
                                </label>
                                <input
                                    name="marqueModele"
                                    type="text"
                                    required
                                    placeholder="Ex : Renault Master, Iveco Daily..."
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                Année du véhicule
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                <input
                                    name="annee"
                                    type="text"
                                    placeholder="Ex : 2019"
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            {/* IMMAT */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    Immatriculation <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                    <input
                                        name="immat"
                                        type="text"
                                        required
                                        value={immat}
                                        onChange={(e) => setImmat(formatImmat(e.target.value))}
                                        placeholder="AA-123-AA"
                                        maxLength={9}
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50 uppercase tracking-widest font-semibold"
                                    />
                                </div>
                            </div>

                            {/* VIN */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    VIN
                                </label>
                                <div className="relative">
                                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                    <input
                                        name="vin"
                                        type="text"
                                        placeholder="Ex : VF1AB000012345678"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>
                        </div>
                    </fieldset>

                    {/* --- Message --- */}
                    <fieldset>
                        <legend
                            className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2"
                            style={{fontFamily: "var(--font-display)"}}
                        >
                            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                                <MessageSquare className="w-3.5 h-3.5 text-[#1a2f7a]" strokeWidth={2}/>
                            </div>
                            Informations complémentaires
                        </legend>

                        <textarea
                            name="message"
                            rows={4}
                            placeholder="Décrivez votre problème ou précisez vos besoins..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50 resize-none"
                        />
                    </fieldset>

                    {/* --- Error message --- */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                            {error}
                        </div>
                    )}

                    {/* --- Submit --- */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#1a2f7a] hover:bg-[#152568] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-colors text-sm shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin"/>
                                    Envoi en cours...
                                </>
                            ) : (
                                "Envoyer ma demande"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
