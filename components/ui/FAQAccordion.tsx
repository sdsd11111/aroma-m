"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        question: "¿Qué es exactamente un retiro de desconexión digital?",
        answer: "Es una experiencia diseñada para liberar tu sistema nervioso del agotamiento causado por el uso excesivo de tecnología y redes sociales. En Aroma de Montaña, te proporcionamos un entorno natural sereno donde puedes dejar de lado tus dispositivos para recuperar el equilibrio emocional y el descanso mental profundo."
    },
    {
        question: "¿Cuál es el costo de participación y qué incluye?",
        answer: "Nuestros retiros tienen un valor de $80 por persona (más transporte). Este valor incluye el acceso a la hacienda bajo el concepto 360, sesiones de meditación guiada, alimentación consciente con productos locales y herramientas prácticas para la gestión del estrés a largo plazo."
    },
    {
        question: "¿Necesito experiencia previa en meditación o espiritualidad?",
        answer: "En absoluto. Hemos diseñado guías para principiantes que te permitirán iniciarte en la meditación mindfulness de forma sencilla y efectiva. Nuestro objetivo es que cualquier profesional, sin importar su nivel de práctica, pueda beneficiarse de la paz de la montaña."
    },
    {
        question: "¿Por qué el proyecto se enfoca en ciudades como Quito, Guayaquil y Cuenca?",
        answer: "Estas ciudades presentan los índices más altos de densidad poblacional y estrés laboral en Ecuador. Aroma de Montaña nace como una solución directa para los habitantes de estas zonas urbanas que se ven afectados por el ritmo acelerado y la fatiga digital."
    },
    {
        question: "Como inversionista, ¿cuál es la proyección de crecimiento del proyecto?",
        answer: "Aroma de Montaña tiene como meta alcanzar un mínimo de 511 reservaciones combinadas para el periodo 2025-2026. Además de los retiros, el modelo de negocio incluye alquileres y una visión de escalabilidad que integra el bienestar con el apoyo a causas y comunidades locales."
    },
    {
        question: "¿Cómo se involucra Aroma de Montaña con la comunidad local?",
        answer: "No somos un proyecto aislado; tenemos raíces profundas en el bienestar colectivo y la comunidad local. Apoyamos iniciativas sociales y ambientales, como la reforestación, asegurando que cada reserva contribuya también al desarrollo de las familias de la zona."
    }
];

export function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="space-y-4">
            {faqData.map((item, index) => (
                <div
                    key={index}
                    className="bg-white rounded-3xl border border-aroma-coffee/5 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-6 group"
                    >
                        <h3 className="font-semibold text-lg md:text-xl text-aroma-coffee group-hover:text-aroma-leaf transition-colors pr-4">
                            {item.question}
                        </h3>
                        <ChevronDown
                            className={cn(
                                "h-6 w-6 text-aroma-leaf flex-shrink-0 transition-transform duration-300",
                                openIndex === index && "rotate-180"
                            )}
                        />
                    </button>

                    <AnimatePresence initial={false}>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                                    <div className="bg-aroma-cream/30 rounded-2xl p-6 md:p-8 border-l-4 border-aroma-leaf">
                                        <p className="text-aroma-coffee/70 leading-relaxed font-light">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
