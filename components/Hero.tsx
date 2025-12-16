import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HeroProps {
    tagline: string;
    title: string;
    titleAccent: string;
    titleEnd: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
}

export function Hero({
    tagline,
    title,
    titleAccent,
    titleEnd,
    description,
    primaryCta,
    secondaryCta,
}: HeroProps) {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative pt-20 bg-gradient-to-br from-ivory via-ivory-warm to-cream overflow-hidden"
        >
            {/* Floating gradient blobs - Rosewood and Pacific Blue */}
            <div className="absolute -top-1/2 -right-1/5 w-4/5 h-[150%] bg-[radial-gradient(ellipse,_var(--color-blush-light)_0%,_transparent_70%)] opacity-30 animate-float" />
            <div className="absolute -bottom-1/3 -left-1/10 w-3/5 h-full bg-[radial-gradient(ellipse,_var(--color-sage-light)_0%,_transparent_70%)] opacity-25 animate-float-reverse" />

            <div className="relative z-10 text-center max-w-4xl px-6">
                {/* Tagline */}
                <span className="opacity-0 animate-fade-in-up animation-delay-300 inline-block font-[family-name:var(--font-cormorant)] text-sm italic text-sage tracking-[0.3em] uppercase mb-4">
                    {tagline}
                </span>

                {/* Title */}
                <h1 className="opacity-0 animate-fade-in-up animation-delay-500 font-[family-name:var(--font-cormorant)] text-5xl md:text-7xl lg:text-8xl font-light mb-6 text-charcoal">
                    {title}{" "}
                    <em className="italic text-blush">{titleAccent}</em>{" "}
                    {titleEnd}
                </h1>

                {/* Description */}
                <p className="opacity-0 animate-fade-in-up animation-delay-700 text-lg md:text-xl text-warm-gray max-w-2xl mx-auto mb-10">
                    {description}
                </p>

                {/* CTAs */}
                <div className="opacity-0 animate-fade-in-up animation-delay-900 flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        asChild
                        size="lg"
                        className="bg-blush hover:bg-blush-dark text-white font-[family-name:var(--font-cormorant)] uppercase tracking-widest text-sm px-8 py-6 shadow-md"
                    >
                        <Link href={primaryCta.href}>{primaryCta.label}</Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="border-sage text-sage-dark hover:bg-sage-light/30 font-[family-name:var(--font-cormorant)] uppercase tracking-widest text-sm px-8 py-6"
                    >
                        <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                    </Button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-soft-gray opacity-0 animate-fade-in-up" style={{ animationDelay: "1.1s" }}>
                <span className="text-xs uppercase tracking-widest">Discover</span>
                <div className="w-px h-10 bg-gradient-to-b from-blush to-transparent animate-scroll-pulse" />
            </div>
        </section>
    );
}
