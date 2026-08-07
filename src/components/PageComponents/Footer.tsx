import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { FiLinkedin, FiYoutube, FiInstagram, FiFacebook } from "react-icons/fi";

const COLS = [
  {
    title: "Treinamentos",
    links: [
      { href: "/treinamentos", label: "Trabalho em Altura" },
      { href: "/treinamentos", label: "Espaço Confinado" },
      { href: "/treinamentos", label: "NR-10 Elétrica" },
      { href: "/treinamentos", label: "CIPA" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { href: "/sobre", label: "Sobre a Mapa da Segurança" },
      // { href: "/sobre", label: "Nossos instrutores" },
      { href: "/faq", label: "Perguntas frequentes" },
      { href: "/contato", label: "Contato" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/", label: "Política de privacidade" },
      { href: "/", label: "Termos de uso" },
      // { href: "/", label: "Cancelamento e reembolso" },
    ],
  },
] as const;

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-primary text-white">
                <ShieldCheck size={20} strokeWidth={2.2} />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight">
                Mapa da Segurança
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Treinamentos Ocupacionais para empresas que levam
              Segurança do Trabalho e compliance a sério.
            </p>

            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p>São Paulo/SP</p>
              <p>+55 (11) 99841-0678 · mapadaseguranca@gmail.com</p>
              <p>Seg. a Sex., 8h às 18h</p>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="mt-2.5">
              <h4 className="font-display text-sm font-semibold text-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      href={l.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Mapa da Segurança — CNPJ
            34.729.880/0001-53. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-safety/40 bg-white px-3 py-1 text-[11px] font-medium text-safety-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-safety" />
              Conforme MTE
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-safety/40 bg-white px-3 py-1 text-[11px] font-medium text-safety-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-safety" />
              Certificado Digital
            </span>
            <div className="ml-2 flex items-center gap-1">
              <Link
                href="#"
                className="p-2 rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                aria-label="Rede social"
              >
                <FiLinkedin size={14} />
              </Link>

              <Link
                href="#"
                className="p-2 rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                aria-label="Rede social"
              >
                <FiInstagram size={14} />
              </Link>

              <Link
                href="#"
                className="p-2 rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                aria-label="Rede social"
              >
                <FiFacebook size={14} />
              </Link>

              <Link
                href="#"
                className="p-2 rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                aria-label="Rede social"
              >
                <FiYoutube size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
