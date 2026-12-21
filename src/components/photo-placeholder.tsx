import type { LucideIcon } from "lucide-react";

type PhotoPlaceholderProps = {
  Icon?: LucideIcon;
  className?: string;
  label?: string;
};

/**
 * Honest placeholder shown until real, consented photos are supplied.
 * It never imitates a photograph.
 */
export function PhotoPlaceholder({
  Icon,
  className = "",
  label = "Photo coming soon",
}: PhotoPlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-primary-light text-primary-dark ${className}`}
    >
      {Icon ? (
        <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
      ) : null}
      <span className="text-[13px] font-semibold">{label}</span>
    </div>
  );
}
