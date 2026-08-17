import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, ShoppingCart, Users, Waypoints } from "lucide-react";
import { NRBadge } from "./NRBadge";

export const NRCard35 = () => {
  const bannerImageSrc = "https://imgh.in/host/mkdm0u";
  const relatedHref = `/treinamentos?related=${encodeURIComponent(`NR 35 - Trabalho em Altura|35|NR - Formação`)}`;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl max-h-150 border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-(--shadow-card) ">
      <Link href="/treinamentos/nr-35-trabalho-em-altura">
        <div className="relative mb-4 aspect-video overflow-hidden rounded-sm">
          <Image
            src={bannerImageSrc}
            alt="NR 35 - Trabalho em Altura"
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            loading="eager"
          />
        </div>
        <div className="flex items-center justify-between">
          <NRBadge number="35" />
          <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            NR - Formação
          </span>
        </div>

        <div className="mt-3">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold leading-snug text-foreground">
              NR 35 - Trabalho em Altura
            </h3>
            <div className="font-display text-[20px] font-bold text-primary">
              Consultar
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
            NR 35 - Trabalho em altura é um treinamento de formação essencial para todos os operários que irão trabalhar com alturas acima de 2 metros.
          </p>
        </div>
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-muted-foreground">
        <div className="flex gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> 8h
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} /> Presencial
          </span>
        </div>

        <Link
          href={`/treinamentos/nr-35-trabalho-em-altura`}
          className="z-10 inline-flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-0.75"
        >
          Ver detalhes
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
        <div>
          <Link
            href="/treinamentos/nr-35-trabalho-em-altura"
            className="bg-primary p-2.75 rounded-full text-white text-sm font-semibold flex gap-1.75 items-center transition-all ease-in-out group-hover:scale-104 "
          >
            <ShoppingCart size={20} /> Comprar
          </Link>
        </div>

        <Link
          href={relatedHref}
          className="z-10 inline-flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-0.75"
        >
          Relacionados
          <Waypoints size={18} />
        </Link>
      </div>
    </div>
  );
};
