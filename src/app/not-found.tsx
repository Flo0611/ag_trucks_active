import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page introuvable",
};

export default function NotFound() {
    return (
        <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 text-center">
            {/* Logo */}
            <img
                src="/assets/logo2.svg"
                alt="Logo AG Truck Active"
                className="w-64 sm:w-80 mb-10"
            />

            {/* 404 */}
            <h1
                className="font-condensed font-black text-[clamp(100px,20vw,200px)] leading-none text-blue-deep/10 select-none"
            >
                404
            </h1>

            {/* Message */}
            <h2
                className="text-2xl sm:text-3xl font-bold text-gray-900 -mt-6 mb-3"
                style={{ fontFamily: "var(--font-display)" }}
            >
                Page introuvable
            </h2>
            <p className="text-gray-500 max-w-md mb-10 leading-relaxed">
                La page que vous recherchez n&apos;existe pas ou a été déplacée.
                Pas de panique, on vous remet sur la route&nbsp;!
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-3.5 justify-center">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-mid to-blue-light text-white font-bold text-[15px] px-8 py-4 rounded-xl shadow-lg shadow-blue-mid/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-mid/50 transition-all"
                >
                    Retour à l&apos;accueil
                </Link>
                <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 bg-white border border-gray-200 text-gray-700 font-medium text-[15px] px-7 py-4 rounded-xl hover:bg-gray-50 transition-all"
                >
                    Nous contacter
                </Link>
            </div>
        </section>
    );
}
