"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

interface AboutProps {
    subtitle: string;
    title: string;
    paragraphs: string[];
    signature: string;
    image: string;
}

export function About({ subtitle, title, paragraphs, signature, image }: AboutProps) {
    const { ref, isInView } = useInView();

    return (
        <section id="about" className="py-24 bg-cream">
            <div className="container mx-auto px-6">
                <div
                    ref={ref}
                    className={`grid lg:grid-cols-2 lg:gap-16 items-center transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    {/* Image */}
                    <div className="relative aspect-square w-full max-w-2lx mx-auto lg:mx-0 group">
                        <Image
                            src={image}
                            alt="Artisan hand embroidery"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="" />
                    </div>

                    {/* Content */}
                    <div className="lg:py-8 text-center lg:text-left">
                        <span className="font-[family-name:var(--font-cormorant)] text-sm italic text-sage tracking-[0.2em] uppercase mb-2 block">
                            {subtitle}
                        </span>
                        <h2 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl text-charcoal mb-8">
                            {title}
                        </h2>

                        {paragraphs.map((paragraph, index) => (
                            <p key={index} className="text-warm-gray mb-6 leading-relaxed">
                                {paragraph}
                            </p>
                        ))}

                        <p className="font-[family-name:var(--font-cormorant)] text-2xl italic text-blush mt-10">
                            {signature}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
