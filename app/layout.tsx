import type { Metadata } from "next";
import { Oregano, Fauna_One } from "next/font/google";
import "./globals.css";

const limelight = Oregano({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400"],
});

const lora = Fauna_One({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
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
      <body className={`${limelight.variable} ${lora.variable}`}>
        {children}
      </body>
    </html>
  );
}
