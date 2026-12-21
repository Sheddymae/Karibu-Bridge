import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { LawAccordionItem } from "@/components/ui/law-accordion-item";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  govReview,
  guidanceDisclaimer,
  publicLaws,
} from "@/content/government-services";

export const metadata: Metadata = {
  title: "Laws in plain language",
  description:
    "Plain-language summaries of Kenyan laws that affect volunteers: immigration, children, medical licensing and data protection. Only the official text is authoritative.",
};

export default function LawsPage() {
  return (
    <div className="container-page pb-8 pt-8">
      <Link href="/requirements" className="btn-link -ml-1">
        <ArrowLeft
          className="h-4 w-4"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        All requirements
      </Link>

      <header className="mt-4 max-w-4xl">
        <h1 className="h1">Kenya laws that affect volunteers, in plain language</h1>
        <p className="lede mt-4">
          Short summaries of the laws that matter most for volunteers. Open a
          law to see what it means for you and read the official text on Kenya
          Law.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="text-[13px] text-ink-muted">
            {publicLaws.length} laws checked on Kenya Law
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {guidanceDisclaimer}
        </p>
      </header>

      <WarningCallout
        tone="info"
        title="Read this first"
        headingLevel={2}
        className="mt-6 max-w-4xl"
      >
        <p className="font-medium text-ink">
          We summarise the law in plain language. Only the official text is
          authoritative.
        </p>
      </WarningCallout>

      <section className="mt-8 max-w-4xl" aria-label="Laws in plain language">
        <div className="space-y-4">
          {publicLaws.map((law) => (
            <LawAccordionItem key={law.id} law={law} />
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink-muted">
          We add a law only after we open and confirm the official text. Some
          rules are still under review and are not listed here yet.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/requirements/government-services" className="btn-primary">
          Official government services
          <ArrowRight
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>
        <Link href="/requirements" className="btn-link">
          Back to the requirements hub
        </Link>
      </div>
    </div>
  );
}
