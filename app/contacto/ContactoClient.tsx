"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
    Mail,
    MessageSquare,
    MapPin,
    Send,
    ArrowRight,
    TrendingUp,
    CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { cn } from "@/lib/utils";

type FormData = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

export function ContactoClient() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        // Simulating API call
        console.log("Form Data:", data);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitted(true);
        reset();
    };

    if (isSubmitted) {
        return (
            <main className="bg-aroma-cream min-h-[80vh] flex items-center justify-center px-6">
                <FadeIn>
                    <div className="max-w-xl w-full bg-white p-12 md:p-16 rounded-[4rem] text-center shadow-2xl border border-aroma-leaf/10">
                        <div className="w-20 h-20 bg-aroma-leaf rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-aroma-leaf/20">
                            <CheckCircle2 className="text-white h-10 w-10" />
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl text-aroma-coffee mb-6">Gracias por conectar.</h2>
                        <p className="text-aroma-coffee/70 text-lg md:text-xl font-light leading-relaxed">
                            Nos tomaremos un momento de silencio para leerte y responderte pronto.
                        </p>
                        <Button
                            onClick={() => setIsSubmitted(false)}
                            className="mt-10 bg-aroma-coffee hover:bg-aroma-leaf text-white px-10 tracking-widest text-[10px] uppercase"
                        >
                            Volver al formulario
                        </Button>
                    </div>
                </FadeIn>
            </main>
        );
    }

    return (
        <main className="bg-aroma-cream overflow-x-hidden">
            {/* 1. Hero Section (Minimalista) */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/contacto/hero-contact.webp"
                        alt="Taza de café humeante en entorno rústico de montaña"
                        fill
                        priority
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-aroma-coffee/30 backdrop-blur-[2px]" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <FadeIn>
                        <h1 className="font-serif text-4xl md:text-6xl lg:text-8xl text-white mb-6 tracking-tight leading-tight">
                            Estamos a un <br className="hidden md:block" />
                            <span className="italic">suspiro de distancia.</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-white/90 text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed drop-shadow-lg">
                            Ya sea para asegurar tu lugar en nuestro próximo retiro o para explorar una alianza como inversionista, queremos escucharte.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* 2 & 3. Núcleo: Formulario y Canales Directos */}
            <Section className="py-20 md:py-32">
                <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-start">
                    {/* Formulario de Contacto */}
                    <FadeIn direction="right">
                        <div className="bg-white p-8 md:p-14 rounded-[3.5rem] shadow-2xl shadow-aroma-coffee/5 border border-aroma-leaf/5">
                            <h2 className="font-serif text-3xl md:text-4xl text-aroma-coffee mb-10 tracking-tight">Envíanos un mensaje</h2>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-aroma-leaf/60 ml-2">Nombre</label>
                                    <input
                                        {...register("name", { required: true })}
                                        placeholder="¿Cómo te llamas?"
                                        className={cn(
                                            "w-full bg-aroma-cream/30 border border-transparent rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:bg-white transition-all",
                                            errors.name && "border-red-300 ring-red-100"
                                        )}
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-aroma-leaf/60 ml-2">Email</label>
                                        <input
                                            {...register("email", {
                                                required: true,
                                                pattern: /^\S+@\S+$/i
                                            })}
                                            placeholder="Tu correo electrónico"
                                            className={cn(
                                                "w-full bg-aroma-cream/30 border border-transparent rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:bg-white transition-all",
                                                errors.email && "border-red-300 ring-red-100"
                                            )}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-aroma-leaf/60 ml-2">Teléfono</label>
                                        <input
                                            {...register("phone")}
                                            placeholder="Para coordinar detalles"
                                            className="w-full bg-aroma-cream/30 border border-transparent rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:bg-white transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-aroma-leaf/60 ml-2">Asunto</label>
                                    <select
                                        {...register("subject", { required: true })}
                                        className="w-full bg-aroma-cream/30 border border-transparent rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:bg-white transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Selecciona una opción</option>
                                        <option value="retiro">Reserva de Retiro ($80 USD)</option>
                                        <option value="inversionista">Información para Inversionistas</option>
                                        <option value="hacienda">Visita a la Hacienda</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-aroma-leaf/60 ml-2">Mensaje</label>
                                    <textarea
                                        {...register("message", { required: true })}
                                        rows={4}
                                        placeholder="Cuéntanos cómo podemos ayudarte..."
                                        className={cn(
                                            "w-full bg-aroma-cream/30 border border-transparent rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-aroma-leaf focus:bg-white transition-all resize-none",
                                            errors.message && "border-red-300 ring-red-100"
                                        )}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-7 bg-aroma-leaf hover:bg-aroma-coffee text-white tracking-[0.3em] uppercase transition-all duration-300 shadow-xl shadow-aroma-leaf/20"
                                >
                                    {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                                    {!isSubmitting && <Send className="ml-3 h-4 w-4" />}
                                </Button>
                            </form>
                        </div>
                    </FadeIn>

                    {/* Canales Directos y Bloque Inversionistas */}
                    <div className="space-y-16">
                        <FadeIn direction="left" delay={0.2}>
                            <h2 className="font-serif text-3xl md:text-4xl text-aroma-coffee mb-8 tracking-tight">Conexión Instantánea</h2>

                            <div className="space-y-10">
                                <div className="flex gap-6 group">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-aroma-leaf transition-colors duration-500">
                                        <MessageSquare className="h-6 w-6 text-aroma-leaf group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold uppercase tracking-widest text-[10px] text-aroma-leaf/60 mb-1">WhatsApp</h4>
                                        <p className="text-aroma-coffee/80 text-lg mb-4">+593 96 341 0409</p>
                                        <Button
                                            variant="outline"
                                            className="border-aroma-leaf text-aroma-leaf hover:bg-aroma-leaf hover:text-white px-8 transition-all"
                                            onClick={() => window.open("https://wa.me/593963410409", "_blank")}
                                        >
                                            Ir a WhatsApp
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="flex gap-6 group">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-aroma-leaf transition-colors duration-500">
                                        <Mail className="h-6 w-6 text-aroma-leaf group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold uppercase tracking-widest text-[10px] text-aroma-leaf/60 mb-1">Email Directo</h4>
                                        <a
                                            href="mailto:hola@aromademontana.com"
                                            className="text-aroma-coffee/80 text-lg md:text-xl font-medium border-b border-aroma-leaf/30 hover:border-aroma-leaf transition-all"
                                        >
                                            hola@aromademontaña.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-6 group">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-aroma-leaf transition-colors duration-500">
                                        <MapPin className="h-6 w-6 text-aroma-leaf group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold uppercase tracking-widest text-[10px] text-aroma-leaf/60 mb-1">Ubicación</h4>
                                        <p className="text-aroma-coffee/80 text-lg leading-relaxed">
                                            En el corazón de la cordillera, Ecuador. <br />
                                            <span className="text-sm font-light italic">(Cerca de los principales centros urbanos).</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>

                        {/* Bloque para Inversionistas */}
                        <FadeIn direction="left" delay={0.4} className="h-full">
                            <div className="bg-aroma-coffee p-10 md:p-14 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group">
                                <TrendingUp className="absolute -right-10 -bottom-10 h-64 w-64 text-white/5 group-hover:scale-110 transition-transform duration-1000" />
                                <div className="relative z-10">
                                    <h3 className="font-serif text-2xl md:text-3xl mb-6 tracking-tight">¿Buscas el dossier financiero?</h3>
                                    <p className="text-aroma-cream/70 text-base md:text-lg font-light leading-relaxed mb-8">
                                        Si tu interés es ser parte del crecimiento de Aroma de Montaña, marca la opción <span className="text-aroma-leaf font-medium italic underline underline-offset-4">'Inversionista'</span> en el formulario o escríbenos directamente con el asunto: <strong>Alianza Estratégica</strong>.
                                    </p>
                                    <Link href="mailto:inversiones@aromademontana.com">
                                        <Button className="bg-aroma-leaf hover:bg-white hover:text-aroma-coffee text-white px-8 tracking-widest text-[10px] uppercase transition-all">
                                            Contactar Inversiones
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </Section>

            {/* 4. Mapa de Ubicación */}
            <Section className="py-20 md:py-32 bg-white">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-4xl md:text-6xl text-aroma-coffee mb-6 tracking-tight">
                            Te Esperamos en la Montaña
                        </h2>
                        <p className="text-aroma-coffee/60 text-lg md:text-xl font-light max-w-3xl mx-auto">
                            Nuestra ubicación privilegiada en el corazón de los Andes ecuatorianos.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="w-full h-[550px] md:h-[650px] rounded-[3rem] overflow-hidden shadow-2xl border border-aroma-coffee/10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959!2d-78.4678!3d-0.2895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTcnMjIuMiJTIDc4wrAyOCcwNC4xIlc!5e0!3m2!1ses!2sec!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </FadeIn>
            </Section>
        </main>
    );
}
