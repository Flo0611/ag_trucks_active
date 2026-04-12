import type {LucideIcon} from "lucide-react";
import {AlertCircle, ClipboardList, Search, Settings, Wrench} from "lucide-react";
import IconCard from "@/components/ui/IconCard";
import SectionTitle from "@/components/ui/SectionTitle";

interface Service {
    icon: LucideIcon;
    title: string;
    description: string;
}

const services: Service[] = [
    {
        icon: Search,
        title: "Diagnostic électrique et mécanique",
        description: "Analyse approfondie de vos véhicules pour identifier les pannes [saut de ligne] Lecture des codes défauts",
    },
    {
        icon: Wrench,
        title: "Réparation et remplacement de pièces",
        description: "Interventions qualifiées sur tous types de pièces mécaniques",
    },
    {
        icon: Settings,
        title: "Maintenance et entretien",
        description: "Entretien préventif et curatif de vos véhicules",
    },
    {
        icon: ClipboardList,
        title: "Préparation et passage aux mines",
        description: "Mise en conformité et convoyage aux mines",
    },
    {
        icon: AlertCircle,
        title: "Dépannage et interventions d'urgence",
        description: "Service rapide disponible sur site pour vos urgences",
    },
];

export default function ServicesGrid() {
    return (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
            <SectionTitle>Nos Services</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {services.map((service) => (
                    <IconCard key={service.title} {...service} variant="default"/>
                ))}
            </div>
        </section>
    );
}
