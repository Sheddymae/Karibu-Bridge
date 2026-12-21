import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { GovServiceCard } from "@/components/ui/gov-service-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { ScamWarning } from "@/components/ui/scam-warning";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  govReview,
  govStages,
  guidanceDisclaimer,
  publicGovernmentServices,
  remindersByStage,
  servicesByStage,
} from "@/content/government-services";

export const metadata: Metadata = {
  title: "Official government services",
  description:
    "Directory of official Kenyan government links for volunteers, grouped by step. eTA, immigration passes, police clearance, professional licensing and more. Guidance, not legal advice.",
};

export default function GovernmentServicesPage() {
  const stagesWithServices = govStages.filter(
    (stage) => servicesByStage(stage.id).length > 0 || remindersByStage(stage.id).length > 0,
  );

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
        <h1 className="h1">Official government services for volunteers</h1>
        <p className="lede mt-4">
          Each card explains one step in plain words and links to the official
          government page. Karibu Bridge is not a government site. We do not
          copy government text or promise fees, timing or outcomes.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary-dark">
            <ShieldCheck
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {publicGovernmentServices.length} official sources
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {guidanceDisclaimer}
        </p>
      </header>

      <ScamWarning className="mt-6 max-w-4xl" headingLevel={2} />

      <nav aria-label="Government service steps" className="mt-8">
        <h2 className="font-heading text-xl font-semibold text-ink">
          Jump to a step
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {stagesWithServices.map((stage) => (
            <li key={stage.id}>
              <a
                href={`#step-${stage.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {stage.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-12">
        {stagesWithServices.map((stage) => {
          const services = servicesByStage(stage.id);
          const reminders = remindersByStage(stage.id);
          return (
            <section
              key={stage.id}
              id={`step-${stage.id}`}
              className="scroll-mt-28"
              aria-labelledby={`step-heading-${stage.id}`}
            >
              <h2
                id={`step-heading-${stage.id}`}
                className="h2"
              >
                {stage.label}
              </h2>
              <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-muted">
                {stage.description}
              </p>
              {services.length > 0 ? (
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {services.map((service) => (
                    <GovServiceCard key={service.id} service={service} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-muted">
                  There is no government card in this step yet. Use the
                  reminders below and check with your host.
                </p>
              )}
              {reminders.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {reminders.map((reminder) => (
                    <WarningCallout
                      key={reminder.id}
                      tone="info"
                      title={reminder.title}
                    >
                      <p>{reminder.body}</p>
                    </WarningCallout>
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className="card mt-12 max-w-4xl p-6 sm:p-8">
        <h2 className="h2">Check the rules for your pathway</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Each volunteer type has a personal checklist and a short list of the
          official pages that apply.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/requirements" className="btn-primary">
            Choose your pathway
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
          <Link href="/requirements/laws" className="btn-link">
            Read the law in plain language
          </Link>
        </div>
      </div>
    </div>
  );
}
