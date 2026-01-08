"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import {
    History,
    Compass,
    Grape,
    Droplets,
    TreePine,
    TrendingUp,
    ArrowRight,
    Hammer,
    Mountain,
    Trees,
    Users
} from "lucide-react";
import Link from "next/link";

export function HaciendaClient() {
    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 500], [0, 150]);

    return (
        <main className="bg-[#F9F7F2] overflow-x-hidden">
            {/* 1. Hero Section: La Majestuosidad de lo Auténtico */}
            {/* 1. Hero Section: La Hacienda */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: yHero }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/images/hacienda/hero-property.webp"
                        alt="Fachada principal de la Hacienda Aroma de Montaña al amanecer"
                        fill
                        priority
                        className="object-cover scale-110"
                    />
                </motion.div>
                <div className="absolute inset-0 bg-aroma-coffee/40 z-[1]" />

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <FadeIn>
                        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-8xl mb-6 tracking-tight leading-none drop-shadow-2xl font-medium">
                            El refugio donde <br className="hidden md:block" />
                            <span className="italic">la tierra cuenta historias.</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-lg md:text-2xl text-aroma-cream/90 max-w-4xl mx-auto font-light leading-relaxed drop-shadow-md">
                            Más que una propiedad, un ecosistema diseñado para la quietud. Ubicada en el corazón latente de las montañas, nuestra hacienda es el punto de encuentro entre la tradición ecuatoriana y el diseño consciente.
                        </p>
                    </FadeIn>
                </div>

                {/* Scrolled Down Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
                    <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/50" />
                </div>
            </section>

            {/* 2. Sección: El Origen y el Propósito (Nuestra Historia) */}
            <Section className="py-24 md:py-32">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <FadeIn direction="right" className="space-y-8">
                        <div>
                            <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">Nuestro Legado</span>
                            <h2 className="font-serif text-4xl md:text-6xl text-aroma-coffee mt-4 tracking-tight">
                                Un legado de bienestar para las nuevas generaciones.
                            </h2>
                        </div>
                        <div className="space-y-6">
                            <p className="text-aroma-coffee/70 text-lg md:text-xl leading-relaxed font-light">
                                Aroma de Montaña no nació como un hotel, sino como un propósito. En un mundo saturado de ruido y fatiga digital, sentimos la urgencia de recuperar un espacio donde el ser humano pudiera volver a lo básico sin sacrificar la elegancia.
                            </p>
                            <blockquote className="border-l-4 border-aroma-leaf pl-8 py-2">
                                <p className="text-2xl md:text-3xl font-serif text-aroma-coffee italic leading-snug">
                                    "Recuperamos una joya arquitectónica rural para convertirla en el primer Hub de Bienestar Integral del país, integrando a la comunidad local en cada paso del camino."
                                </p>
                            </blockquote>
                        </div>
                    </FadeIn>

                    <FadeIn direction="left" className="relative h-[500px] md:h-[700px] rounded-[3rem] overflow-hidden shadow-2xl">
                        <Image
                            src="/images/hacienda/origin-story.webp"
                            alt="Detalle artesanal de la hacienda"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-aroma-coffee/10" />
                        <div className="absolute inset-x-0 bottom-0 p-10 bg-gradient-to-t from-aroma-coffee/80 to-transparent text-white">
                            <p className="text-sm tracking-widest uppercase font-bold text-aroma-cream/60 mb-2">Autenticidad</p>
                            <p className="text-xl font-light italic">Artesanía local grabada en cada piedra.</p>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 3. Sección: Filosofía de Diseño "Concepto 360" */}
            <div className="px-6 md:px-12">
                <Section className="bg-aroma-coffee text-white overflow-hidden rounded-[4rem]">
                    <div className="text-center max-w-4xl mx-auto mb-20">
                        <FadeIn>
                            <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">Diseño Consciente</span>
                            <h2 className="font-serif text-4xl md:text-6xl mt-4 mb-6">Arquitectura Vernácula <br /> y Consciencia Espacial.</h2>
                            <p className="text-aroma-cream/70 text-lg md:text-xl font-light">
                                Aplicamos el <span className="text-aroma-leaf font-medium italic">Estilo Gráfico 360</span>, un enfoque donde el diseño, la luz natural y el entorno se fusionan para crear una experiencia inmersiva de paz.
                            </p>
                        </FadeIn>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Hammer,
                                title: "Materiales Nobles",
                                desc: "Piedra volcánica, madera tratada y fibras naturales que mantienen una temperatura y energía orgánica.",
                                img: "/images/hacienda/architecture.webp"
                            },
                            {
                                icon: Compass,
                                title: "Geometría Sagrada",
                                desc: "Espacios de meditación diseñados para maximizar la acústica del silencio y las vistas panorámicas.",
                                img: "/images/hacienda/concept-360.webp"
                            },
                            {
                                icon: Trees,
                                title: "Integración Paisajística",
                                desc: "La construcción no invade la montaña; se mimetiza con ella, respetando la flora y fauna endémica.",
                                img: "/images/hacienda/nature-forest.webp"
                            }
                        ].map((item, i) => (
                            <FadeIn key={i} delay={i * 0.2}>
                                <div className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                                    <Image
                                        src={item.img}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee via-aroma-coffee/40 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-10">
                                        <div className="p-4 bg-aroma-leaf w-fit rounded-2xl mb-6 shadow-lg">
                                            <item.icon className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
                                        <p className="text-white/60 text-sm font-light leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </Section>
            </div>

            {/* 4. Sección: Sostenibilidad y Comunidad (Valor para Inversionistas) */}
            <Section>
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <FadeIn direction="right" className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl order-last lg:order-first">
                        <Image
                            src="/images/hacienda/nature-gardens.webp"
                            alt="Huerta orgánica de la hacienda"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-aroma-coffee/20" />
                        <div className="absolute top-10 left-10">
                            <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
                                <div className="h-3 w-3 bg-aroma-leaf rounded-full animate-pulse" />
                                <span className="font-serif text-aroma-coffee font-medium">Huerta Aroma de Montaña</span>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn direction="left" className="space-y-10">
                        <div>
                            <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">Activo Consciente</span>
                            <h2 className="font-serif text-4xl md:text-5xl text-aroma-coffee mt-4 mb-6">Un compromiso con la tierra que nos sostiene.</h2>
                            <p className="text-aroma-coffee/70 text-lg md:text-xl font-light leading-relaxed">
                                Nuestro modelo operativo es circular. Entendemos que la verdadera exclusividad reside en la sostenibilidad. No solo protegemos el entorno, sino que potenciamos el desarrollo humano de nuestra zona.
                            </p>
                        </div>

                        <div className="grid gap-6">
                            {[
                                { icon: TreePine, title: "Kilómetro Cero", desc: "El 90% de nuestros insumos provienen de agricultores locales y nuestra huerta." },
                                { icon: Droplets, title: "Energía y Agua", desc: "Sistemas de captación de agua lluvia y progresiva implementación de energías limpias." },
                                { icon: Users, title: "Impacto Social", desc: "Fuente de empleo directo para familias locales, motor del turismo de bienestar." }
                            ].map((metric, i) => (
                                <div key={i} className="flex gap-6 p-6 bg-white rounded-3xl border border-aroma-coffee/5 shadow-sm hover:shadow-md transition-all group">
                                    <div className="p-3 bg-aroma-cream rounded-xl group-hover:bg-aroma-leaf/10 transition-colors shrink-0">
                                        <metric.icon className="h-6 w-6 text-aroma-leaf" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-aroma-coffee uppercase tracking-widest text-[10px] mb-1">{metric.title}</h4>
                                        <p className="text-sm text-aroma-coffee/60 font-light leading-snug">{metric.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 5. Sección: El Entorno Natural */}
            <Section className="bg-aroma-cream/20">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <FadeIn>
                        <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">El Santuario Externo</span>
                        <h2 className="font-serif text-4xl md:text-6xl mt-4 mb-6">Los Guardianes de la Hacienda: El Bosque y la Montaña.</h2>
                        <p className="text-aroma-coffee/70 text-lg font-light">
                            La hacienda es solo el portal. Más allá de nuestras paredes, te esperan hectáreas de senderos privados, ríos cristalinos y una biodiversidad que sirve como el mejor terapeuta.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid md:grid-cols-3 gap-6 h-[600px] md:h-[800px]">
                    <FadeIn direction="right" className="md:col-span-2 relative h-full rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                        <Image
                            src="/images/hacienda/nature-forest.webp"
                            alt="Montañas de la Hacienda"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee/40 to-transparent" />
                    </FadeIn>
                    <div className="grid gap-6 h-full">
                        <FadeIn direction="left" className="relative h-full rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                            <Image
                                src="/images/hacienda/nature-water.webp"
                                alt="Río en la hacienda"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee/40 to-transparent" />
                        </FadeIn>
                        <FadeIn direction="left" delay={0.2} className="relative h-full rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                            <Image
                                src="/images/hacienda/nature-wildlife.webp"
                                alt="Sendero en el bosque"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee/40 to-transparent" />
                        </FadeIn>
                    </div>
                </div>
            </Section>

            {/* 6. Sección: Invitación a la Visión (Cierre Estratégico) */}
            <Section className="py-32">
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                    {/* Guest Invitation */}
                    <FadeIn direction="right">
                        <div className="h-full bg-white p-12 md:p-20 rounded-[4rem] border border-aroma-coffee/5 shadow-xl flex flex-col justify-between group overflow-hidden relative">
                            <div className="absolute -right-20 -bottom-20 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                                <History size={400} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-serif text-4xl md:text-5xl text-aroma-coffee mb-8 tracking-tight">Sé parte de <br /> la experiencia.</h3>
                                <p className="text-aroma-coffee/60 text-lg font-light mb-12">
                                    Ven a vivir el silencio y la majestuosidad de nuestra hacienda en el próximo retiro de bienestar.
                                </p>
                            </div>
                            <div className="relative z-10">
                                <Link href="/retiros">
                                    <Button size="lg" className="bg-aroma-coffee hover:bg-aroma-leaf text-white px-10 py-8 text-sm tracking-[0.3em] uppercase group transform transition-all duration-300">
                                        Explorar Programas
                                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Investor Invitation */}
                    <FadeIn direction="left">
                        <div className="h-full bg-aroma-coffee p-12 md:p-20 rounded-[4rem] text-white shadow-2xl flex flex-col justify-between group overflow-hidden relative">
                            <div className="absolute -right-20 -bottom-20 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                                <TrendingUp size={400} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-serif text-4xl md:text-5xl mb-8 tracking-tight">Invierte en <br /> la evolución.</h3>
                                <p className="text-aroma-cream/60 text-lg font-light mb-12">
                                    Aroma de Montaña es un activo con alma y rentabilidad. Descubre cómo nuestro modelo está transformando el real estate.
                                </p>
                            </div>
                            <div className="relative z-10">
                                <Button size="lg" variant="outline" className="border-aroma-leaf/30 text-aroma-cream hover:bg-white hover:text-aroma-coffee px-10 py-8 text-sm tracking-[0.3em] uppercase group transform transition-all duration-300">
                                    Ver Oportunidades
                                    <TrendingUp className="ml-2 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </Button>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Section>
        </main>
    );
}
