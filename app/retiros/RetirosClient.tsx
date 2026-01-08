"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import {
    Check,
    Calendar,
    Clock,
    MapPin,
    BellOff,
    Wind,
    Users,
    Leaf,
    Brain,
    Utensils,
    MessageSquare,
    ShieldCheck,
    TrendingUp,
    Coffee,
    ArrowRight
} from "lucide-react";

export function RetirosClient() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <main className="bg-white overflow-x-hidden">
            {/* 1. Hero Section: El Llamado a la Calma */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: y1 }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src="/images/retiros/hero-retreat.webp"
                        alt="Persona meditando frente a montañas de los Andes al amanecer"
                        fill
                        priority
                        className="object-cover scale-110"
                    />
                </motion.div>
                <div className="absolute inset-0 bg-aroma-coffee/40 z-[1]" />

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <FadeIn>
                        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 md:mb-6 tracking-tight leading-none drop-shadow-xl font-medium">
                            Tu pausa necesaria <br className="hidden md:block" />
                            <span className="italic opacity-90">comienza aquí.</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-lg md:text-2xl text-aroma-cream/90 max-w-3xl mx-auto font-light leading-relaxed mb-10 drop-shadow-md">
                            Deja atrás el agotamiento crónico y la sobrecarga digital. Únete a una experiencia de inmersión total en la naturaleza diseñada para resetear tu mente y cuerpo.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.4}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="bg-aroma-leaf hover:bg-white hover:text-aroma-coffee text-white border-2 border-transparent px-10 py-8 text-lg tracking-widest uppercase transition-all duration-300 shadow-2xl group">
                                    Reservar mi cupo ($80 USD)
                                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </a>
                        </div>
                    </FadeIn>
                </div>

                {/* Scrolled Down Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
                    <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/50" />
                </div>
            </section>

            {/* 2. Sección: ¿Por qué Aroma de Montaña? (El Contraste) */}
            <Section className="bg-aroma-cream/30">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <FadeIn direction="right" className="space-y-6">
                        <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">El Contraste</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-aroma-coffee tracking-tight">
                            Del "Burnout" a la Claridad Mental.
                        </h2>
                        <p className="text-aroma-coffee/70 text-lg md:text-xl leading-relaxed font-light">
                            El ritmo de las grandes ciudades en Ecuador no se detiene, pero tú sí puedes hacerlo. En Aroma de Montaña, hemos creado un protocolo de bienestar que ataca la raíz del estrés moderno.
                        </p>

                        <div className="pt-8 grid sm:grid-cols-1 gap-6">
                            {[
                                { icon: BellOff, title: "Desconexión Digital", desc: "Liberamos tu sistema nervioso del bombardeo de notificaciones." },
                                { icon: Wind, title: "Silencio Sanador", desc: "Espacios sagrados donde el único sonido es el susurro del viento." },
                                { icon: Users, title: "Reconexión Humana", desc: "Grupos reducidos para fomentar un sentido de pertenencia real." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5 group p-6 bg-white rounded-2xl shadow-sm border border-aroma-coffee/5 hover:shadow-md transition-all">
                                    <div className="p-3 bg-aroma-cream rounded-xl group-hover:bg-aroma-leaf/10 transition-colors">
                                        <item.icon className="h-6 w-6 text-aroma-leaf" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-aroma-coffee uppercase tracking-widest text-xs mb-1">{item.title}</h4>
                                        <p className="text-sm text-aroma-coffee/60 font-light">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>

                    <FadeIn direction="left" className="relative h-[500px] md:h-[700px] rounded-[3rem] overflow-hidden shadow-2xl order-first lg:order-last">
                        <Image
                            src="/images/retiros/digital-detox.webp"
                            alt="Atmósfera de paz en Aroma de Montaña"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee/30 to-transparent" />
                    </FadeIn>
                </div>
            </Section>

            {/* 3. Sección: La Experiencia 360 (Lo que incluye) */}
            <Section id="experiencia" className="bg-aroma-coffee text-white overflow-hidden">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">Un día de transformación integral.</h2>
                        <p className="text-aroma-cream/70 text-lg font-light">
                            Por una inversión de $80 por persona, accedes a un programa completo de sanación y descanso. Todo bajo nuestro <span className="text-aroma-leaf font-medium italic">Concepto 360</span>.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { icon: Leaf, title: "Inmersión en la Naturaleza", desc: "Caminatas conscientes por senderos privados de la hacienda.", img: "/images/retiros/sanctuary-360.webp" },
                        { icon: Brain, title: "Sesiones de Mindfulness", desc: "Meditación guiada diseñada para principiantes y avanzados.", img: "/images/retiros/hero-retreat.webp" },
                        { icon: Utensils, title: "Alimentación Consciente", desc: "Almuerzo orgánico con ingredientes cosechados en nuestra propia tierra.", img: "/images/retiros/program-included.webp" },
                        { icon: MessageSquare, title: "Talleres de Gestión", desc: "Herramientas prácticas para mantener la calma en tu entorno laboral.", img: "/images/retiros/daily-schedule.webp" },
                        { icon: ShieldCheck, title: "Acceso al Santuario", desc: "Uso libre de áreas de descanso y contemplación.", img: "/images/retiros/sanctuary-360.webp" },
                        { icon: Coffee, title: "Coffee Experience", desc: "Cata de café de especialidad producido en la misma hacienda.", img: "/images/retiros/program-included.webp" }
                    ].map((item, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee to-transparent opacity-80" />
                                <div className="absolute bottom-0 left-0 p-8">
                                    <div className="p-3 bg-aroma-leaf w-fit rounded-xl mb-4 group-hover:scale-110 transition-transform">
                                        <item.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
                                    <p className="text-white/60 text-sm font-light leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* 4. Sección: Itinerario del Retiro (Timeline) */}
            <Section className="bg-aroma-cream/20">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <FadeIn>
                        <span className="text-aroma-leaf font-bold tracking-[0.3em] uppercase text-xs">La Ruta</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-aroma-coffee mt-2 mb-4">El camino hacia tu interior.</h2>
                        <p className="text-aroma-coffee/60 font-light">Un flujo diseñado para soltar y recibir.</p>
                    </FadeIn>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-aroma-coffee/10 before:to-transparent">
                    {[
                        { time: "08:30", title: "Bienvenida", desc: "Infusión de hierbas de la montaña y entrega de kit de desconexión." },
                        { time: "09:30", title: "Apertura", desc: "Círculo de intención y meditación guiada al aire libre." },
                        { time: "11:00", title: "Caminata Sensorial", desc: "Reconexión con la tierra y baños de bosque medicinal." },
                        { time: "13:00", title: "Banquete Orgánico", desc: "Comida nutritiva en comunidad, productos de nuestra huerta." },
                        { time: "15:00", title: "Taller Digital", desc: "Estrategias para un estilo de vida más balanceado y consciente." },
                        { time: "17:00", title: "Cierre", desc: "Ritual de gratitud y despedida frente a la fogata al atardecer." }
                    ].map((item, i) => (
                        <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-aroma-cream text-aroma-leaf shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                <Clock className="h-5 w-5" />
                            </div>
                            <FadeIn direction={i % 2 === 0 ? "right" : "left"} className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 md:p-8 bg-white rounded-3xl shadow-sm border border-aroma-coffee/5 hover:border-aroma-leaf/30 transition-all">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="font-serif text-xl md:text-2xl text-aroma-coffee">{item.title}</div>
                                    <time className="font-mono text-sm font-bold text-aroma-leaf bg-aroma-leaf/10 px-3 py-1 rounded-full">{item.time}</time>
                                </div>
                                <div className="text-aroma-coffee/60 font-light text-sm md:text-base">{item.desc}</div>
                            </FadeIn>
                        </div>
                    ))}
                </div>
            </Section>

            {/* 5. Sección: Beneficios Científicos */}
            <Section className="bg-aroma-leaf text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-20 opacity-10 rotate-12">
                    <Brain size={400} />
                </div>
                <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                    <FadeIn direction="right">
                        <div>
                            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Los beneficios de <br /> volver a lo natural.</h2>
                            <p className="text-xl text-white/80 font-light leading-relaxed mb-10">
                                Basándonos en estudios de bienestar mental, nuestras estancias están diseñadas para generar cambios químicos reales en tu organismo.
                            </p>

                            <ul className="space-y-6">
                                {[
                                    "Reducir niveles de cortisol (estrés) en un 40%.",
                                    "Mejorar significativamente la calidad del sueño.",
                                    "Fomentar la creatividad al silenciar el ruido externo.",
                                    "Fortalecer el sistema inmunológico."
                                ].map((benefit, i) => (
                                    <li key={i} className="flex gap-4 items-center text-lg">
                                        <div className="h-2 w-2 bg-aroma-cream rounded-full" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn direction="left">
                        <div className="relative aspect-square bg-white/10 rounded-full p-12 backdrop-blur-sm border border-white/20 animate-pulse-slow">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-8xl md:text-9xl font-serif mb-2">40%</div>
                                    <div className="text-sm uppercase tracking-widest font-bold text-aroma-cream">- Estrés</div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 6. Sección: Testimonios de la Comunidad */}
            <Section className="bg-white">
                <div className="text-center mb-20">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl text-aroma-coffee">Voces que encontraron su centro.</h2>
                    </FadeIn>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {[
                        { name: "Carlos M.", role: "Abogado (Quito)", text: "Pensé que no podía dejar el celular ni un minuto. Aroma de Montaña me enseñó que el mundo no se detiene si yo descanso. Salí renovado." },
                        { name: "Elena R.", role: "Emprendedora (Cuenca)", text: "La comida, la vista y la paz que se respira son inigualables. Es la mejor inversión que he hecho por mi salud este año." }
                    ].map((test, i) => (
                        <FadeIn key={i} delay={i * 0.2}>
                            <div className="p-10 md:p-14 bg-aroma-cream/30 rounded-[3rem] border border-aroma-coffee/5 relative">
                                <div className="absolute top-10 right-10 text-aroma-leaf opacity-20">
                                    <MessageSquare size={60} />
                                </div>
                                <p className="text-xl md:text-2xl italic text-aroma-coffee/80 leading-relaxed mb-8">"{test.text}"</p>
                                <div>
                                    <div className="font-bold text-aroma-coffee tracking-widest uppercase text-xs">{test.name}</div>
                                    <div className="text-aroma-leaf text-sm">{test.role}</div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* 7. Sección Final: Reserva y Preventa */}
            <Section className="pb-0 overflow-hidden">
                <div className="bg-aroma-coffee rounded-t-[4rem] text-white p-12 md:p-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/retiros/hero-retreat.webp')] bg-cover bg-center opacity-10" />

                    <div className="relative z-10 text-center max-w-4xl mx-auto">
                        <FadeIn>
                            <h2 className="font-serif text-5xl md:text-7xl mb-8">Tu refugio te está esperando.</h2>
                            <p className="text-lg md:text-xl text-aroma-cream/70 mb-12 font-light">
                                Los cupos son limitados para garantizar una experiencia íntima. <br className="hidden md:block" />
                                No dejes que el estrés decida por ti.
                            </p>

                            <div className="inline-block bg-white/5 border border-white/10 p-10 md:p-16 rounded-[3rem] backdrop-blur-md mb-12">
                                <div className="grid md:grid-cols-2 gap-12 items-center">
                                    <div className="text-left">
                                        <span className="text-aroma-leaf text-sm font-bold uppercase tracking-widest">Inversión All Inclusive</span>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="text-6xl md:text-8xl font-serif text-white">$80</span>
                                            <span className="text-white/40">USD</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer" className="w-full">
                                            <Button size="lg" className="w-full bg-aroma-leaf hover:bg-white hover:text-aroma-coffee py-8 text-sm uppercase tracking-[0.3em] font-bold">
                                                Reservar Ahora
                                            </Button>
                                        </a>
                                        <p className="text-xs text-white/40 text-center italic">
                                            Únete a más de 500 personas que buscan vivir con propósito este 2026.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>

                        {/* Inversionistas Banner */}
                        <FadeIn delay={0.3}>
                            <div className="mt-12 pt-12 border-t border-white/5">
                                <div className="bg-aroma-leaf/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-aroma-leaf/20">
                                    <div className="flex items-center gap-4 text-left">
                                        <TrendingUp className="text-aroma-leaf h-8 w-8 shrink-0" />
                                        <p className="text-sm font-light">¿Crees en el poder del bienestar? Descubre cómo ser parte de nuestra expansión.</p>
                                    </div>
                                    <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" className="text-xs tracking-widest uppercase border-black text-black hover:bg-black hover:text-white py-5 px-8 font-bold">
                                            Ver Oportunidad de Inversión
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </Section>
        </main>
    );
}
