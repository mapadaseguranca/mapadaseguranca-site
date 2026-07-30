import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <span className="eyebrow">Erro 404</span>
      <h1 className="mt-3 font-display text-7xl font-semibold tracking-tight text-foreground md:text-8xl">
        4<span className="text-primary">0</span>4
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        Essa página perdeu o EPI e não pode continuar no ambiente. Vamos te
        levar de volta para uma rota segura.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Voltar para a home
        </Link>
        <Link
          href="/treinamentos"
          className="inline-flex items-center rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
        >
          Ver treinamentos
        </Link>
      </div>
    </section>
  );
}
