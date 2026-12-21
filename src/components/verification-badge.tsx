import { ShieldCheck } from "lucide-react";
import type { Placement } from "@/data/placements";
import { formatLongDate } from "@/lib/format";

/**
 * Sample listings never show a Verified badge. They show a neutral
 * "Sample listing" label instead.
 */
export function VerificationBadge({ placement }: { placement: Placement }) {
  if (
    placement.verificationStatus === "verified" &&
    placement.verifiedAt
  ) {
    return (
      <span className="badge-verified">
        <ShieldCheck
          className="h-4 w-4 text-success"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        Verified
        <span className="font-normal text-ink-muted">
          {formatLongDate(placement.verifiedAt)}
        </span>
      </span>
    );
  }

  return <span className="badge-sample">Sample listing</span>;
}
