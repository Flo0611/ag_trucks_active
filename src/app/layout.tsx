import type { Metadata } from "next";
import { DM_Sans, Sora, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyButton from "@/components/ui/EmergencyButton";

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
  title: "AG Truck Active – Mécanique Mobile Poids Lourds",
  description:
    "Spécialiste en mécanique mobile poids lourds et véhicules particuliers. Interventions rapides dans un rayon de 50 km autour de Brive-la-Gaillarde.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${sora.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <EmergencyButton />
      </body>
    </html>
  );
}
