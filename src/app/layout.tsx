import type {Metadata} from "next";
import {Barlow_Condensed, DM_Sans, Sora} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyButton from "@/components/ui/EmergencyButton";
import {JsonLd} from "@/components/seo/JsonLd";
import React from "react";
import {Analytics} from "@vercel/analytics/next"
import {SpeedInsights} from "@vercel/speed-insights/next"

const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    weight: ["400", "500", "600", "700"],
});

const sora = Sora({
    subsets: ["latin"],
    variable: "--font-display",
    weight: ["600", "700", "800"],
});

const barlowCondensed = Barlow_Condensed({
    subsets: ["latin"],
    variable: "--font-condensed",
    weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://ag-truck-active.fr"),
    title: {
        default: "AG Truck Active – Mécanique Mobile Poids Lourds à Brive-la-Gaillarde",
        template: "%s | AG Truck Active",
    },
    description:
        "Spécialiste en mécanique mobile poids lourds et véhicules particuliers à Brive-la-Gaillarde. Diagnostic, réparation, dépannage et entretien directement sur site dans un rayon de 50 km.",
    keywords: [
        "mécanique mobile",
        "poids lourds",
        "dépannage poids lourds",
        "mécanique poids lourds Brive",
        "réparation camion",
        "entretien poids lourds",
        "diagnostic poids lourds",
        "mécanicien mobile",
        "dépannage camion Brive-la-Gaillarde",
        "mécanique mobile Corrèze",
        "AG Truck Active",
        "AG Truck",
        "Truck",
        "AG Truck Active Brive",
        "Truck Active",
        "intervention sur site",
        "passage aux mines",
        "préparation mines poids lourds",
        "mécanique",
        "dépannage",
        "mecanique",
        "depannage",
        "depanage",
        "panne poids lourd",
        "panne",
        "panne camion",
        "à domicile",
        "sur place",
        "brive la gaillarde",
        "brive",
        "correze",
        "corrèze",
        "mécanicien poids lourds",
        "mécanicien",
    ],
    authors: [{name: "AG Truck Active"}],
    creator: "AG Truck Active",
    openGraph: {
        type: "website",
        locale: "fr_FR",
        url: "https://ag-truck-active.fr",
        siteName: "AG Truck Active",
        title: "AG Truck Active – Mécanique Mobile Poids Lourds à Brive-la-Gaillarde",
        description:
            "Spécialiste en mécanique mobile poids lourds et véhicules particuliers. Diagnostic, réparation, dépannage et entretien directement sur site dans un rayon de 50 km autour de Brive-la-Gaillarde.",
        images: [
            {
                url: "/assets/og-image.png",
                width: 1200,
                height: 630,
                alt: "AG Truck Active – Mécanique Mobile Poids Lourds",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "AG Truck Active – Mécanique Mobile Poids Lourds",
        description:
            "Interventions de mécanique mobile pour poids lourds et véhicules particuliers à Brive-la-Gaillarde et alentours.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: "https://ag-truck-active.fr",
    },
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr" className={`${dmSans.variable} ${sora.variable} ${barlowCondensed.variable}`}>
        <body className="min-h-screen flex flex-col">
        <JsonLd/>
        <Navbar/>
        <main className="flex-1">{children}</main>
        <Footer/>
        <EmergencyButton/>
        <Analytics/>
        <SpeedInsights/>
        </body>
        </html>
    );
}
