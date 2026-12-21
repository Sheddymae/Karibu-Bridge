import { ChevronDown, ExternalLink } from "lucide-react";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import type { LawSource } from "@/content/government-services";

/**
 * Plain-language law accordion item. Uses native details/summary so it works
 * with a keyboard and without JavaScript.
 */
export function LawAccordionItem({ law }: { law: LawSource }) {
  return (
    <details
      id={law.id}
      className="card group scroll-mt-28 overflow-hidden"
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-ink-muted [overflow-wrap:anywhere]">
            {law.citation}
          </p>
          <h3 className="h3 mt-1 [overflow-wrap:anywhere]">{law.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
            <span className="font-semibold">What it means for volunteers: </span>
            {law.whatItMeans}
          </p>
        </div>
        <ChevronDown
          className="mt-1 h-5 w-5 shrink-0 text-primary-dark transition-transform duration-150 group-open:rotate-180 motion-reduce:transform-none"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-line px-6 pb-6 pt-4">
        <p className="text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
          {law.details}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          {law.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link text-sm"
            >
              {link.label}
              <ExternalLink
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <LastReviewedBadge date={law.lastChecked} />
          <span className="text-[13px] text-ink-muted">
            Checked by {law.checkedBy}
          </span>
        </div>
      </div>
    </details>
  );
}
