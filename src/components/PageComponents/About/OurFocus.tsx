import { Compass, Heart, Target } from "lucide-react";

const VALUES = [
  {
    icon: Target,
    title: "Missão",
    text: "Elevar o padrão de segurança do trabalho no Brasil através de treinamentos tecnicamente impecáveis.",
  },
  {
    icon: Compass,
    title: "Visão",
    text: "Ser a referência nacional em capacitação de NRs para operações industriais críticas.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Rigor técnico, respeito ao trabalhador, transparência com o cliente e melhoria contínua.",
  },
];

export const OurFocus = () => {
    return(
        <section className="bg-surface">
        <div className="container-page py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-border bg-white p-6 flex flex-col items-start"
              >
                <div className="rounded-xl bg-primary-soft p-3">
                  <span className="text-primary">
                    <v.icon size={20} strokeWidth={1.75} />
                  </span>
                </div>
                <div>
                  <h3 className="mt-5 font-display text-xl font-semibold">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}