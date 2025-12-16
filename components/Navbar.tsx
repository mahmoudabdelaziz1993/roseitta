"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavLink {
    label: string;
    href: string;
}

interface NavbarProps {
    logo: string;
    links: NavLink[];
    cta: NavLink;
}

export function Navbar({ logo, links, cta }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
                    ? "py-3 bg-ivory/95 backdrop-blur-md border-b border-espresso/10"
                    : "py-5 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-wide text-charcoal"
                >
                    {logo.slice(0, 4)}
                    <span className="text-blush">{logo.slice(4)}</span>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <li key={link.label}>
                            <Link
                                href={link.href}
                                className="font-[family-name:var(--font-cormorant)] text-sm uppercase tracking-widest text-charcoal hover:text-blush transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-blush after:transition-all hover:after:w-full"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Button
                            asChild
                            className="bg-blush hover:bg-blush-dark text-white font-[family-name:var(--font-cormorant)] uppercase tracking-widest text-sm px-6"
                        >
                            <Link href={cta.href}>{cta.label}</Link>
                        </Button>
                    </li>
                </ul>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-2 text-charcoal"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-ivory border-b border-espresso/10 shadow-lg">
                    <ul className="flex flex-col items-center py-6 gap-4">
                        {links.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-[family-name:var(--font-cormorant)] text-sm uppercase tracking-widest text-charcoal hover:text-blush transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li className="mt-2">
                            <Button
                                asChild
                                className="bg-blush hover:bg-blush-dark text-white font-[family-name:var(--font-cormorant)] uppercase tracking-widest text-sm px-6"
                            >
                                <Link href={cta.href} onClick={() => setIsMobileMenuOpen(false)}>
                                    {cta.label}
                                </Link>
                            </Button>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}
