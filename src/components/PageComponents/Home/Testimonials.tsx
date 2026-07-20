import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Ana Beatriz Souza",
    role: "Gerente de SST",
    company: "Metalúrgica Andrade",
    text: "A Mapa da Segurança padronizou o treinamento de NR-10 e NR-35 em três plantas. Zero não-conformidades na última auditoria.",
  },
  {
    name: "Ricardo Lemos",
    role: "Diretor de Operações",
    company: "Logtrans Brasil",
    text: "Time técnico impecável, plataforma EAD que funciona de verdade e certificados que passam em qualquer fiscalização.",
  },
  {
    name: "Fernanda Ito",
    role: "Coordenadora de RH",
    company: "Construnova",
    text: "Cronogramas pontuais, instrutores didáticos e um portal que facilita a gestão de reciclagens obrigatórias.",
  },
];

const CompanyNames = [
  "ANDRADE",
  "LOGTRANS",
  "CONSTRUNOVA",
  "NORDESTE ENERGIA",
  "PETROMAR",
  "PLANTA ZL",
];

export const Testimonials = () => {
    return(
        <section className="container-page py-20 md:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow">Quem confia na Mapa da Segurança</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Times de SST em operações críticas escolhem a gente.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-white p-6"
            >
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span className="p-3 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-border pt-10">
          {CompanyNames.map((l) => (
            <span
              key={l}
              className="font-display text-sm font-semibold tracking-[0.24em] text-muted-foreground/70"
            >
              {l}
            </span>
          ))}
        </div>
      </section>
    )
}