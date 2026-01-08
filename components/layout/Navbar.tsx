"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Mountain } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Retiros", href: "/retiros" },
    { name: "La Hacienda", href: "/hacienda" },
    { name: "Blog", href: "/blog" },
    { name: "Contacto", href: "/contacto" },
];

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Always show solid header (coffee) as requested
    const showSolidHeader = true;

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-aroma-coffee/95 backdrop-blur-md shadow-md py-3"
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden rounded-full border transition-all duration-300 border-aroma-cream/20">
                        <Image
                            src="/images/logo.jpg"
                            alt="Logo Aroma de Montaña"
                            fill
                            className="object-cover duration-300 group-hover:scale-110"
                        />
                    </div>
                    <span className="font-serif text-xl md:text-2xl font-medium transition-colors duration-300 tracking-wide text-aroma-cream">
                        Aroma de Montaña
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="font-medium text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 text-aroma-cream/80 hover:text-white"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
                        <Button
                            size="sm"
                            className="px-8 py-2.5 text-xs tracking-widest uppercase transition-all duration-300 bg-aroma-leaf hover:bg-white hover:text-aroma-coffee text-white"
                        >
                            Reservar
                        </Button>
                    </a>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 transition-colors text-aroma-cream"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle Menu"
                >
                    {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "fixed inset-0 z-40 transform transition-transform duration-500 md:hidden bg-aroma-coffee",
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="flex flex-col items-center justify-center h-full gap-10 p-10">
                    {navLinks.map((link, idx) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "font-serif text-4xl text-aroma-cream hover:text-aroma-leaf transition-all duration-300 transform",
                                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                            )}
                            style={{ transitionDelay: `${idx * 100}ms` }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="https://wa.me/593963410409"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "w-full max-w-xs transition-all duration-500 delay-500",
                            isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <Button className="w-full text-sm tracking-[0.3em] uppercase py-8 bg-aroma-leaf hover:bg-aroma-leaf/90">
                            Reservar Ahora
                        </Button>
                    </a>
                </div>
            </div>
        </header>
    );
}
