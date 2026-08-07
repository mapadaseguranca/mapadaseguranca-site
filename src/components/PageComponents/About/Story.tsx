const TIMELINE = [
  {
    year: "2008",
    text: "Fundada para realizar documentações e acomapanhar atividades nas empresas.",
  },
  {
    year: "2012",
    text: "Expansão de nossas atividades para assessoria na montagem de grandes eventos.",
  },
  {
    year: "2021",
    text: "Criação da Holding segmentando as empresas por seu foco de atividade.",
  },
  {
    year: "2023",
    text: "Início dos treinamentos no formato on-line.",
  }
];

export const Story = () => {
    return(
        <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">Nossa história</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Quase duas décadas dedicadas à segurança e integridade dos seus funcionários, <span className="text-primary"> focando na melhor forma de investimento para sua empresa.</span>
            </h2>
          </div>
          <ol className="relative border-l border-border pl-8 mt-10">
            {TIMELINE.map((t) => (
              <li key={t.year} className="mb-8 last:mb-0">
                <span className="absolute -left-2 grid h-4 w-4 place-items-center rounded-full border border-border bg-white">
                  <span className="p-0.75 rounded-full bg-primary" />
                </span>
                <div className="font-display text-sm font-semibold text-primary">
                  {t.year}
                </div>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  {t.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
}