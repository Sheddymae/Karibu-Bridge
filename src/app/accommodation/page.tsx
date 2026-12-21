import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { StayCard } from "@/components/ui/stay-card";
import { accommodations } from "@/data/accommodations";
import { legalDisclaimer } from "@/data/site";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Partner guesthouses and screened host families near your volunteer placement in Kenya. Prices are confirmed by the partner before you pay.",
};

export default function AccommodationPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Stay with local partners.</h1>
        <p className="lede mt-4">
          Partner guesthouses and host families near your placement. Simple rooms
          and local hosts. The partner confirms the full price before you pay.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {accommodations.map((stay) => (
          <StayCard key={stay.slug} stay={stay} headingLevel={2} />
        ))}
      </div>

      <div className="callout-teal mt-8 max-w-4xl">
        <div className="flex items-start gap-4">
          <Info
            className="mt-1 h-6 w-6 shrink-0 text-primary-dark"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-semibold text-ink">
              How booking works
            </h2>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink">
              <li>
                Partner prices are set by the host. You always see the full
                price before you pay.
              </li>
              <li>
                We do not take payment for stays yet. The partner confirms the
                price and what it includes in writing.
              </li>
              <li>
                Booking opens after your placement is accepted. For now, tell us
                your preferred stay in your application.
              </li>
            </ul>
            <Link href="/apply" className="btn-primary mt-5">
              Apply and request a stay
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 max-w-3xl space-y-2">
        <p className="text-sm leading-relaxed text-ink-muted">
          Sample data: partner names, amenities, distances, minimum stays and
          verification details are placeholders. Prices show as &quot;Price on
          request&quot; until the partner confirms them.
        </p>
        <p className="text-sm leading-relaxed text-ink-muted">
          {legalDisclaimer}
        </p>
      </div>
    </div>
  );
}
