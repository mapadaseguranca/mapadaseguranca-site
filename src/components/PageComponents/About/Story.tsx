const TIMELINE = [
  {
    year: "2007",
    text: "Fundada por engenheiros de segurança em São Paulo com foco em NR-10.",
  },
  {
    year: "2013",
    text: "Expansão para operações in company em construção, logística e energia.",
  },
  {
    year: "2018",
    text: "Lançamento da plataforma EAD própria e certificação com QR code.",
  },
  {
    year: "2022",
    text: "Mais de 40 mil profissionais capacitados e presença nacional.",
  },
  {
    year: "2025",
    text: "Novo laboratório prático de altura e espaço confinado em Guarulhos.",
  },
];

export const Story = () => {
    return(
        <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow">Nossa história</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Quase duas décadas dedicadas a NRs, in company e turmas abertas.
            </h2>
          </div>
          <ol className="relative border-l border-border pl-8">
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