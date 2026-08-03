import { ArrowRight, Clock, FileBadge, MonitorPlay, ShieldCheck } from "lucide-react"
import Link from "next/link"
import type { Training } from "@/data/nrs"
import { ComponentType } from "react"

interface BuyCardProps {
  training: Training
}

export const BuyCard = ({ training }: BuyCardProps) => {
  return (
      <div className="rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card)">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Investimento para se profissionalizar
        </div>
        <div className="mt-1 font-display text-3xl font-semibold text-foreground">
          {training.price}
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          À vista ou em até 3x sem juros
        </div>

        <div className="mt-6 space-y-3 text-sm">
          <Row
            icon={Clock}
            label="Carga horária"
            value={`${training.hours} horas`}
          />
          <Row
            icon={MonitorPlay}
            label="Modalidade"
            value={training.modality}
          />
          <Row
            icon={FileBadge}
            label="Validade"
            value={training.validity}
          />
        </div>

        <Link
          href={training.redirectLink}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-(--shadow-glow)"
          target="_blank"
        >
          Matricular-se <ArrowRight size={16} />
        </Link>
        <Link
          href="/contato"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/40"
        >
          Consultar valor in company
        </Link>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-[11px] text-muted-foreground">
          <ShieldCheck size={16} className="text-safety" />
          Certificado digital
        </div>
      </div>
  )
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border pt-3 first:border-t-0 first:pt-0">
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}