import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import { ScamWarning } from "@/components/ui/scam-warning";
import type { GovService } from "@/content/government-services";
import { formatLongDate } from "@/lib/format";

function domainOf(raw: string) {
  try {
    return new URL(raw).hostname.replace(/^www\./, "");
  } catch {
    return raw;
  }
}

/**
 * Official government step card. Links out; it never copies government text
 * or promises fees, timing or eligibility.
 */
export function GovServiceCard({
  service,
  headingLevel = 3,
}: {
  service: GovService;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const domain = domainOf(service.officialUrl);
  return (
    <article
      id={service.id}
      className="card flex h-full min-w-0 scroll-mt-28 flex-col gap-4 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 text-sm font-medium text-ink-muted [overflow-wrap:anywhere]">
          {service.agency}
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/60 bg-surface px-2.5 py-1 text-[12px] font-semibold text-ink">
          <ShieldCheck
            className="h-4 w-4 text-success"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Official government site
        </span>
      </div>

      <div className="min-w-0">
        <Heading className="h3 [overflow-wrap:anywhere]">{service.title}</Heading>
      </div>

      {service.showScamWarning ? <ScamWarning compact headingLevel={4} /> : null}

      <div className="space-y-3 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
        <p>
          <span className="font-semibold">Who needs it: </span>
          {service.whoNeedsIt}
        </p>
        <p>
          <span className="font-semibold">What it is for: </span>
          {service.whatItIsFor}
        </p>
        <div>
          <p className="font-semibold">Before you apply</p>
          <ul className="mt-1.5 space-y-1.5">
            {service.beforeYouApply.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="flex items-start gap-2 text-sm leading-relaxed text-ink-muted">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold text-ink">Good to know: </span>
            {service.goodToKnow}
          </span>
        </p>
      </div>

      <div className="mt-auto flex flex-col gap-4 border-t border-line pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px] text-ink-muted">
          <span className="min-w-0 [overflow-wrap:anywhere]">{domain}</span>
          <span>Last checked: {formatLongDate(service.lastChecked)}</span>
        </div>
        <a
          href={service.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Go to official site: ${service.agency} (opens in new tab)`}
          className="btn-secondary w-full sm:w-auto sm:self-start"
        >
          Go to official site
          <ExternalLink
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    </article>
  );
}
