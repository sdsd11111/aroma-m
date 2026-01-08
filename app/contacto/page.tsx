import { Metadata } from "next";
import { ContactoClient } from "./ContactoClient";

export const metadata: Metadata = {
    title: "Contacto | Aroma de Montaña",
    description: "¿Listo para desconectar? Ponte en contacto con nosotros para reservas de retiros o consultas de inversión en nuestro santuario de montaña.",
};

export default function ContactoPage() {
    return <ContactoClient />;
}
