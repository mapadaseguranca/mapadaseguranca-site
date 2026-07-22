import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

export const ContactInfo = () => {
    return(
                <div>
          <span className="eyebrow">Fale com a gente</span>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Diagnóstico gratuito. Proposta em até 24 horas.
          </h1>
          <p className="mt-3 text-muted-foreground">
            Preencha o formulário ao lado ou entre em contato pelos canais
            abaixo. Nosso time responde em horário comercial.
          </p>
          <div className="mt-10 space-y-4">
            {[
              { icon: Phone, title: "Telefone", value: "+55 (11) 99841-0678" },
              {
                icon: MessageCircle,
                title: "WhatsApp",
                value: "+55 (11) 99841-0678",
              },
              {
                icon: Mail,
                title: "E-mail",
                value: "mapadaseguranca@gmail.com",
              },
              { icon: MapPin, title: "Sede", value: "São Paulo/SP" },
              {
                icon: Clock,
                title: "Atendimento",
                value: "Segunda a sexta, 8h às 18h",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-white p-4"
              >
                <span className="p-3 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <c.icon size={16} strokeWidth={1.75} />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.title}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-foreground">
                    {c.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* <div className="mt-8 overflow-hidden rounded-2xl border border-border">
            <div className="relative h-56 bg-surface-muted">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center flex-col">
                <span className="p-3.75 flex flex-start rounded-full bg-primary text-white shadow-(--shadow-glow)">
                  <MapPin size={20} />
                </span>
                <div className="mt-3 font-display text-sm font-semibold text-foreground">
                  Mapa da Segurança HQ
                </div>
                <div className="text-xs text-muted-foreground">
                  Av. Paulista, 1000 · São Paulo/SP
                </div>
              </div>
            </div>
          </div>  */}
          {/* Pode ser alterado posteriormente */}
        </div>
    )
}