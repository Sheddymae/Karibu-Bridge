"use client";

import { useEffect, useState } from "react";
import { Check, Clock, Plus, ShieldCheck } from "lucide-react";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { site } from "@/data/site";
import type { Tour } from "@/data/tours";
import { tourIcon } from "@/lib/visuals";

/**
 * Tour card with a full price breakdown and a saved "Add to my trip" action.
 * The saved trip lives in this browser only.
 */
export function TourCard({ tour }: { tour: Tour }) {
  const storageKey = `karibu-trip-${tour.slug}`;
  const [added, setAdded] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAdded(window.localStorage.getItem(storageKey) === "1");
    } catch {
      setAdded(false);
    }
  }, [storageKey]);

  const toggle = () => {
    setAdded((current) => {
      const next = !current;
      try {
        if (next) window.localStorage.setItem(storageKey, "1");
        else window.localStorage.removeItem(storageKey);
      } catch {
        // The button still works for this page view when storage is blocked.
      }
      window.dispatchEvent(new Event("karibu-trip-change"));
      return next;
    });
  };

  const operatorLabel = tour.operatedByFounder
    ? site.legalName
    : tour.operatorName;

  return (
    <article className="card card-hover flex h-full min-w-0 flex-col overflow-hidden">
      <PhotoPlaceholder Icon={tourIcon} className="h-40 w-full" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-teal">{tour.tag}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
            <Clock
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {tour.days} days, {tour.nights} nights
          </span>
          {tour.verificationStatus === "verified" ? (
            <span className="badge-verified">
              <ShieldCheck
                className="h-4 w-4 text-success"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Operator verified
            </span>
          ) : (
            <span className="badge-sample">Sample listing</span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="h3 [overflow-wrap:anywhere]">{tour.title}</h3>
          <p className="mt-1 text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
            {tour.summary}
          </p>
        </div>

        <div className="rounded-xl border border-line bg-background p-3.5 text-sm">
          <p className="text-ink-muted">
            Operated by{" "}
            <span className="font-semibold text-ink [overflow-wrap:anywhere]">
              {operatorLabel}
            </span>
          </p>
          <p className="mt-1 text-ink-muted [overflow-wrap:anywhere]">
            Licence number:{" "}
            <span className="font-medium text-ink">{tour.operatorLicence}</span>
          </p>
          {tour.operatedByFounder ? (
            <p className="mt-2 inline-flex rounded-full bg-primary-light px-2.5 py-1 text-[12px] font-semibold text-primary-dark">
              Operated by {site.legalName}
            </p>
          ) : null}
        </div>

        <div>
          <h4 className="font-heading text-base font-semibold text-ink">
            Price breakdown
          </h4>
          <dl className="mt-2 space-y-1.5 text-sm">
            {tour.priceBreakdown.map((row) => (
              <div
                key={row.item}
                className="flex items-start justify-between gap-3"
              >
                <dt className="min-w-0 text-ink-muted [overflow-wrap:anywhere]">
                  {row.item}
                </dt>
                <dd className="shrink-0 font-medium text-ink">{row.amount}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 border-t border-line pt-2 text-base font-semibold text-ink">
              <dt>Total per person</dt>
              <dd>{tour.priceTotal}</dd>
            </div>
          </dl>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
            Full price confirmed by the tour partner before you pay.
          </p>
        </div>

        <details className="rounded-xl border border-line bg-surface px-3.5 py-3 text-sm">
          <summary className="cursor-pointer font-semibold text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            What is included
          </summary>
          <ul className="mt-2.5 space-y-1.5">
            {tour.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-ink">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-auto border-t border-line pt-4">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={added}
            className="btn-primary w-full"
          >
            {added ? (
              <Check
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            ) : (
              <Plus
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
            {added ? "Added to my trip" : "Add to my trip"}
          </button>
        </div>
      </div>
    </article>
  );
}
