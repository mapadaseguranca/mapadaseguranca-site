import { ArrowRight, Award, Sparkles } from "lucide-react"
import Link from "next/link"

export const CTA = () => {
    return(
        <section className="container-page pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-10 md:p-16">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles size={14} /> Turmas in company
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Monte um programa de NR's sob medida para a sua operação.
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Consultoria + treinamentos + reciclagens em um único plano. Fale
                com um especialista e receba uma proposta em até 24 horas.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
              >
                Solicitar proposta <ArrowRight size={16} />
              </Link>
              <Link
                href="/treinamentos"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
              >
                <Award size={16} /> Ver todos os treinamentos
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
}