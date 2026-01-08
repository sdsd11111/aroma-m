import { Metadata } from "next";
import { HaciendaClient } from "./HaciendaClient";

export const metadata: Metadata = {
    title: "La Hacienda | El Santuario de Bienestar Aroma de Montaña",
    description: "Descubre la arquitectura rústica-elegante y el entorno natural de Aroma de Montaña. Un espacio diseñado bajo el concepto 360 para la sanación en Ecuador.",
};

export default function HaciendaPage() {
    return <HaciendaClient />;
}
