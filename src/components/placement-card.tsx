import Link from "next/link";
import { ArrowRight, Clock, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { VerificationBadge } from "@/components/verification-badge";
import { categoryMap } from "@/data/categories";
import type { Placement } from "@/data/placements";
import { durationLabel } from "@/lib/format";
import { categoryIcons } from "@/lib/visuals";

/**
 * Placement card: photo placeholder, category chip, title, host, town,
 * duration, confirmed price only, and a verified badge only with real data.
 */
export function PlacementCard({
  placement,
  headingLevel = 3,
}: {
  placement: Placement;
  headingLevel?: 2 | 3;
}) {
  const category = categoryMap[placement.category];
  const Icon = categoryIcons[placement.category];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="card card-hover h-full min-w-0 overflow-hidden">
      <Link
        href={`/placements/${placement.slug}`}
        className="group flex h-full flex-col rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <PhotoPlaceholder Icon={Icon} className="h-40 w-full" />
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex flex-wrap gap-2">
            <span className="badge-teal">{category.name}</span>
            {placement.childFacing ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-semibold text-ink">
                <ShieldCheck
                  className="h-4 w-4 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Safeguarding checks apply
              </span>
            ) : null}
            {placement.clinical ? (
              <span className="badge-teal">
                <Stethoscope
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Clinical licensing may apply
              </span>
            ) : null}
          </div>

          <div className="min-w-0">
            <Heading className="font-heading text-[22px] font-semibold leading-snug text-ink transition-colors duration-150 group-hover:text-primary-dark [overflow-wrap:anywhere]">
              {placement.title}
            </Heading>
            <p className="mt-2 text-sm font-medium text-ink">
              {placement.hostName}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {placement.town}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {durationLabel(
                  placement.durationMinWeeks,
                  placement.durationMaxWeeks,
                )}
              </span>
            </p>
          </div>

          <p className="text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
            {placement.summary}
          </p>

          {placement.priceFrom ? (
            <p className="text-base font-semibold text-ink">
              Price from {placement.priceFrom}
            </p>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <VerificationBadge placement={placement} />
            <span className="inline-flex items-center gap-1 text-[15px] font-semibold text-primary-dark">
              View placement
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
