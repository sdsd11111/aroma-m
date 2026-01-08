import { Metadata } from "next";
import { RetirosClient } from "./RetirosClient";

export const metadata: Metadata = {
    title: "Retiros Espirituales y Bienestar en Ecuador | Aroma de Montaña",
    description: "Recupera tu equilibrio mental con nuestros retiros de desconexión digital. Experiencias de meditación y sanación en un entorno natural único por $80.",
};

export default function RetirosPage() {
    return <RetirosClient />;
}
