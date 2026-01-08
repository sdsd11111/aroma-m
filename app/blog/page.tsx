import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { blogPosts } from "@/lib/blog-data";
import { FadeIn } from "@/components/ui/FadeIn";

export default function BlogPage() {
    return (
        <main className="bg-aroma-cream overflow-x-hidden">
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2000&auto=format&fit=crop"
                        alt="Blog de Bienestar"
                        fill
                        priority
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-aroma-coffee/40 backdrop-blur-[2px]" />
                </div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <FadeIn>
                        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Blog de Bienestar</h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-aroma-cream max-w-2xl mx-auto italic font-light text-lg md:text-xl leading-relaxed">
                            "Ideas e inspiración para una vida más consciente en el corazón de los Andes."
                        </p>
                    </FadeIn>
                </div>
            </section>

            <Section className="py-20">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                    {blogPosts.map((article, idx) => (
                        <FadeIn key={article.slug} delay={idx * 0.1}>
                            <article className="group bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-aroma-coffee/5 flex flex-col h-full hover:-translate-y-2">
                                <div className="h-72 w-full relative overflow-hidden">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-aroma-coffee/10" />
                                    <span className="absolute top-8 left-8 bg-white/90 backdrop-blur-md text-aroma-leaf px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-sm">
                                        {article.category}
                                    </span>
                                </div>
                                <div className="p-10 md:p-12 flex-1 flex flex-col">
                                    <div className="mb-6 text-[10px] text-aroma-coffee/40 font-bold uppercase tracking-widest">{article.date}</div>
                                    <h2 className="font-serif text-3xl text-aroma-coffee mb-6 group-hover:text-aroma-leaf transition-colors leading-tight">
                                        {article.title}
                                    </h2>
                                    <p className="text-aroma-coffee/60 mb-10 line-clamp-3 text-base leading-relaxed flex-1 font-light">
                                        {article.excerpt}
                                    </p>
                                    <Link href={`/blog/${article.slug}`} className="mt-auto group/link inline-flex items-center gap-4">
                                        <span className="text-aroma-coffee font-bold uppercase tracking-[0.3em] text-[10px] border-b-2 border-aroma-leaf/30 pb-1 group-hover/link:border-aroma-leaf transition-all duration-300">
                                            Leer Artículo Completo
                                        </span>
                                        <div className="w-8 h-8 rounded-full border border-aroma-leaf/20 flex items-center justify-center group-hover/link:bg-aroma-leaf group-hover/link:border-aroma-leaf transition-all duration-500">
                                            <svg className="w-4 h-4 text-aroma-leaf group-hover/link:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </div>
                                    </Link>
                                </div>
                            </article>
                        </FadeIn>
                    ))}
                </div>
            </Section>
        </main>
    );
}
