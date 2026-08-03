import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { NRBadge } from "@/components/PageComponents/NRBadge";
import { TrainingCard } from "@/components/PageComponents/TrainingCard";
import { getTraining, TRAININGS } from "@/data/nrs";
import { BuyCard } from "@/components/PageComponents/TrainingsDetail/BuyCard";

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
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <NRBadge number={training.nrNumber} size="lg" />
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                {training.category}
              </span>
              <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight md:text-4xl">
                {training.title}
              </h1>
            </div>
          </div>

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

          <div className="mt-10 sm:mt-14 space-y-14">
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Sobre o curso
              </h2>
              <p className="mt-3 text-muted-foreground">{training.short}</p>
            </div>

            <div className="lg:hidden">
              <BuyCard training={training} />
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold">
                Conteúdo programático
              </h2>
              <ul className="mt-4 divide-y divide-border rounded-2xl border border-border bg-white">
                {training.trainingSchedule.map((item, index) => (
                  <li
                    key={`${index}-${item}`}
                    className="flex items-center gap-4 p-5"
                  >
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
                      <ChevronRight
                        size={16}
                        className="text-muted-foreground transition-transform group-open:rotate-90"
                      />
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

        <aside className="sticky top-24 self-start hidden lg:self-start lg:block">
          <BuyCard training={training} />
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
