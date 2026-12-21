import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { FeeBreakdownCard } from "@/components/ui/fee-breakdown-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { WarningCallout } from "@/components/ui/warning-callout";
import { govReview, guidanceDisclaimer } from "@/content/government-services";
import { site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "Fees and refunds",
  description:
    "Karibu Bridge fees: full breakdown, what we do not do and the refund policy. Amounts are confirmed before you pay.",
};

const notDone = [
  "We do not charge for government forms. Pay government fees only on the official government site.",
  "We do not promise a visa, pass, permit, licence or approval. Immigration and professional councils decide.",
  "We do not ask for passport details outside your secure application.",
  "We do not describe a sample host as verified.",
  "We do not take payment before you see the full breakdown.",
  "We do not give legal advice.",
];

export default function FeesPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <div className="max-w-3xl">
        <h1 className="h1">Fees and refunds.</h1>
        <p className="lede mt-4">
          You pay a one-time application fee to Karibu Bridge and the
          partner&apos;s price to the partner. We show the full amount and what
          it covers before you pay. Online payment is not live yet.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="text-[13px] text-ink-muted">
            Amounts are placeholders until confirmed
          </span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <FeeBreakdownCard
          title="Full fee breakdown"
          headingLevel={2}
          rows={[
            {
              item: "One-time application fee",
              paidTo: "Karibu Bridge",
              amount: `US$${site.applicationFeeUsd}`,
              covers:
                "Host review, document check and invitation letter support.",
            },
            {
              item: "Partner placement price",
              paidTo: "Host partner",
              amount: "US$[X]",
              covers: "Confirmed by the host before you pay.",
            },
            {
              item: "Optional stay",
              paidTo: "Guesthouse or host family",
              amount: "US$[X]",
              covers: "Accommodation and meals as agreed with the partner.",
            },
            {
              item: "Optional tour or safari",
              paidTo: "Tour operator",
              amount: "US$[X]",
              covers: "The items shown in the tour price breakdown.",
            },
          ]}
          total="US$[X]"
          note="Amounts are placeholders. Government fees are not included. The total and exchange rate are confirmed before you pay."
        />

        <section className="card min-w-0 p-6" aria-labelledby="not-done-heading">
          <h2
            id="not-done-heading"
            className="font-heading text-2xl font-semibold text-ink"
          >
            What we do not do
          </h2>
          <ul className="mt-4 space-y-3">
            {notDone.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
              >
                <X
                  className="mt-1 h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section
        id="refund-policy"
        className="section-space max-w-4xl scroll-mt-28"
        aria-labelledby="refund-heading"
      >
        <h2 id="refund-heading" className="h2">
          Refund policy
        </h2>
        <WarningCallout
          tone="caution"
          title="Refund terms are not published yet"
          headingLevel={3}
          className="mt-5"
        >
          <p>
            We do not publish refund terms until the founder confirms them.
            Before payments go live, this page will show the full policy,
            including cancellation by you and cancellation by the host. The
            placeholder text is{" "}
            <span className="font-semibold">[refund policy text]</span>.
          </p>
          <p>
            Ask us before you pay if anything is unclear:{" "}
            {siteHasEmail ? (
              <a
                href={`mailto:${site.email}?subject=Refund%20question`}
                className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {site.email}
              </a>
            ) : (
              <span className="font-semibold">{site.email}</span>
            )}
            .
          </p>
        </WarningCallout>
        <div className="mt-5 card p-6">
          <h3 className="h3">When you see a total</h3>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink">
            {[
              "Every amount is shown as a full breakdown before you pay.",
              "Government fees stay separate and are paid on the official site.",
              "The partner confirms stay and tour prices before you pay them.",
              "Online payment is not live yet. No card details are collected.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-muted">
        {guidanceDisclaimer}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/placements" className="btn-primary">
          Find a placement
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <Link href="/requirements" className="btn-link">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Check the requirements
        </Link>
      </div>
    </div>
  );
}
