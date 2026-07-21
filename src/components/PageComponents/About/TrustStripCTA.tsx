import { Award, ShieldCheck} from "lucide-react";
import Link from "next/link";

export const AboutCTA = () => {
    return(
        <section className="container-page py-20">
        {/* <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: "+1.200", l: "empresas atendidas" },
            { v: "+48 mil", l: "certificados emitidos" },
            { v: "28", l: "instrutores no time" },
            { v: "4,9/5", l: "avaliação de clientes" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-white p-6">
              <div className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                {s.v}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div> */}

        <div className="mt-12 flex flex-wrap items-center gap-3">
          {[
            { icon: ShieldCheck, label: "Conforme MTE" },
            { icon: Award, label: "Certificados verificáveis" },
            { icon: ShieldCheck, label: "ISO 9001" },
          ].map((c, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 rounded-full border border-safety/40 bg-white px-4 py-2 text-sm text-safety-foreground"
            >
              <c.icon size={16} className="text-safety" /> {c.label}
            </span>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-white p-8">
          <div>
            <h3 className="font-display text-2xl font-semibold">
              Vamos conversar sobre o programa da sua operação?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Diagnóstico gratuito com um dos nossos engenheiros.
            </p>
          </div>
          <Link
            href="/contato"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Falar com consultor
          </Link>
        </div>
      </section>
    )
}