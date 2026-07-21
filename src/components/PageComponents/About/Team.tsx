const TEAM = [
  { name: "Rafael Monteiro", role: "Eng. Seg. do Trabalho", ini: "RM" },
  { name: "Camila Duarte", role: "Técnica de Segurança sênior", ini: "CD" },
  { name: "Eduardo Prado", role: "Engenheiro Eletricista", ini: "EP" },
  { name: "Marina Alves", role: "Engenheira de Segurança", ini: "MA" },
  { name: "Paulo Henrique", role: "Instrutor Técnico", ini: "PH" },
  { name: "Luís Fernando", role: "Técnico de Segurança", ini: "LF" },
];


export const Team = () => {
    return(
        <section className="bg-surface">
        <div className="container-page py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">Equipe</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Instrutores com registro, campo e didática.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary-soft font-display text-lg font-semibold text-primary">
                  {p.ini}
                </span>
                <div>
                  <div className="font-semibold text-foreground">{p.name}</div>
                  <div className="text-sm text-muted-foreground">{p.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}