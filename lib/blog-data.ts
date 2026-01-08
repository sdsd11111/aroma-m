export interface BlogPost {
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    content: string;
    date: string;
    image: string;
}

export const blogPosts: BlogPost[] = [
    {
        title: "Los 5 beneficios de desconectarte del mundo digital con un retiro espiritual",
        slug: "5-beneficios-desconexion-digital-retiro-espiritual",
        category: "Bienestar Mental",
        date: "Enero 8, 2026",
        image: "https://images.unsplash.com/photo-1499988921418-b7df40ff03f9?w=1500&q=80",
        excerpt: "La fatiga digital es una realidad que afecta la salud emocional de los ecuatorianos; descubre cómo el silencio puede ser tu mejor aliado.",
        content: `
            <p className="lead text-xl text-aroma-coffee/80 mb-8 font-light">
                Vivimos en un estado de alerta constante, donde las notificaciones dictan el ritmo de nuestras vidas. 
                En ciudades como Quito o Guayaquil, la fatiga digital ha incrementado los niveles de ansiedad y dificulta el descanso mental profundo. 
                Un retiro espiritual en Aroma de Montaña ofrece el entorno ideal para resetear tu sistema nervioso.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="bg-aroma-cream/30 p-8 rounded-3xl border border-aroma-leaf/10">
                    <h3 className="font-serif text-2xl text-aroma-coffee mb-4">Recuperación del sueño</h3>
                    <p className="text-sm text-aroma-coffee/60 font-light leading-relaxed">Al alejarse de las pantallas, el cerebro regula de nuevo la melatonina de forma natural.</p>
                </div>
                <div className="bg-aroma-cream/30 p-8 rounded-3xl border border-aroma-leaf/10">
                    <h3 className="font-serif text-2xl text-aroma-coffee mb-4">Claridad mental</h3>
                    <p className="text-sm text-aroma-coffee/60 font-light leading-relaxed">El silencio permite procesar pensamientos sin interrupciones externas.</p>
                </div>
                <div className="bg-aroma-cream/30 p-8 rounded-3xl border border-aroma-leaf/10">
                    <h3 className="font-serif text-2xl text-aroma-coffee mb-4">Reducción del estrés crónico</h3>
                    <p className="text-sm text-aroma-coffee/60 font-light leading-relaxed">Se ha demostrado que la desconexión reduce drásticamente el cortisol.</p>
                </div>
                <div className="bg-aroma-cream/30 p-8 rounded-3xl border border-aroma-leaf/10">
                    <h3 className="font-serif text-2xl text-aroma-coffee mb-4">Reconexión personal</h3>
                    <p className="text-sm text-aroma-coffee/60 font-light leading-relaxed">Pasar del "hacer" constante al "ser" en contacto con la naturaleza.</p>
                </div>
            </div>

            <p className="text-lg text-aroma-coffee/70 font-light leading-relaxed mb-6">
                <strong>Mejora de la creatividad:</strong> Un cerebro descansado es un cerebro más creativo y resolutivo. Cuando dejamos de consumir contenido pasivamente, recuperamos la capacidad de generar ideas propias.
            </p>
        `
    },
    {
        title: "Beneficios de la meditación para el estrés: Prepárate para los retiros de 2025",
        slug: "beneficios-meditacion-estres-2025",
        category: "Meditación",
        date: "Enero 7, 2026",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1500&q=80",
        excerpt: "Ecuador es el país con mayor índice de estrés en Latinoamérica; la meditación guiada surge como la herramienta clave para combatirlo.",
        content: `
            <p className="lead text-xl text-aroma-coffee/80 mb-8 font-light">
                Ecuador se posiciona como el país con el mayor índice de estrés en la región según reportes recientes. 
                Ante esta crisis de bienestar, la meditación mindfulness se presenta como una práctica esencial para la vida diaria.
            </p>

            <p className="text-lg text-aroma-coffee/70 font-light leading-relaxed mb-6">
                En Aroma de Montaña, preparamos experiencias de meditación guiada diseñadas específicamente para profesionales, ejecutivos y emprendedores que sienten que "ya no pueden más". Nuestras sesiones al alba no solo buscan la relajación temporal, sino brindar herramientas prácticas para que puedas gestionar la presión laboral en tu retorno a la ciudad. La meditación en la naturaleza potencia estos efectos, permitiendo que la paz del entorno se integre en tu estado interno.
            </p>

            <blockquote className="border-l-4 border-aroma-leaf pl-8 my-12 italic text-2xl font-serif text-aroma-coffee/80">
                "La meditación no es una evasión, es un encuentro con la realidad en el entorno más puro posible."
            </blockquote>

            <p className="text-lg text-aroma-coffee/70 font-light leading-relaxed">
                Nuestros programas de 2025 integran técnicas de respiración consciente con la contemplación activa del paisaje andino, creando un puente entre la salud física y mental.
            </p>
        `
    },
    {
        title: "Retiros espirituales en Ecuador: ¿Qué puedes esperar en 2025?",
        slug: "retiros-espirituales-ecuador-2025",
        category: "Destinos",
        date: "Enero 6, 2026",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1500&q=80",
        excerpt: "Conoce la visión de Aroma de Montaña y por qué la hacienda se está convirtiendo en el epicentro de la sanación natural en el país.",
        content: `
            <p className="lead text-xl text-aroma-coffee/80 mb-8 font-light">
                El año 2025 marcará un antes y un después en el turismo de bienestar en Ecuador con la apertura de Aroma de Montaña. 
                No se trata de un alojamiento tradicional, sino de un "Santuario de Bienestar" diseñado bajo el concepto de integración total con la montaña.
            </p>

            <p className="text-lg text-aroma-coffee/70 font-light leading-relaxed mb-8">
                Los participantes pueden esperar una logística impecable desde las principales ciudades, alojamientos que respetan la arquitectura vernácula y un programa que incluye desde nutrición consciente hasta talleres de crecimiento personal. El objetivo es crear una comunidad donde cada visitante se sienta parte de una misión compartida de bienestar colectivo.
            </p>

            <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-4 text-aroma-coffee/70 font-light">
                    <span className="w-2 h-2 bg-aroma-leaf rounded-full" />
                    Arquitectura que respira con el entorno.
                </li>
                <li className="flex items-center gap-4 text-aroma-coffee/70 font-light">
                    <span className="w-2 h-2 bg-aroma-leaf rounded-full" />
                    Programas de inmersión de 3 a 7 días.
                </li>
                <li className="flex items-center gap-4 text-aroma-coffee/70 font-light">
                    <span className="w-2 h-2 bg-aroma-leaf rounded-full" />
                    Gastronomía kilómetro cero de nuestra propia huerta.
                </li>
            </ul>
        `
    },
    {
        title: "Cómo el entorno natural en Aroma de Montaña aumenta los beneficios de un retiro",
        slug: "entorno-natural-sanacion-espiritual",
        category: "Naturaleza",
        date: "Enero 5, 2026",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1500&q=80",
        excerpt: "La ciencia detrás de los baños de bosque y cómo la ubicación estratégica de nuestra hacienda acelera tu proceso de sanación.",
        content: `
            <p className="lead text-xl text-aroma-coffee/80 mb-8 font-light">
                No es coincidencia que los retiros más transformadores ocurran lejos del asfalto. 
                El entorno natural de nuestra hacienda actúa como un catalizador para la sanación espiritual y física.
            </p>

            <p className="text-lg text-aroma-coffee/70 font-light leading-relaxed mb-8">
                La conexión entre la naturaleza y el ser humano es profunda; caminar por los senderos de Aroma de Montaña permite una inmersión sensorial que reduce la fatiga emocional de manera inmediata. Elegir un retiro aquí significa elegir el poder regenerativo de la agricultura local, el aire puro de la cordillera y el silencio absoluto de la noche andina. Es, en definitiva, la inversión más rentable para tu salud mental este año.
            </p>

            <div className="bg-aroma-coffee p-10 rounded-[3rem] text-white my-12">
                <h3 className="font-serif text-3xl mb-4 text-aroma-cream">La Ciencia de los Baños de Bosque</h3>
                <p className="text-aroma-cream/60 font-light leading-relaxed">
                    Estudios demuestran que la exposición a fitoncidas (aceites esenciales emitidos por árboles) activa las células asesinas naturales de nuestro sistema inmune y reduce la presión arterial de forma sostenida.
                </p>
            </div>
        `
    }
];
