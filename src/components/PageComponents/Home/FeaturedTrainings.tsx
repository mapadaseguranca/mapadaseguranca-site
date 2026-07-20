import { TrainingCard } from "@/components/PageComponents/TrainingCard";
import { TRAININGS } from "@/data/nrs";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const FeaturedTrainings = () => {
  const featured = TRAININGS.filter((t) => t.featured).slice(0, 3);

  return (
    <section className="container-page py-20 md:py-28 border-t-2">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="eyebrow">Treinamentos em destaque</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Os cursos que a maior parte das empresas contrata primeiro.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Todos aderentes às Normas Regulamentadoras vigentes e ministrados
            por instrutores com registro no MTE.
          </p>
        </div>
        <Link
          href="/treinamentos"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Ver catálogo completo
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((t) => (
          <TrainingCard key={t.slug} training={t} />
        ))}
      </div>
    </section>
  );
};
