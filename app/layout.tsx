import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Roseitta | Handcrafted Luxury Embroidery",
  description: "Handcrafted luxury embroidery for bridal and special occasions. Each piece tells a story of artistry, love, and timeless elegance.",
  keywords: ["hand embroidery", "bridal embroidery", "luxury embroidery", "custom embroidery", "wedding dress", "artisan"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${lora.variable}`}>
        {children}
      </body>
    </html>
  );
}
