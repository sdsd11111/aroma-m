import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import {
    PhoneOff,
    BatteryCharging,
    Heart,
    Star,
    Mountain,
    Compass,
    Sprout,
    TrendingUp,
    Users,
    CheckCircle2,
    Calendar,
    Send
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Aroma de Montaña | Retiros Espirituales y Desconexión Digital en Ecuador",
    description: "Recupera tu paz en Aroma de Montaña. Ofrecemos retiros espirituales, meditación y desconexión digital en el corazón de los Andes ecuatorianos. Bienestar mental cerca de Quito.",
    keywords: ["Retiros espirituales Ecuador", "Desconexión digital", "Bienestar mental Quito", "Meditación en la naturaleza", "Hacienda Aroma de Montaña"],
};

export default function Home() {
    return (
        <div className="bg-aroma-cream text-aroma-coffee overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-aroma-coffee/30 z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url("/images/home/hero-main.webp")', backgroundColor: '#2c5e3e' }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-aroma-cream/20" />
                </div>

                <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-16">
                    <FadeIn>
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-white leading-[1.2] mb-6 tracking-wide drop-shadow-lg">
                            Desconecta del caos urbano, <br className="hidden sm:block" />
                            <span className="italic text-aroma-cream underline decoration-aroma-leaf/30 decoration-4 underline-offset-8">reconecta con tu esencia</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-white/95 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light tracking-widest mb-10 drop-shadow-md uppercase">
                            Aroma de Montaña: El retorno a lo esencial en el corazón de los Andes.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.4}>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                            <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                <Button size="lg" className="bg-aroma-leaf hover:bg-aroma-leaf/90 border-none px-10 w-full text-xs tracking-widest uppercase">
                                    Reserva tu Retiro
                                </Button>
                            </a>
                            <Link href="/hacienda" className="w-full sm:w-auto">
                                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-aroma-coffee px-10 w-full text-xs tracking-widest uppercase backdrop-blur-sm">
                                    Conoce el Santuario
                                </Button>
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* 2. SECCIÓN: LA REALIDAD DE LA FATIGA DIGITAL (EL PROBLEMA) */}
            <Section className="bg-aroma-cream py-20 md:py-32 overflow-hidden px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <FadeIn direction="right">
                        <div className="space-y-6 md:space-y-8">
                            <span className="text-aroma-leaf font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">El Problema</span>
                            <h2 className="text-3xl md:text-5xl lg:text-6xl leading-tight font-serif text-aroma-coffee tracking-tight">
                                El costo invisible del éxito urbano.
                            </h2>
                            <div className="text-lg md:text-xl text-aroma-coffee/80 leading-relaxed font-light italic border-l-4 border-aroma-leaf pl-6 py-2 font-serif tracking-wide">
                                "No puedes encontrar claridad en el mismo ruido que te la robó."
                            </div>
                            <div className="space-y-4">
                                <ExpandableText
                                    text="En las calles de Quito, Guayaquil y Cuenca, el estrés no es solo una sensación, es una epidemia silenciosa. El 70% de los profesionales vive en un estado de alerta constante, desconectados de su bienestar emocional por la sobrecarga digital."
                                    maxChars={180}
                                    className="text-base md:text-lg text-aroma-coffee/70 leading-relaxed"
                                />
                                <p className="text-base md:text-lg text-aroma-coffee/70 leading-relaxed">
                                    Aroma de Montaña nace como la respuesta lógica a este agotamiento. Un espacio donde el Wi-Fi se cambia por aire puro y las notificaciones por el sonido del bosque.
                                </p>
                            </div>
                            <div className="pt-6 grid grid-cols-2 gap-4 md:gap-8">
                                <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-xl">
                                    <Image
                                        src="/images/home/urban-stress.webp"
                                        alt="Estrés laboral en la ciudad - Aroma de Montaña"
                                        fill
                                        className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/20" />
                                </div>
                                <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-xl mt-6 md:mt-12">
                                    <Image
                                        src="/images/retiros/digital-detox.webp"
                                        alt="Desconexión digital - Aroma de Montaña"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn direction="left" delay={0.3}>
                        <div className="relative h-[400px] md:h-[600px] lg:h-[700px] w-full bg-earth-200 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl mt-12 lg:mt-0">
                            <Image
                                src="/images/home/nature-healing.webp"
                                alt="Retrato minimalista de persona buscando equilibrio - Aroma de Montaña"
                                fill
                                className="object-cover grayscale mix-blend-multiply opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-aroma-coffee/60 to-transparent" />
                            <div className="absolute bottom-10 left-8 right-8 md:bottom-12 md:left-12 md:right-12 text-white">
                                <p className="font-serif text-2xl md:text-3xl mb-4 italic tracking-wider">El burnout no es cansancio, es desconexión.</p>
                                <div className="h-1 w-20 md:w-24 bg-aroma-leaf" />
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 3. SECCIÓN: CONCEPTO 360 (LA PROPUESTA DE VALOR) */}
            <Section className="bg-aroma-coffee text-aroma-cream py-20 md:py-32 px-6">
                <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
                    <FadeIn>
                        <span className="text-aroma-leaf font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-6 block">Propuesta de Valor</span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 text-white tracking-tight">
                            Arquitectura que respira, espacios que sanan.
                        </h2>
                        <ExpandableText
                            text="Nuestro enfoque 360 no es solo estética; es una integración total entre la Hacienda y la naturaleza. Hemos diseñado un ecosistema rústico-elegante donde cada rincón invita a la introspección."
                            maxChars={150}
                            className="text-lg md:text-xl text-aroma-cream/70 leading-relaxed font-light"
                        />
                    </FadeIn>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {[
                        {
                            title: "Arquitectura Consciente",
                            desc: "Espacios construidos con materiales nobles que respetan la energía del entorno.",
                            image: "/images/hacienda/architecture.webp",
                            icon: Compass
                        },
                        {
                            title: "Santuario de Desconexión",
                            desc: "Zonas libres de tecnología para permitir un 'reset' profundo del sistema nervioso.",
                            image: "/images/hacienda/concept-360.webp",
                            icon: PhoneOff
                        },
                        {
                            title: "Inmersión Natural",
                            desc: "Acceso directo a rutas de meditación y paisajes que redefinen la paz.",
                            image: "/images/hacienda/nature-water.webp",
                            icon: Mountain
                        }
                    ].map((item, i) => (
                        <FadeIn key={i} delay={i * 0.2}>
                            <div className="group relative h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-xl">
                                <Image
                                    src={item.image}
                                    alt={`${item.title} - Aroma de Montaña`}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-500" />
                                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                                    <div className="bg-aroma-leaf w-10 h-10 md:w-12 md:h-12 rounded-full mb-6 flex items-center justify-center text-white">
                                        <item.icon className="h-5 w-5 md:h-6 md:w-6" />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-serif mb-4 text-white underline decoration-aroma-leaf/50 decoration-2 underline-offset-8 tracking-wider">
                                        {item.title}
                                    </h3>
                                    <p className="text-aroma-cream/80 leading-relaxed font-light text-xs md:text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* 4. SECCIÓN: PROGRAMAS DE TRANSFORMACIÓN (EL PRODUCTO) */}
            <Section className="bg-aroma-cream py-20 md:py-32 px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
                    <FadeIn direction="right" className="order-2 lg:order-1">
                        <div className="h-full relative rounded-[2rem] md:rounded-[3rem] overflow-hidden min-h-[400px] md:min-h-[600px] shadow-2xl">
                            <Image
                                src="/images/hacienda/nature-gardens.webp"
                                alt="Retiro espiritual en las montañas de Ecuador - Aroma de Montaña"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-aroma-coffee/30 to-transparent" />
                        </div>
                    </FadeIn>

                    <div className="flex flex-col justify-center space-y-8 md:space-y-10 order-1 lg:order-2">
                        <FadeIn direction="left">
                            <span className="text-aroma-leaf font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">Programas</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-aroma-coffee leading-tight mt-4 tracking-tight">
                                Experiencias diseñadas para el bienestar real.
                            </h2>
                            <div className="mt-6">
                                <ExpandableText
                                    text="Nuestros retiros no son simples escapadas; son protocolos de reconexión. Por una inversión de $80 por persona, accedes a una metodología probada de bienestar mental y espiritual."
                                    maxChars={150}
                                    className="text-base md:text-lg text-aroma-coffee/70 leading-relaxed"
                                />
                            </div>
                        </FadeIn>

                        <div className="grid gap-4 md:gap-6">
                            {[
                                { title: "Meditación Guiada", desc: "Técnicas milenarias para calmar la mente en entornos de alta montaña.", icon: Heart },
                                { title: "Nutrición Consciente", desc: "Menús diseñados con productos orgánicos de nuestra propia huerta.", icon: Sprout },
                                { title: "Talleres de Gestión de Estrés", desc: "Herramientas prácticas para llevar la calma de la montaña de vuelta a la ciudad.", icon: BatteryCharging }
                            ].map((service, idx) => (
                                <FadeIn key={idx} direction="left" delay={idx * 0.1}>
                                    <div className="flex gap-4 md:gap-6 p-5 md:p-6 bg-white border border-aroma-leaf/10 rounded-2xl hover:border-aroma-leaf/50 transition-all group shadow-sm hover:shadow-md">
                                        <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 bg-aroma-cream rounded-xl flex items-center justify-center text-aroma-leaf group-hover:bg-aroma-leaf group-hover:text-white transition-colors duration-500">
                                            <service.icon className="h-6 w-6 md:h-7 md:w-7" />
                                        </div>
                                        <div>
                                            <h4 className="font-serif text-xl md:text-2xl text-aroma-coffee mb-1 md:mb-2 tracking-wide">{service.title}</h4>
                                            <p className="text-aroma-coffee/60 leading-relaxed text-xs md:text-sm font-light">{service.desc}</p>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>

            {/* 4. SECCIÓN ESTRATÉGICA (Retiros) */}
            <Section className="py-20 md:py-32 bg-white">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aroma-leaf/10 text-aroma-leaf text-[10px] uppercase font-bold tracking-[0.2em] mb-6">
                            <Compass className="h-3 w-3" />
                            <span>Próximas Experiencias</span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-aroma-coffee mb-6">
                            Retiros para el Alma
                        </h2>
                        <p className="text-aroma-coffee/60 text-lg font-light">
                            Programas inmersivos diseñados para reducir el cortisol y elevar el espíritu.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <FadeIn className="h-full">
                        <div className="relative h-full min-h-[400px] lg:min-h-[600px] rounded-[3rem] overflow-hidden group">
                            <Image
                                src="/images/home/retreat-experience.webp"
                                alt="Experiencia de retiro en grupo"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <div className="absolute bottom-0 left-0 p-10 text-white">
                                <h3 className="font-serif text-3xl mb-2">Desconexión Total</h3>
                                <p className="font-light opacity-90">Recupera tu ritmo natural.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="space-y-6">
                        <FadeIn delay={0.1}>
                            <div className="p-8 rounded-[2.5rem] bg-aroma-cream/30 hover:bg-aroma-cream/50 transition-colors border border-aroma-coffee/5 flex gap-6 items-start group cursor-pointer">
                                <div className="bg-white p-4 rounded-2xl shadow-sm text-center min-w-[80px]">
                                    <span className="block text-xs uppercase tracking-wider text-aroma-leaf font-bold">FEB</span>
                                    <span className="block text-2xl font-serif text-aroma-coffee">15</span>
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl text-aroma-coffee mb-2 group-hover:text-aroma-leaf transition-colors">Retiro "Silencio Andino"</h3>
                                    <p className="text-aroma-coffee/60 text-sm font-light leading-relaxed mb-4">
                                        3 días de meditación guiada y caminatas conscientes. Ideal para principiantes en mindfulness.
                                    </p>
                                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-aroma-coffee/40">
                                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> 12 Cupos</span>
                                        <span className="flex items-center gap-1 text-aroma-leaf"><Star className="h-3 w-3" /> Popular</span>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="p-8 rounded-[2.5rem] bg-aroma-cream/30 hover:bg-aroma-cream/50 transition-colors border border-aroma-coffee/5 flex gap-6 items-start group cursor-pointer">
                                <div className="bg-white p-4 rounded-2xl shadow-sm text-center min-w-[80px]">
                                    <span className="block text-xs uppercase tracking-wider text-aroma-leaf font-bold">MAR</span>
                                    <span className="block text-2xl font-serif text-aroma-coffee">02</span>
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl text-aroma-coffee mb-2 group-hover:text-aroma-leaf transition-colors">Detox Digital & Vitalidad</h3>
                                    <p className="text-aroma-coffee/60 text-sm font-light leading-relaxed mb-4">
                                        Enfoque en nutrición orgánica y desconexión tecnológica absoluta. Resetea tu sistema.
                                    </p>
                                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-aroma-coffee/40">
                                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> 10 Cupos</span>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <div className="bg-aroma-coffee text-white p-8 rounded-[2.5rem] text-center mt-8">
                                <p className="font-serif text-xl mb-6">¿Buscas una experiencia personalizada?</p>
                                <Link href="/retiros">
                                    <Button className="bg-aroma-leaf hover:bg-white hover:text-aroma-leaf text-white w-full tracking-widest uppercase text-xs py-6">
                                        Ver Todos los Retiros
                                    </Button>
                                </Link>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </Section>

            {/* 5. PRUEBA SOCIAL / COMUNIDAD */}
            <Section className="py-20 md:py-32 bg-aroma-cream relative overflow-hidden">
                <div className="absolute top-0 right-0 p-20 opacity-5">
                    <Heart className="w-96 h-96" />
                </div>

                <div className="grid md:grid-cols-2 gap-20 items-center max-w-5xl mx-auto relative z-10">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl text-aroma-coffee mb-8 leading-tight">
                            "Llegué buscando silencio, encontré mi <span className="italic text-aroma-leaf">voz</span>."
                        </h2>
                        <div className="space-y-6">
                            <div className="flex gap-1 text-aroma-leaf">
                                {[1, 2, 3, 4, 5].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-current" />
                                ))}
                            </div>
                            <p className="text-aroma-coffee/70 text-lg font-light italic leading-relaxed">
                                "La experiencia en Aroma de Montaña superó todo lo que imaginaba. No es solo el lugar, que es mágico, es la intención detrás de cada detalle. Volví a mi trabajo renovada y con herramientas reales."
                            </p>
                            <div>
                                <p className="font-bold text-aroma-coffee uppercase tracking-widest text-xs">María Augusta R.</p>
                                <p className="text-aroma-coffee/50 text-xs mt-1">Gerente de Marketing, Quito</p>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn direction="left" delay={0.2} className="relative">
                        <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl relative max-w-sm mx-auto">
                            <Image
                                src="/images/home/testimonials-bg.webp"
                                alt="Comunidad Aroma de Montaña"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 md:right-10 bg-white px-8 py-4 rounded-2xl shadow-lg border border-aroma-leaf/10">
                            <span className="block font-serif text-3xl text-aroma-leaf">400+</span>
                            <span className="text-[10px] uppercase tracking-widest text-aroma-coffee/60 font-bold">Almas Reconectadas</span>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 6. NEWSLETTER */}
            <Section className="py-20 md:py-32 bg-aroma-coffee text-aroma-cream">
                <div className="max-w-4xl mx-auto text-center">
                    <FadeIn>
                        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
                            Tu Dosis Semanal de Calma Andina
                        </h2>
                        <p className="text-aroma-cream/70 text-lg font-light mb-10">
                            Suscríbete a nuestro newsletter y recibe inspiración, consejos de bienestar y acceso exclusivo a nuestros próximos retiros.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Tu correo electrónico"
                                className="flex-grow bg-aroma-coffee/50 border border-aroma-cream/30 text-white placeholder:text-aroma-cream/70 focus:outline-none focus:border-aroma-leaf focus:ring-1 focus:ring-aroma-leaf py-4 px-6 rounded-xl transition-all"
                            />
                            <Button
                                type="submit"
                                className="bg-aroma-leaf hover:bg-aroma-leaf/90 text-white py-6 px-8 rounded-xl uppercase tracking-widest text-xs shadow-lg"
                            >
                                Suscribirme
                            </Button>
                        </form>
                        <p className="text-aroma-cream/50 text-xs mt-4">
                            Prometemos no enviar spam. Solo buenas vibras andinas.
                        </p>
                    </FadeIn>
                </div>
            </Section>

            {/* SECCIÓN 7: PREGUNTAS FRECUENTES (Restaurada) */}
            <Section className="py-20 md:py-32 bg-white px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    <FadeIn>
                        <div className="lg:sticky lg:top-32">
                            <span className="text-aroma-leaf font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs">Dudas Comunes</span>
                            <h2 className="text-3xl md:text-5xl font-serif text-aroma-coffee mt-6 mb-8 leading-tight">
                                Todo lo que necesitas saber antes de desconectar.
                            </h2>
                            <p className="text-aroma-coffee/70 text-lg font-light leading-relaxed mb-8">
                                Entendemos que dar el paso hacia el silencio puede generar preguntas. Aquí aclaramos los aspectos clave de tu experiencia.
                            </p>
                            <Link href="/contacto">
                                <Button variant="outline" className="border-aroma-coffee/20 text-aroma-coffee hover:bg-aroma-coffee hover:text-white px-8">
                                    Tengo otra pregunta
                                </Button>
                            </Link>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2} direction="left">
                        <FAQAccordion />
                    </FadeIn>
                </div>
            </Section>

            {/* 7. CTA FINAL */}
            <Section className="py-20 md:py-32 bg-aroma-cream">
                <FadeIn>
                    <div className="bg-aroma-leaf py-16 px-8 md:py-24 md:px-12 rounded-[2.5rem] md:rounded-[4rem] text-center text-white relative overflow-hidden group shadow-3xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                        <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
                            <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-tight tracking-tight">¿Listo para recuperar tu centro?</h3>
                            <p className="text-white/90 text-sm md:text-lg lg:text-xl font-light leading-relaxed max-w-2xl mx-auto italic">
                                "Estamos a un retiro de distancia de tu mejor versión. Reserva ahora y sé de los protagonistas de este 2026."
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                    <Button size="lg" className="bg-white text-aroma-leaf hover:bg-aroma-cream hover:scale-105 transition-all w-full md:w-auto tracking-widest text-[10px] uppercase px-12 py-7 shadow-xl">Reserva tu Cupo</Button>
                                </a>
                                <Link href="/contacto" className="w-full sm:w-auto">
                                    <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 w-full md:w-auto tracking-widest text-[10px] uppercase px-12 py-7 backdrop-blur-sm">Contactar a la Tribu</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </Section>

            {/* Sección 8: Mapa de Ubicación */}
            <Section className="py-20 md:py-32 bg-white">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-4xl md:text-6xl text-aroma-coffee mb-6 tracking-tight">
                            Encuentra el Santuario
                        </h2>
                        <p className="text-aroma-coffee/60 text-lg md:text-xl font-light max-w-3xl mx-auto">
                            A solo minutos de Quito, en el corazón de los Andes ecuatorianos.
                        </p>
                    </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="w-full h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl border border-aroma-coffee/10">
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
        </div>
    );
}
