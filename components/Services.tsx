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
        <section id="services" className="py-24 bg-foreground text-background">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-16 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                        }`}
                >
                    <span className="font-heading text-sm italic text-secondary tracking-[0.2em] uppercase mb-2 block">
                        {subtitle}
                    </span>
                    <h2 className="font-heading text-4xl md:text-5xl  relative inline-block">
                        {title}
                        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {items.map((service, index) => (
                        <Card
                            key={service.id}
                            className={`group overflow-hidden  shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 py-0 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                } `}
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
                                <span className="font-heading text-xs uppercase tracking-widest  mb-2 block">
                                    {service.tag}
                                </span>
                                <h3 className="font-heading text-xl   mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-sm  mb-4 leading-relaxed">
                                    {service.description}
                                </p>
                                <p className="font-heading text-lg ">
                                    {service.price}
                                    <span className="text-sm  ml-1">{service.priceNote}</span>
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
