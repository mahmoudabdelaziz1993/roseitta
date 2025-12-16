"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

interface GalleryItem {
    id: string;
    title: string;
    category: string;
    image: string;
}

interface GalleryProps {
    subtitle: string;
    title: string;
    items: GalleryItem[];
}

export function Gallery({ subtitle, title, items }: GalleryProps) {
    const { ref, isInView } = useInView();

    return (
        <section id="gallery" className="py-24 bg-gradient-to-b from-cream to-ivory">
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

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item, index) => (
                        <div
                            key={item.id}
                            className={`group relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all duration-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                                }`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Caption */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <h4 className="font-[family-name:var(--font-cormorant)] text-xl mb-1">
                                    {item.title}
                                </h4>
                                <span className="text-sm text-blush-light">{item.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
