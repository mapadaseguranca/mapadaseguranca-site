const STATS = [
  { value: "+1.200", label: "empresas atendidas" },
  { value: "+48 mil", label: "certificados emitidos" },
  { value: "4,9/5", label: "avaliação média" },
  { value: "18 anos", label: "de experiência" },
];

export const TrustStrip = () => {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
