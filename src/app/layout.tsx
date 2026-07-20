import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/PageComponents/Header";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/PageComponents/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s — Mapa da Segurança",
    default: "Mapa da Segurança — Treinamentos em Normas Regulamentadoras",
  },
  description:
    "Uma empresa de treinamentos em Normas Regulamentadoras Online com foco em profundidade técnica, didática moderna e certificação nacional.",
};

const inter = Inter({
  subsets: ["latin"],
});

const spacegrotesk = Space_Grotesk({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body>
        <div className="flex min-h-screen w-full flex-col bg-background">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
