import { NRBadge } from "@/components/PageComponents/NRBadge";
import { ChevronRight, Send } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BuyCard } from "@/components/PageComponents/TrainingsDetail/BuyCard";
import TestImage from "@/../public/hero-safety.jpg";

const FAQ = [
  {
    q: "A carga horária é suficiente para a certificação?",
    a: "Sim. O conteúdo é estruturado para atender os requisitos exigidos pela norma, com foco em segurança e conformidade.",
  },
  {
    q: "Por que não tem mais Teórico Online?",
    a: "Foi decretado, pela PORTARIA MTE Nº 1.259, DE 15 DE JULHO DE 2026, que os treinamentos de NR 35 deverão ser realizados exclusivamente na modalidade presencial.",
  },
  {
    q: "O certificado tem validade?",
    a: "O certificado é emitido após a conclusão do curso e segue a validade definida pela formação contratada.",
  },
];

export default function NRPage35() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-6 text-xs text-muted-foreground">
          <nav className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link href="/treinamentos" className="hover:text-primary">
              Treinamentos
            </Link>
            <ChevronRight size={12} />
            <span className="text-foreground">NR 35</span>
          </nav>
        </div>
      </section>

      <section className="container-page gap-10 py-14 lg:m-auto lg:py-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <NRBadge number="35" size="lg" />
              <div className="flex flex-col items-center sm:items-start">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  NR - Formação
                </span>
                <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight md:text-4xl">
                  NR 35 - Trabalho em Altura
                </h1>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <Image
                src={TestImage}
                alt="image"
                width={1000}
                height={700}
                unoptimized
                priority
                className="h-72 w-full object-cover md:h-96"
              />
            </div>

            <div className="mt-10 sm:mt-14 space-y-14">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  Sobre o curso
                </h2>
                <p className="mt-3 text-muted-foreground">
                  NR 35 - Trabalho em altura é um treinamento de formação
                  essencial para todos os operários que irão trabalhar com
                  alturas acima de 2 metros.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center mt-10 lg:mt-0">
            <h1 className="bg-primary-soft p-5 rounded-2xl text-primary font-display font-[1000] lg:text-4xl text-3xl uppercase">
              Aviso!
            </h1>
            <p className="text-lg mt-6">
              O treinamento de NR-35 passou a ser realizado obrigatoriamente no
              formato 100% presencial, conforme exige a{" "}
              <a
                className="text-primary font-semibold"
                href="https://www.in.gov.br/web/dou/-/portaria-mte-n-1.259-de-15-de-julho-de-2026-719529365"
              >
                PORTARIA MTE Nº 1.259, DE 15 DE JULHO DE 2026
              </a>
              , já constando na atualização da{" "}
              <a href="/contato" className="font-semibold">
                NR 35 - Trabalho em altura
              </a>
              .
            </p>
            <h2 className="text-primary mt-7 font-display font-bold lg:text-3xl text-2xl self-start">
              Não fique para trás!
            </h2>
            <p className="self-start text-lg">
              Garanta <span className="text-primary">hoje</span> seu treinamento
              de{" "}
              <a href="/contato" className="font-semibold">
                NR 35 - Trabalho em altura
              </a>{" "}
              em formato 100% presencial conosco, para você e para toda sua equipe,{" "}
              <a href="/contato" className="text-primary font-semibold">
                Entre em Contato!
              </a>
            </p>
            <Link
              className="flex items-center justify-center gap-2 mt-5 bg-primary text-white px-5.5 py-4.5 rounded-full font-semibold text-lg"
              href={"/contato"}
            >
              Entrar em Contato <Send size={24} />
            </Link>
          </div>
        </div>
        <div className="pt-20">
          <h2 className="font-display text-2xl font-semibold">
            Perguntas frequentes
          </h2>
          <div className="mt-4 space-y-2">
            {FAQ.map((item, index) => (
              <details
                key={`${item.q}-${index}`}
                className="group rounded-2xl border border-border bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground">
                  {item.q}
                  <ChevronRight
                    size={16}
                    className="text-muted-foreground transition-transform group-open:rotate-90"
                  />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
