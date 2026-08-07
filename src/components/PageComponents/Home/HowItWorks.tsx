import { CalendarCheck, ClipboardList, FileBadge, Users } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Diagnóstico",
    text: "Mapeamos as NRs aplicáveis ao seu setor e ao perfil da sua operação.",
  },
  {
    icon: CalendarCheck,
    title: "Plano de treinamento",
    text: "Montamos um cronograma personalizado — presencial, EaD ou híbrido.",
  },
  {
    icon: Users,
    title: "Capacitação",
    text: "Nossos instrutores conduzem as turmas com material técnico atualizado.",
  },
  {
    icon: FileBadge,
    title: "Certificação digital",
    text: "Emitimos certificados válidos, com QR code e assinatura verificável.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="bg-surface">
      <div className="container-page py-20 md:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow">Atendimento à empresa</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Da avaliação inicial à emissão do certificado, em 4 etapas.
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-2xl border border-border bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="p-3 place-items-center rounded-xl bg-primary-soft text-primary">
                  <s.icon size={20} strokeWidth={1.75} />
                </span>
                <span className="font-display text-xs font-semibold text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
