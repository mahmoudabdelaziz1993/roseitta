"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useInView } from "@/hooks/useInView";

interface ServiceItem {
    id: string;
    tag: string;
    title: string;
    description: string;
    price: string;
    priceNote: string;
    image: string;
}

interface ServicesProps {
    subtitle: string;
    title: string;
    items: ServiceItem[];
}

export function Services({ subtitle, title, items }: ServicesProps) {
    const { ref, isInView } = useInView();

    return (
        <section id="services" className="py-24 bg-ivory">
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

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {items.map((service, index) => (
                        <Card
                            key={service.id}
                            className={`group overflow-hidden border-espresso/10 bg-ivory-warm shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Image */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            <CardContent className="p-6">
                                <span className="font-[family-name:var(--font-cormorant)] text-xs uppercase tracking-widest text-sage mb-2 block">
                                    {service.tag}
                                </span>
                                <h3 className="font-[family-name:var(--font-cormorant)] text-xl text-charcoal mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-warm-gray mb-4 leading-relaxed">
                                    {service.description}
                                </p>
                                <p className="font-[family-name:var(--font-cormorant)] text-lg text-blush">
                                    {service.price}
                                    <span className="text-sm text-soft-gray ml-1">{service.priceNote}</span>
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
