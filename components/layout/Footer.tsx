import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Youtube, Music, Send } from "lucide-react"; // Music used for TikTok if not available, Send for newsletter button
import { Button } from "@/components/ui/Button";

export function Footer() {
    return (
        <footer className="bg-aroma-coffee text-aroma-cream py-16 md:py-24 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                {/* Brand */}
                <div className="space-y-6 lg:max-w-xs">
                    <div className="flex items-center gap-4">
                        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-aroma-cream/20 bg-white/5">
                            <Image
                                src="/images/logo.jpg"
                                alt="Logo Aroma de Montaña"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-serif text-2xl font-medium text-white tracking-wider">
                            Aroma de Montaña
                        </span>
                    </div>
                    <p className="text-aroma-cream/70 leading-relaxed text-sm font-light italic">
                        "Un refugio para desconectar del caos y reconectar con tu esencia en los Andes."
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-aroma-leaf/20 hover:text-white transition-all duration-300 border border-white/10">
                            <Youtube className="h-4 w-4" />
                        </a>
                        <a href="https://www.instagram.com/hacienda.aromademontana/?hl=es-la" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-aroma-leaf/20 hover:text-white transition-all duration-300 border border-white/10">
                            <Instagram className="h-4 w-4" />
                        </a>
                        <a href="https://www.facebook.com/haciendaaromademontana?locale=es_LA" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-aroma-leaf/20 hover:text-white transition-all duration-300 border border-white/10">
                            <Facebook className="h-4 w-4" />
                        </a>
                        <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-aroma-leaf/20 hover:text-white transition-all duration-300 border border-white/10">
                            <Music className="h-4 w-4" /> {/* Generic Music icon for TikTok */}
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-serif text-lg mb-6 text-white tracking-widest uppercase text-xs font-bold">Explora</h4>
                    <ul className="space-y-4 text-sm font-light">
                        <li>
                            <Link href="/retiros" className="hover:text-aroma-leaf transition-colors flex items-center gap-2">
                                <span className="h-px w-3 bg-aroma-leaf/30" />
                                Retiros Espirituales
                            </Link>
                        </li>
                        <li>
                            <Link href="/hacienda" className="hover:text-aroma-leaf transition-colors flex items-center gap-2">
                                <span className="h-px w-3 bg-aroma-leaf/30" />
                                La Hacienda
                            </Link>
                        </li>
                        <li>
                            <Link href="/blog" className="hover:text-aroma-leaf transition-colors flex items-center gap-2">
                                <span className="h-px w-3 bg-aroma-leaf/30" />
                                Blog de Bienestar
                            </Link>
                        </li>
                        <li>
                            <Link href="/contacto" className="hover:text-aroma-leaf transition-colors flex items-center gap-2">
                                <span className="h-px w-3 bg-aroma-leaf/30" />
                                Contacto
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-serif text-lg mb-6 text-white tracking-widest uppercase text-xs font-bold">Contacto</h4>
                    <ul className="space-y-4 text-sm font-light text-aroma-cream/70">
                        <li className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest text-aroma-leaf mb-1">Email</span>
                            info@aromademontana.com
                        </li>
                        <li className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest text-aroma-leaf mb-1">Teléfono</span>
                            +593 96 341 0409
                        </li>
                        <li className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest text-aroma-leaf mb-1">Ubicación</span>
                            Valle de los Chillos, Ecuador
                        </li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="space-y-6">
                    <h4 className="font-serif text-lg text-white tracking-widest uppercase text-xs font-bold">Newsletter</h4>
                    <p className="text-aroma-cream/70 text-sm font-light">"Suscríbete para recibir dosis de calma en tu bandeja de entrada."</p>
                    <div className="flex gap-2 group">
                        <input
                            type="email"
                            placeholder="Tu email..."
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-aroma-leaf w-full transition-all"
                        />
                        <button className="bg-aroma-leaf p-2.5 rounded-xl hover:bg-aroma-leaf/90 transition-all shadow-lg shadow-aroma-leaf/20 translate-y-0 active:scale-95">
                            <Send className="h-4 w-4 text-white" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 md:px-12 mt-16 md:mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                    Aroma de Montaña - Hacienda. Todos los derechos reservados 2026.
                </p>
                <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/30">
                    <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                    <a href="#" className="hover:text-white transition-colors">Términos</a>
                    <a href="#" className="hover:text-white transition-colors">Cookies</a>
                </div>
            </div>
        </footer>
    );
}
