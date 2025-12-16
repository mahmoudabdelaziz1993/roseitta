"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useInView } from "@/hooks/useInView";

interface Testimonial {
    id: number;
    quote: string;
    name: string;
    title: string;
    image: string;
}

interface TestimonialsProps {
    subtitle: string;
    title: string;
    items: Testimonial[];
}

export function Testimonials({ subtitle, title, items }: TestimonialsProps) {
    const { ref, isInView } = useInView();
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentTestimonial = items[currentIndex];

    return (
        <section id="testimonials" className="py-24 bg-cream">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-16 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="font-[family-name:var(--font-cormorant)] text-sm italic text-sage tracking-[0.2em] uppercase mb-2 block">
                        {subtitle}
                    </span>
                    <h2 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl text-charcoal relative inline-block">
                        {title}
                        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-blush to-transparent" />
                    </h2>
                </div>

                {/* Testimonial Card */}
                <div className="max-w-3xl mx-auto">
                    <Card
                        className={`border-espresso/10 bg-ivory-warm shadow-lg transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                    >
                        <CardContent className="p-10 text-center">
                            {/* Quote */}
                            <p
                                key={currentTestimonial.id}
                                className="font-[family-name:var(--font-cormorant)] text-xl md:text-2xl italic text-charcoal leading-relaxed mb-10 relative transition-opacity duration-300"
                            >
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl text-blush-light font-serif leading-none">
                                    &ldquo;
                                </span>
                                {currentTestimonial.quote}
                            </p>

                            {/* Author */}
                            <div className="flex items-center justify-center gap-4">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blush">
                                    <Image
                                        src={currentTestimonial.image}
                                        alt={currentTestimonial.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-[family-name:var(--font-cormorant)] text-lg text-charcoal">
                                        {currentTestimonial.name}
                                    </h4>
                                    <span className="text-sm text-sage">{currentTestimonial.title}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {items.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? "bg-blush scale-125"
                                        : "bg-espresso/20 hover:bg-blush/60"
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
