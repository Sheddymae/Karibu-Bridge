import { ShieldCheck } from "lucide-react";
import { formatLongDate } from "@/lib/format";

export type HostVerificationRow = {
  id: string;
  label: string;
  checkedAt: string | null;
  required?: boolean;
  note?: string;
};

/**
 * Host verification checklist. "Verified" appears only when every required
 * row is checked, verifiedAt is set, and the record is not sample data.
 */
export function HostVerificationCard({
  rows,
  title = "Host verification",
  isSample = false,
  verifiedAt = null,
  className = "",
}: {
  rows: HostVerificationRow[];
  title?: string;
  isSample?: boolean;
  verifiedAt?: string | null;
  className?: string;
}) {
  const requiredRows = rows.filter((row) => row.required !== false);
  const allRequiredChecked =
    requiredRows.length > 0 && requiredRows.every((row) => row.checkedAt);
  const canShowVerified = allRequiredChecked && Boolean(verifiedAt) && !isSample;

  return (
    <section className={`card min-w-0 p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="h3 [overflow-wrap:anywhere]">{title}</h3>
        {canShowVerified ? (
          <span className="badge-verified">
            <ShieldCheck
              className="h-4 w-4 text-success"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Verified
            {verifiedAt ? (
              <span className="font-normal text-ink-muted">
                {formatLongDate(verifiedAt)}
              </span>
            ) : null}
          </span>
        ) : (
          <span className="badge-sample">
            {isSample ? "Sample data" : "Not yet verified"}
          </span>
        )}
      </div>

      {isSample ? (
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Example record with sample data. It is not a real host verification.
        </p>
      ) : null}

      <ul className="mt-4 divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex flex-wrap items-start justify-between gap-3 py-3"
          >
            <div className="min-w-0 flex-1">
              <p className="text-base font-medium text-ink [overflow-wrap:anywhere]">
                {row.label}
                {row.required === false ? (
                  <span className="ml-2 text-[13px] font-normal text-ink-muted">
                    If required
                  </span>
                ) : null}
              </p>
              {row.note ? (
                <p className="mt-0.5 text-sm leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                  {row.note}
                </p>
              ) : null}
            </div>
            <span
              className={
                row.checkedAt
                  ? "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-[13px] font-semibold text-primary-dark"
                  : "badge-sample"
              }
            >
              {row.checkedAt
                ? `Checked ${formatLongDate(row.checkedAt)}`
                : "Pending"}
            </span>
          </li>
        ))}
      </ul>

      {canShowVerified && verifiedAt ? (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          All required checks are complete. Verification date:{" "}
          {formatLongDate(verifiedAt)}.
        </p>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          This card does not show a verified badge until every required check is
          complete.
        </p>
      )}
    </section>
  );
}
