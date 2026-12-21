import type { ReactNode } from "react";
import {
  Info,
  ShieldAlert,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";

export type CalloutTone = "info" | "caution" | "danger";

const toneStyles: Record<CalloutTone, string> = {
  info: "border border-line border-l-4 border-l-primary bg-primary-light",
  caution: "border border-secondary/70 bg-surface",
  danger: "border border-danger/40 bg-surface",
};

const toneIcons: Record<CalloutTone, LucideIcon> = {
  info: Info,
  caution: TriangleAlert,
  danger: ShieldAlert,
};

const toneIconStyles: Record<CalloutTone, string> = {
  info: "text-primary-dark",
  caution: "text-ink",
  danger: "text-danger",
};

export function WarningCallout({
  tone = "info",
  title,
  icon,
  headingLevel = 3,
  children,
  className = "",
}: {
  tone?: CalloutTone;
  title: string;
  icon?: LucideIcon;
  headingLevel?: 2 | 3 | 4;
  children: ReactNode;
  className?: string;
}) {
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <section
      className={`rounded-card p-6 ${toneStyles[tone]} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={`mt-0.5 h-5 w-5 shrink-0 ${toneIconStyles[tone]}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <Heading className="font-heading text-[20px] font-semibold leading-snug text-ink">
            {title}
          </Heading>
          <div className="mt-2 space-y-2 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
