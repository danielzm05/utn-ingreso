import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/ui/Footer";
import { Header } from "@/components/ui/Header";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Ingreso UTN",
  description: "La herramienta que te ayudará a ingresar a la UTN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased`}
    >

      <body className="min-h-screen flex flex-col">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
