import { CalendarCheck } from "lucide-react";
import { govReview } from "@/content/government-services";
import { formatLongDate } from "@/lib/format";

/** Shows the date a page or card was last reviewed. */
export function LastReviewedBadge({
  date = govReview.lastReviewed,
  className = "",
}: {
  date?: string;
  className?: string;
}) {
  const label = /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? formatLongDate(date)
    : date;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-medium text-ink-muted ${className}`}
    >
      <CalendarCheck
        className="h-4 w-4 shrink-0 text-primary-dark"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      Last reviewed: {label}
    </span>
  );
}
