import {
  BedDouble,
  Check,
  MapPin,
  ShieldCheck,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import type { Accommodation } from "@/data/accommodations";
import { formatLongDate } from "@/lib/format";
import { accommodationIcon } from "@/lib/visuals";

function amenityIcon(amenity: string): LucideIcon {
  const lower = amenity.toLowerCase();
  if (lower.includes("wi-fi")) return Wifi;
  if (
    lower.includes("breakfast") ||
    lower.includes("dinner") ||
    lower.includes("meal")
  ) {
    return UtensilsCrossed;
  }
  if (lower.includes("laundry")) return WashingMachine;
  if (lower.includes("room") || lower.includes("family")) return BedDouble;
  return Check;
}

/** Partner stay card. Prices stay hidden ("Price on request") until confirmed. */
export function StayCard({
  stay,
  headingLevel = 3,
}: {
  stay: Accommodation;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isVerified =
    stay.verificationStatus === "verified" && Boolean(stay.verifiedAt);

  return (
    <article className="card card-hover flex h-full min-w-0 flex-col overflow-hidden">
      <PhotoPlaceholder Icon={accommodationIcon} className="h-40 w-full" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-teal">{stay.type}</span>
          {isVerified ? (
            <span className="badge-verified">
              <ShieldCheck
                className="h-4 w-4 text-success"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Partner verified
            </span>
          ) : (
            <span className="badge-sample">Sample listing</span>
          )}
        </div>

        <div className="min-w-0">
          <Heading className="h3 [overflow-wrap:anywhere]">{stay.name}</Heading>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-muted">
            <MapPin
              className="h-4 w-4 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {stay.town}, {stay.region}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
            {stay.distance}
          </p>
        </div>

        <p className="text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
          {stay.summary}
        </p>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-ink">
          {stay.amenities.map((amenity) => {
            const Icon = amenityIcon(amenity);
            return (
              <li key={amenity} className="flex items-start gap-2">
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {amenity}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto space-y-2 border-t border-line pt-4">
          <p className="text-base font-semibold text-ink">
            {stay.priceFrom
              ? `${stay.priceFrom} per ${stay.priceUnit}`
              : "Price on request"}
          </p>
          <p className="text-sm leading-relaxed text-ink-muted">
            {stay.priceFrom
              ? "Full price confirmed by the partner before you pay."
              : `Minimum stay ${stay.minNights} nights. The partner confirms the price per ${stay.priceUnit} before you pay.`}
          </p>
          <p className="text-[13px] leading-relaxed text-ink-muted">
            {isVerified && stay.verifiedAt
              ? `Partner verification date: ${formatLongDate(stay.verifiedAt)}`
              : "Partner verification date: pending. Sample host details are not verified."}
          </p>
        </div>
      </div>
    </article>
  );
}
