import HeroStatsCard from "@/components/hero/hero-stats-card";
import type {LucideIcon} from "lucide-react";
import {AlertCircle, ArrowRight, ClipboardList, Layers, Search, Settings, Wrench} from "lucide-react";
import Link from "next/link";

const STATS = [
    {title: "+10", value: "Ans d'exp."},
    {title: "50", value: "Km rayon"},
    {title: "7j/7", value: "Urgences"},
] as const;

const SERVICES: { icon: LucideIcon; title: string }[] = [
    {icon: Search, title: "Diagnostic électrique et mécanique"},
    {icon: Wrench, title: "Réparation et remplacement de pièces"},
    {icon: Settings, title: "Maintenance et entretien"},
    {icon: ClipboardList, title: "Préparation et passage aux mines"},
    {icon: AlertCircle, title: "Dépannage et interventions d'urgence"},
];

export default function HeroCard() {
    return (
        <div
            className="w-full max-w-[520px] bg-black/40 border border-white/15 rounded-2xl p-6 backdrop-blur-md shadow-2xl shadow-black/20">
            <p className="font-condensed text-[15px] tracking-[0.18em] uppercase text-accent-light font-bold mb-4">
                ⚡ Intervention Rapide sur Site
            </p>
            <div
                className="grid grid-cols-3 rounded-xl overflow-hidden"
                style={{gap: "1px", background: "rgba(255,255,255,0.08)"}}
            >
                {STATS.map(({title, value}) => (
                    <HeroStatsCard key={value} title={title} value={value}/>
                ))}
            </div>

            {/* Services */}
            <div className="mt-5 pt-5 border-t border-white/10">
                <p className="font-condensed text-[15px] tracking-[0.18em] uppercase text-accent-light font-bold mb-3.5 flex items-center gap-2.5">
                    <Layers className="w-4.5 h-4.5" strokeWidth={2}/>
                    Nos Services
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                    {SERVICES.map(({icon: Icon, title}) => (
                        <div
                            key={title}
                            className="flex items-center gap-3.5 bg-white/8 border border-white/10 rounded-xl px-4 py-4"
                        >
                            <div
                                className="w-10 h-10 rounded-lg bg-accent-light/20 flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5 text-accent-light" strokeWidth={1.75}/>
                            </div>
                            <span className="text-white text-[14px] font-semibold leading-tight">{title}</span>
                        </div>
                    ))}
                </div>
                <Link
                    href="/prestations"
                    className="group flex items-center justify-center gap-2.5 mt-4 w-full bg-accent-light text-blue-deep font-bold text-[15px] px-6 py-3 rounded-xl hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-light/30 transition-all"
                >
                    Voir toutes nos prestations
                    <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1"/>
                </Link>
            </div>
        </div>
    );
}
