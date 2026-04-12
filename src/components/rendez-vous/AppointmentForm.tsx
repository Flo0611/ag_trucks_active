"use client";

import {useState} from "react";
import {CheckCircle2, ChevronDown, Mail, MapPin, MessageSquare, Phone, Truck, User, Wrench,} from "lucide-react";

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

const timeSlots = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
];

export default function AppointmentForm() {
    const [selectedVehicle, setSelectedVehicle] = useState("");
    const [selectedIntervention, setSelectedIntervention] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (isSubmitted) {
        return (
            <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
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
                        Nous avons bien reçu votre demande de rendez-vous. Notre équipe vous
                        contactera dans les plus brefs délais pour confirmer votre créneau.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
                <h2
                    className="text-xl font-bold text-gray-900 mb-1"
                    style={{fontFamily: "var(--font-display)"}}
                >
                    Prendre rendez-vous
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                    Remplissez le formulaire ci-dessous et nous vous recontacterons pour confirmer.
                </p>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setIsSubmitted(true);
                    }}
                    className="space-y-8"
                >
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
                                    type="text"
                                    placeholder="Ex : Renault Master, Iveco Daily..."
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                Année
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                        strokeWidth={1.75}/>
                                <input
                                    type="text"
                                    required
                                    placeholder="Ville ou adresse complète"
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Email */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    IMMAT <span className="text-red-400">*</span>
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                          strokeWidth={1.75}/>
                                    <input
                                        type="email"
                                        placeholder="jean@exemple.fr"
                                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50"
                                    />
                                </div>
                            </div>

                            {/* Localisation */}
                            <div>
                                <label className="block text-sm text-gray-600 mb-1.5 font-medium">
                                    VIN
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                                            strokeWidth={1.75}/>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Ville ou adresse complète"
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
                            rows={4}
                            placeholder="Décrivez votre problème ou précisez vos besoins..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a2f7a]/20 focus:border-[#1a2f7a] transition-colors bg-gray-50/50 resize-none"
                        />
                    </fieldset>

                    {/* --- Submit --- */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full bg-[#1a2f7a] hover:bg-[#152568] text-white font-semibold py-3.5 rounded-xl transition-colors text-sm shadow-md hover:shadow-lg cursor-pointer"
                        >
                            Demander un rendez-vous
                        </button>
                        <p className="text-gray-400 text-xs text-center mt-3">
                            Nous vous recontacterons sous 24h pour confirmer votre créneau.
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
