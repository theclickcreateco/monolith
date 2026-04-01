import type { Metadata } from "next";
import { Manrope, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppPopup from "@/components/AppPopup";
import { CartProvider } from "@/context/CartContext";

const manrope = Manrope({ 
  subsets: ["latin"], 
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope'
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ['700', '800', '900'],
  variable: '--font-montserrat'
});

export const metadata: Metadata = {
  title: "MONOLITH | The Silent Collection",
  description: "A curated digital archive for the modern architectural lifestyle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
         <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
      </head>
      <body className={`${manrope.variable} ${montserrat.variable} bg-surface font-body text-on-surface selection:bg-secondary-container selection:text-on-secondary-container flex flex-col min-h-screen`}>
        <CartProvider>
          <Header />
          <div className="flex-grow pt-24">
            {children}
          </div>
          <Footer />
          <AppPopup />
        </CartProvider>
      </body>
    </html>
  );
}
