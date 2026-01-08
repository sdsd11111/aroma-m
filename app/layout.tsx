import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter" });

const florensa = localFont({
    src: "./fonts/Florensa-Demo.ttf",
    variable: "--font-florensa",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Aroma de Montaña | Hacienda de Retiros Espirituales",
    description: "Desconecta del caos urbano y reconecta con tu esencia en Aroma de Montaña. Retiros de bienestar, meditación y naturaleza en Ecuador.",
    icons: {
        icon: "/images/favicon.ico",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={`${inter.variable} ${florensa.variable}`}>
            <body className={inter.className}>
                <Navbar />
                <main className="min-h-screen pt-[72px]">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
