import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { blogPosts } from "@/lib/blog-data";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="bg-aroma-cream overflow-x-hidden">
            {/* Post Hero */}
            <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-4 text-white/90 text-[10px] uppercase tracking-[0.4em] mb-6 font-bold">
                            <Tag className="h-3 w-3" />
                            <span>{post.category}</span>
                        </div>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6 max-w-4xl mx-auto leading-tight drop-shadow-lg">
                            {post.title}
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="flex flex-wrap items-center justify-center gap-10 text-white text-sm font-light">
                            <div className="flex items-center gap-3">
                                <Calendar className="h-4 w-4" />
                                <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <User className="h-4 w-4" />
                                <span>Aroma de Montaña</span>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <Section className="py-20 md:py-32">
                <div className="max-w-4xl mx-auto">
                    <FadeIn>
                        <Link href="/blog" className="inline-flex items-center gap-3 text-aroma-coffee/60 hover:text-aroma-leaf mb-12 transition-colors uppercase tracking-[0.2em] text-[10px] font-bold group">
                            <div className="w-8 h-8 rounded-full border border-aroma-leaf/20 flex items-center justify-center group-hover:bg-aroma-leaf group-hover:border-aroma-leaf transition-all">
                                <ArrowLeft className="h-4 w-4 group-hover:text-white transition-colors" />
                            </div>
                            Volver al Blog
                        </Link>
                    </FadeIn>

                    <div className="bg-white p-8 md:p-20 rounded-[4rem] shadow-2xl shadow-aroma-coffee/5 border border-aroma-leaf/5">
                        <FadeIn>
                            <div
                                className="blog-content prose prose-lg prose-aroma max-w-none 
                                    text-aroma-coffee/80 leading-relaxed font-light
                                    prose-headings:font-serif prose-headings:text-aroma-coffee
                                    prose-p:mb-8 prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-8
                                    prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4
                                    prose-strong:text-aroma-coffee prose-strong:font-bold
                                    prose-blockquote:border-aroma-leaf prose-blockquote:bg-aroma-cream/30 
                                    prose-blockquote:rounded-3xl prose-blockquote:p-10 prose-blockquote:text-2xl"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </FadeIn>

                        {/* CTA Block */}
                        <FadeIn delay={0.3} className="mt-20">
                            <div className="bg-aroma-coffee p-10 md:p-16 rounded-[3.5rem] text-center relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-aroma-leaf/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                                <div className="relative z-10">
                                    <h3 className="font-serif text-3xl md:text-5xl text-white mb-6">¿Listo para desconectar?</h3>
                                    <p className="text-aroma-cream/60 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto">
                                        Únete a nuestros próximos retiros de 2025 y vive en persona lo que acabas de leer.
                                        Plazas limitadas para garantizar la privacidad y el silencio.
                                    </p>
                                    <a href="https://wa.me/593963410409" target="_blank" rel="noopener noreferrer">
                                        <Button className="bg-aroma-leaf hover:bg-white hover:text-aroma-coffee text-white px-12 py-8 tracking-[0.3em] uppercase text-xs transition-all shadow-xl shadow-aroma-leaf/20">
                                            Reserva tu cupo
                                            <ArrowRight className="ml-3 h-5 w-5" />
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
