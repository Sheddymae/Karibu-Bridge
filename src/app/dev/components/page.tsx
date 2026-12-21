import type { Metadata } from "next";
import Link from "next/link";
import { Info, TriangleAlert } from "lucide-react";
import { PlacementCard } from "@/components/placement-card";
import { ChecklistCard } from "@/components/ui/checklist-card";
import { EmptyState } from "@/components/ui/empty-state";
import { FeeBreakdownCard } from "@/components/ui/fee-breakdown-card";
import { GovServiceCard } from "@/components/ui/gov-service-card";
import { HostVerificationCard } from "@/components/ui/host-verification-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { LawAccordionItem } from "@/components/ui/law-accordion-item";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { ScamWarning } from "@/components/ui/scam-warning";
import { StayCard } from "@/components/ui/stay-card";
import { StepperItem } from "@/components/ui/stepper-item";
import { TourCard } from "@/components/ui/tour-card";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  governmentServices,
  govStages,
  laws,
  type GovService,
} from "@/content/government-services";
import { requirementCategories } from "@/content/requirements";
import { accommodations, type Accommodation } from "@/data/accommodations";
import { placements } from "@/data/placements";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Component preview",
  description: "Preview of the Karibu Bridge card system.",
  robots: { index: false, follow: false },
};

const longService: GovService = {
  ...governmentServices[0],
  id: "long-text-example",
  title:
    "Electronic Travel Authorisation for a long placement title that must wrap cleanly without stretching the card",
  agency:
    "Directorate of Immigration Services and a long agency label that wraps onto a second line",
  whoNeedsIt:
    "Most visitors who are not exempt need an approved eTA before they travel to Kenya. This example adds a much longer sentence so the card is tested with realistic text that runs over several lines on a small screen.",
  beforeYouApply: [
    "Check on the official portal whether you need an eTA, then read every note on the page.",
    "Have your passport, travel dates and host or accommodation details ready before you start. A long unbroken reference such as https://etakenya.go.ke/a-very-long-path-that-does-not-have-spaces-to-break-naturally must not push the card wider than the screen.",
    "Apply early enough for approval to arrive before you fly.",
  ],
  goodToKnow:
    "Fees and processing times are set by the agency and change. Check the official page. Do not buy non-refundable travel before approval.",
  showScamWarning: false,
};

const longStay: Accommodation = {
  ...accommodations[0],
  slug: "long-stay-example",
  name: "A very long guesthouse name that keeps going to test wrapping in a narrow card",
  summary:
    "Simple rooms with a long description that repeats itself to fill several lines and make sure the price and verification lines stay at the bottom of a tall card row.",
};

const sampleRows = [
  {
    id: "registration",
    label: "Registration document",
    checkedAt: "2026-12-18",
  },
  {
    id: "licences",
    label: "Licences or approvals",
    checkedAt: null,
  },
  {
    id: "policy",
    label: "Child-protection policy",
    checkedAt: null,
  },
  {
    id: "site-visit",
    label: "Site visit",
    checkedAt: null,
  },
  {
    id: "referees",
    label: "Referees",
    checkedAt: null,
  },
];

export default function ComponentPreviewPage() {
  return (
    <div className="container-page space-y-12 pb-12 pt-12">
      <header className="max-w-3xl">
        <h1 className="h1">Component preview</h1>
        <p className="lede mt-4">
          Every card variant, with long text and empty states. All data on this
          page is sample data. This page is for design review and is hidden from
          search engines.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="h2">Callouts and review badges</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          <WarningCallout tone="info" title="Information" icon={Info}>
            <p>Teal tint for information. Text stays slate for contrast.</p>
          </WarningCallout>
          <WarningCallout tone="caution" title="Caution" icon={TriangleAlert}>
            <p>Light amber outline for caution. Text stays slate.</p>
          </WarningCallout>
          <WarningCallout tone="danger" title="Danger">
            <p>Light red outline for scam or danger warnings.</p>
          </WarningCallout>
        </div>
        <ScamWarning headingLevel={2} />
        <LastReviewedBadge />
      </section>

      <section className="space-y-4">
        <h2 className="h2">Government service cards</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <GovServiceCard service={governmentServices[0]} />
          <GovServiceCard service={longService} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Checklist card</h2>
        <div className="max-w-3xl">
          <ChecklistCard category={requirementCategories[0]} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Empty state</h2>
        <EmptyState
          title="No placements match these filters yet."
          body="New placements are added as hosts are checked. Try fewer filters, or open the document checklist while you plan."
        >
          <Link href="/placements" className="btn-primary">
            Clear filters
          </Link>
          <Link href="/requirements/checklist" className="btn-link">
            Open the checklist
          </Link>
        </EmptyState>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Placement cards</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {placements.slice(0, 3).map((placement) => (
            <PlacementCard key={placement.slug} placement={placement} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Safeguarding card</h2>
        <div className="max-w-3xl">
          <SafeguardingCard />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Stay cards</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StayCard stay={accommodations[0]} />
          <StayCard stay={longStay} />
          <StayCard stay={accommodations[1]} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Tour card</h2>
        <div className="max-w-md">
          <TourCard tour={tours[0]} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Fee breakdown</h2>
        <div className="max-w-3xl">
          <FeeBreakdownCard
            title="Application fee"
            rows={[
              {
                item: "One-time application fee",
                paidTo: "Karibu Bridge",
                amount: "US$[X]",
                covers:
                  "Host review, document check and invitation letter support.",
              },
              {
                item: "Partner placement price",
                paidTo: "Host partner",
                amount: "US$[X]",
                covers: "Confirmed by the host before you pay.",
              },
            ]}
            total="US$[X]"
            note="Fees are placeholders until confirmed. Government fees are paid to the agency on its official site."
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Host verification cards</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <HostVerificationCard rows={sampleRows} isSample />
          <HostVerificationCard
            rows={sampleRows.map((row) => ({
              ...row,
              checkedAt: "2026-12-18",
            }))}
            isSample
            verifiedAt="2026-12-18"
            title="Host verification (complete example)"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Law accordion items</h2>
        <div className="space-y-4">
          {laws.map((law) => (
            <LawAccordionItem key={law.id} law={law} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="h2">Stepper items</h2>
        <ol className="card flex flex-col gap-1 p-3 md:flex-row">
          {govStages.map((stage, index) => (
            <StepperItem
              key={stage.id}
              index={index + 1}
              label={stage.label}
              href={`#${stage.id}`}
              active={index === 0}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}
