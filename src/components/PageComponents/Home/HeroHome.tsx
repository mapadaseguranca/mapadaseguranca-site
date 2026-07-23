import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import heroImage from "@/../public/hero-safety.jpg";

export const Hero = () => {
  return (
    <section className="overflow-hidden">
      <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="p-0.75 rounded-full bg-primary" />
            Compliance NR de ponta a ponta
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            Treinamentos de NR que a sua empresa precisa,
            <span className="text-primary">
              {" "}
              com o profissionalismo que ela merece.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Capacitação técnica em Normas Regulamentadoras para operações
            industriais, construção civil, energia e logística. Presencial, EAD
            e in company — com certificação digital verificável.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 flex-col items-start">
            <Link
              href="/treinamentos"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-(--shadow-glow) transition-transform hover:-translate-y-px"
            >
              Compre seu Treinamento Agora <ArrowRight size={16} />
            </Link>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40"
            >
              <Building2 size={16} /> Atendimento para Empresas
            </Link>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40"
            >
              <MessageSquareText size={16} /> Falar com consultor
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
            {[
              "Conforme MTE",
              "Instrutores registrados",
              "Certificado com QR code",
              "Turmas in company",
            ].map((f) => (
              <span key={f} className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-safety" /> {f}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-(--shadow-card)">
            <Image
              src={heroImage}
              width={1600}
              height={1200}
              loading="eager"
              alt="Colaboradores em treinamento de segurança"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -left-10 bottom-8 hidden max-w-60 rounded-2xl border border-border bg-white p-4 shadow-(--shadow-card) md:block">
            <div className="flex items-center gap-2 text-xs font-semibold text-safety-foreground">
              <ShieldCheck size={16} className="text-safety" /> Certificado
              emitido
            </div>
            <div className="mt-2 font-display text-sm text-foreground font-semibold">
              NR-35 · Trabalho em Altura
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              Verificação por QR code · válido por 2 anos
            </div>
          </div>

          <div className="absolute -right-10 top-8 hidden rounded-2xl border border-border bg-white p-3 shadow-(--shadow-card) md:block">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["MT", "LG", "CD"].map((i) => (
                  <span
                    key={i}
                    className="p-1.25 place-items-center rounded-full border-2 border-white bg-primary-soft text-[10px] font-semibold text-primary"
                  >
                    {i}
                  </span>
                ))}
              </div>
              <div className="text-xs">
                <div className="font-semibold text-foreground">
                  28 instrutores
                </div>
                <div className="text-muted-foreground">certificados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
