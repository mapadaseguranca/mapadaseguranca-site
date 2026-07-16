import { ReactNode } from "react";

type OurIcon = ReactNode | "sphere";

const colorMap = {
    safety: "border-safety/40 text-safety-foreground bg-white",
    default: "border-border text-muted-foreground bg-white",
    bgprimary: "border-safety/40 text-primary font-semibold bg-primary-soft",
} as const;

const iconColorMap = {
    safety: "text-safety",
    default: "text-safety",
    bgprimary: "text-primary",
} as const;

type PillColor = keyof typeof colorMap;

interface InfoPillProps {
    icon: OurIcon;
    text: string;
    color: PillColor;
}

export const InfoPill = ({ icon, text, color }: InfoPillProps) => {
    const iconSphere = <span className="h-1.5 w-1.5 rounded-full bg-safety" />;
    const renderedIcon = icon === "sphere" ? iconSphere : icon;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${colorMap[color]}`}
        >
            {icon === "sphere" ? renderedIcon : <span className={iconColorMap[color]}>{renderedIcon}</span>}
            {text}
        </span>
    );
};