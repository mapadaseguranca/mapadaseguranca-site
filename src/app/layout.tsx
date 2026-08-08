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
    `Garanta hoje o treinamento que pode transformar a sua carreira e a sua empresa!
    Com mais de 15 anos na área de SST, somos referência nacional em treinamentos de NR's - Normas Regulamentadoras com foco em profundidade técnica, didática moderna e certificação nacional.
    Segurança do trabalho é cuidar de vidas, e nós levamos isso a sério. Não deixe para amanhã o que você pode mudar hoje. Invista em conhecimento, invista em segurança, invista em você e na sua equipe.`,
    openGraph: {
      images: "https://www.mapadaseguranca.com.br/opengraph-image.png",
    }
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
