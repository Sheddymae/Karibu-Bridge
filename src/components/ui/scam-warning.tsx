import { ShieldAlert } from "lucide-react";
import { WarningCallout } from "@/components/ui/warning-callout";
import { scamWarningText } from "@/content/government-services";

/**
 * Reusable scam warning. Shown on the requirements hub and inside the eTA card.
 * The exact wording is fixed by the founder brief.
 */
export function ScamWarning({
  compact = false,
  className = "",
  headingLevel = 3,
}: {
  compact?: boolean;
  className?: string;
  headingLevel?: 2 | 3 | 4;
}) {
  return (
    <WarningCallout
      tone="danger"
      title="Scam warning"
      icon={ShieldAlert}
      headingLevel={headingLevel}
      className={className}
    >
      <p className={compact ? "text-sm" : "text-base"}>
        {scamWarningText}
      </p>
    </WarningCallout>
  );
}
