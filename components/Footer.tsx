"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook } from "lucide-react";

interface FooterLink {
    label: string;
    href: string;
}

interface FooterProps {
    logo: string;
    tagline: string;
    explore: FooterLink[];
    support: FooterLink[];
    newsletter: {
        title: string;
        description: string;
    };
    copyright: string;
}

export function Footer({ logo, tagline, explore, support, newsletter, copyright }: FooterProps) {
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubscribed(true);
        setTimeout(() => {
            setIsSubscribed(false);
            setEmail("");
        }, 3000);
    };

    return (
        <footer className="bg-espresso text-white py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link
                            href="/"
                            className="font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-wide inline-block mb-4"
                        >
                            {logo.slice(0, 4)}
                            <span className="text-blush">{logo.slice(4)}</span>
                        </Link>
                        <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-xs">
                            {tagline}
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blush transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blush transition-colors"
                                aria-label="Pinterest"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blush transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="font-[family-name:var(--font-cormorant)] text-sm uppercase tracking-widest mb-6">
                            Explore
                        </h4>
                        <ul className="space-y-3">
                            {explore.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 text-sm hover:text-blush transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-[family-name:var(--font-cormorant)] text-sm uppercase tracking-widest mb-6">
                            Support
                        </h4>
                        <ul className="space-y-3">
                            {support.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 text-sm hover:text-blush transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-[family-name:var(--font-cormorant)] text-sm uppercase tracking-widest mb-6">
                            {newsletter.title}
                        </h4>
                        <p className="text-white/70 text-sm mb-4">{newsletter.description}</p>
                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <Input
                                type="email"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-white/10 border-0 text-white placeholder:text-white/50 focus:ring-blush"
                            />
                            <Button
                                type="submit"
                                className={`px-4 font-[family-name:var(--font-cormorant)] uppercase tracking-wider text-xs ${isSubscribed ? "bg-sage" : "bg-blush hover:bg-blush-dark"
                                    }`}
                            >
                                {isSubscribed ? "✓" : "Join"}
                            </Button>
                        </form>
                    </div>
                </div>

                <Separator className="bg-white/10" />

                {/* Bottom */}
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/50 text-sm">{copyright}</p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-white/50 text-sm hover:text-blush transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-white/50 text-sm hover:text-blush transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
