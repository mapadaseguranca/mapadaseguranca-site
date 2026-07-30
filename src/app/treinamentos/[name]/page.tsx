import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  FileBadge,
  GraduationCap,
  MonitorPlay,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";
import { NRBadge } from "@/components/PageComponents/NRBadge";
import { TrainingCard } from "@/components/PageComponents/TrainingCard";
import { getTraining, TRAININGS } from "@/data/nrs";

const FAQ = [
  {
    q: "A carga horária é suficiente para a certificação?",
    a: "Sim. O conteúdo é estruturado para atender os requisitos práticos e teóricos da norma, com foco em segurança e conformidade.",
  },
  {
    q: "A formação é presencial ou online?",
    a: "A modalidade é 100% online EaD, com materiais e estrutura pensados para estudo remoto e acompanhamento prático.",
  },
  {
    q: "O certificado tem validade?",
    a: "O certificado é emitido após a conclusão do curso e segue a validade definida pela formação contratada.",
  },
];

type TrainingPageProps = {
  params: Promise<{ name: string }>;
};

export async function generateStaticParams() {
  return TRAININGS.map((training) => ({ name: training.slug }));
}

export async function generateMetadata({
  params,
}: TrainingPageProps): Promise<Metadata> {
  const { name } = await params;
  const training = getTraining(name);

  if (!training) {
    return { title: "Treinamento não encontrado" };
  }

  return {
    title: `${training.nr} - ${training.title}`,
    description: training.short,
  };
}

export default async function TrainingDescriptionPage({
  params,
}: TrainingPageProps) {
  const { name } = await params;
  const training = getTraining(name);

  if (!training) {
    notFound();
  }

  const related = TRAININGS.filter(
    (item) =>
      item.category === training.category && item.slug !== training.slug,
  ).slice(0, 3);

  const instructor = {
    initials: "LS",
    name: "Lucas Silva",
    role: "Especialista em segurança ocupacional e NR-33",
  };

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
            <span className="text-foreground">{training.nr}</span>
          </nav>
        </div>
      </section>

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <div className="flex items-center gap-4">
            <NRBadge number={training.nrNumber} size="lg" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                {training.category}
              </span>
              <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight md:text-5xl">
                {training.title}
              </h1>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {training.short}
          </p>

          {training.mainImage && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <Image
                src={training.mainImage}
                alt={training.title}
                width={1200}
                height={900}
                unoptimized
                priority
                className="h-72 w-full object-cover md:h-96"
              />
            </div>
          )}

          <div className="mt-14 space-y-14">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Sobre o curso
              </h2>
              <p className="mt-3 text-muted-foreground">
                O treinamento em {training.nr} — {training.title} capacita
                profissionais a atender integralmente os requisitos da norma,
                com foco em análise de risco, procedimentos operacionais seguros
                e uso correto de equipamentos.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Conteúdo programático
              </h2>
              <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-white">
                {training.trainingSchedule.map((item, index) => (
                  <li key={item} className="flex items-start gap-4 p-5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-foreground">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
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
                      <ChevronRight size={16} className="text-muted-foreground transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card)">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Investimento para se profissionalizar
            </div>
            <div className="mt-1 font-display text-3xl font-semibold text-foreground">
              {training.price}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              À vista ou em até 3x sem juros
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <Row
                icon={Clock}
                label="Carga horária"
                value={`${training.hours} horas`}
              />
              <Row
                icon={MonitorPlay}
                label="Modalidade"
                value={training.modality}
              />
              <Row
                icon={FileBadge}
                label="Validade"
                value={training.validity}
              />
            </div>

            <Link
              href="/carrinho"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-(--shadow-glow)"
            >
              Matricular-se <ArrowRight size={16} />
            </Link>
            <Link
              href="/contato"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/40"
            >
              Consultar valor in company
            </Link>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-[11px] text-muted-foreground">
              <ShieldCheck size={16} className="text-safety" />
              Certificado digital
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-surface">
          <div className="container-page py-16">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl font-semibold">
                Treinamentos relacionados
              </h2>
              <Link
                href="/treinamentos"
                className="text-sm font-semibold text-primary"
              >
                Ver todos
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <TrainingCard key={item.slug} training={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border pt-3 first:border-t-0 first:pt-0">
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}
