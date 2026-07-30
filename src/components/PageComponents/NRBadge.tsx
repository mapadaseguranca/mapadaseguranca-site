import { GraduationCap } from "lucide-react"

interface NRBadgeProps {
  number: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const NRBadge = ({ number, size = "md", className }: NRBadgeProps) => {
  const dims = {
    sm: "h-10 w-10 text-[10px]",
    md: "h-14 w-14 text-xs",
    lg: "h-20 w-20 text-sm",
  }[size];
  const numSize = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  }[size];
  const iconSize = {
    sm: 20,
    md: 30,
    lg: 42,
  }[size];

  if (number !== "") {
    return (
      <div
        className={`shrink-0 flex flex-col items-center justify-center rounded-full border border-primary/40 bg-white text-primary font-display font-semibold shadow-[0_0_0_4px_var(--color-primary-soft)] ${dims} ${className} `}
        aria-label={`Norma Regulamentadora ${number}`}
      >
        <span className="tracking-[0.2em] text-[0.6em] leading-none opacity-70">
          NR
        </span>
        <span className={`leading-none mt-0.5 ${numSize}`}>{number}</span>
      </div>
    );
  } else {
    return (
      <div
        className={`shrink-0 flex flex-col items-center justify-center rounded-full border border-primary/40 bg-white text-primary font-display font-semibold shadow-[0_0_0_4px_var(--color-primary-soft)] ${dims} ${className} `}
        aria-label={`Curso Profissionalizante Ocupacional`}
      >
        <GraduationCap size={iconSize} strokeWidth={1.3} />
      </div>
    );
  }
};
