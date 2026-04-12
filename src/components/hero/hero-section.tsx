import HeroHeading from "@/components/hero/hero-heading";
import Image from "next/image";
import Link from "next/link";
import HeroCard from "@/components/hero/hero-card";

export default function HeroSectionHome() {
    return (
        <section
            className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-12 pt-[120px] pb-20 px-6 md:px-14 overflow-hidden">
            {/* Background image – object-top keeps the top of the vertical photo visible */}
            <Image
                src="/assets/background3.png"
                alt="Mécanicien mobile poids lourds AG Truck Active en intervention sur site"
                fill
                priority
                className="object-cover object-left-top pointer-events-none absolute inset-0 w-full h-full"
            />
            {/* Dark overlay to keep text readable */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-deep/60 via-blue-dark/55 to-blue/50"/>
            <div className="absolute inset-0 grid-pattern"/>
            <div
                className="absolute w-[700px] h-[700px] -top-48 -right-20 rounded-full bg-[radial-gradient(circle,rgba(74,144,226,0.14),transparent_70%)] pointer-events-none"/>
            <div
                className="absolute w-[400px] h-[400px] -bottom-24 -left-16 rounded-full bg-[radial-gradient(circle,rgba(27,58,138,0.2),transparent_70%)] pointer-events-none"/>

            <div className="relative z-10 flex flex-col items-center lg:items-start justify-center self-center">
                <HeroHeading/>
                <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start">
                    <Link
                        href={'/intervention'}
                        className={`inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-mid to-blue-light text-white font-bold text-[15px] px-8 py-4 rounded-xl shadow-lg shadow-blue-mid/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-mid/50 transition-all`}
                    >
                        Demander une intervention
                    </Link>
                    <Link
                        href={'/contact'}
                        className={`inline-flex items-center gap-2.5 bg-white/8 border border-white/20 text-white font-medium text-[15px] px-7 py-4 rounded-xl hover:bg-white/13 transition-all`}
                    >
                        Nous contacter
                    </Link>
                </div>
            </div>
            <div className="relative z-10 hidden lg:flex justify-center items-start self-center">
                <HeroCard/>
            </div>
        </section>
    );
}