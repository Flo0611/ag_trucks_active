"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {Menu, Wrench, X} from "lucide-react";

const links = [
    {href: "/", label: "Accueil"},
    {href: "/prestations", label: "Prestations"},
    {href: "/tarifs", label: "Tarifs & Horaires"},
    {href: "/intervention", label: "Demande d'intervention"},
    {href: "/contact", label: "Contact"},
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="bg-[#1a2f7a] sticky top-0 z-50 shadow-lg">
            <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div
                        className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 transition-colors">
                        <Wrench className="w-4 h-4 text-white" strokeWidth={2.5}/>
                    </div>
                    <div className="leading-tight">
                        <p className="text-white font-bold text-sm tracking-wide"
                           style={{fontFamily: "var(--font-display)"}}>
                            AG TRUCK ACTIVE
                        </p>
                        <p className="text-white/60 text-[10px] tracking-wider uppercase">
                            Mécanique Mobile Poids Lourds
                        </p>
                    </div>
                </Link>

                {/* Desktop nav */}
                <ul className="hidden md:flex items-center gap-1">
                    {links.map(({href, label}) => {
                        const isActive = pathname === href;
                        const isContact = label === "Contact";
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        isContact
                                            ? "bg-blue-500 hover:bg-blue-400 text-white"
                                            : isActive
                                                ? "bg-white/20 text-white"
                                                : "text-white/75 hover:text-white hover:bg-white/10"
                                    }`}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Mobile menu button */}
                <button
                    className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                >
                    {menuOpen ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
                </button>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden bg-[#152568] border-t border-white/10">
                    <ul className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
                        {links.map(({href, label}) => {
                            const isActive = pathname === href;
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                            isActive
                                                ? "bg-white/20 text-white"
                                                : "text-white/75 hover:text-white hover:bg-white/10"
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </header>
    );
}
