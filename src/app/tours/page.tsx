import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TourCard } from "@/components/ui/tour-card";
import { TripTray } from "@/components/ui/trip-tray";
import { WarningCallout } from "@/components/ui/warning-callout";
import { legalDisclaimer } from "@/data/site";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Tours and safaris",
  description:
    "Safari breaks and coast add-ons between placements in Kenya: Tsavo East, Amboseli, the Maasai Mara and Diani, with local tour partners.",
};

export default function ToursPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Add a safari or coast break.</h1>
        <p className="lede mt-4">
          Add a short safari or coast break before or after your placement.
          Breaks are run by local tour partners. The partner confirms the full
          price before you pay.
        </p>
      </div>

      <div className="mt-6 max-w-4xl">
        <TripTray
          tours={tours.map((tour) => ({ slug: tour.slug, title: tour.title }))}
        />
      </div>

      <WarningCallout
        tone="caution"
        title="Sample tour data"
        headingLevel={2}
        className="mt-5 max-w-4xl"
      >
        <p>
          Tour names, operator names, licence numbers and prices are
          placeholders. We will publish a real licence number only after we
          confirm it with the operator and the regulator. &quot;Add to my
          trip&quot; saves the break in this browser only and does not make a
          booking.
        </p>
      </WarningCallout>

      <section className="section-space" aria-labelledby="tour-cards-heading">
        <h2 id="tour-cards-heading" className="h2">
          Safari and coast breaks
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </section>

      <div className="callout-teal mt-8 max-w-4xl">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          How tour add-ons work
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
          Add a break after your placement is accepted. We connect you with a
          local tour partner. The partner confirms every item in the price
          breakdown before you pay. Online booking and payment are not live
          yet.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/placements" className="btn-primary">
            Browse placements
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
          <Link href="/partners" className="btn-link">
            Tour operator? Partner with us
          </Link>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-muted">
        {legalDisclaimer}
      </p>
    </div>
  );
}
