import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  FileText,
  ListChecks,
  Mail,
  MessageCircle,
} from "lucide-react";
import { GovServiceCard } from "@/components/ui/gov-service-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { ScamWarning } from "@/components/ui/scam-warning";
import { StepperItem } from "@/components/ui/stepper-item";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  govStages,
  guidanceDisclaimer,
  publicGovernmentServices,
  remindersByStage,
  servicesByStage,
} from "@/content/government-services";
import { requirementCategories } from "@/content/requirements";
import { requirementIcons as icons } from "@/lib/visuals";
import { isConfirmed, site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "Requirements",
  description:
    "Everything you need to volunteer legally in Kenya: official government links, a pathway finder, safeguarding rules and checklists by volunteer type. Guidance, not legal advice.",
};

const downloads = [
  {
    href: "/downloads/pre-departure-checklist.pdf",
    title: "Pre-departure checklist",
    body: "Every checklist by volunteer type, with boxes to tick before you fly.",
    Icon: ListChecks,
  },
  {
    href: "/downloads/packing-list.pdf",
    title: "Packing list",
    body: "A simple packing list for schools, community projects and free time.",
    Icon: FileText,
  },
  {
    href: "/downloads/document-tracker.pdf",
    title: "Document tracker",
    body: "A printable table to track copies, host sharing and notes.",
    Icon: Download,
  },
];

export default function RequirementsHubPage() {
  const hasWhatsApp = isConfirmed(site.whatsapp);
  const whatsappHref = hasWhatsApp
    ? `https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`
    : undefined;

  return (
    <div className="pb-4">
      {/* 1. Header block: disclaimer sits here so it is visible without scrolling on mobile. */}
      <section className="container-page pt-8 sm:pt-10">
        <h1 className="h1 max-w-4xl">
          Everything you need to volunteer legally in Kenya
        </h1>
        <p className="lede mt-4 max-w-3xl">
          Plain-language steps, official government links and a checklist for
          your volunteer type. Start with your pathway, then follow the five
          stages.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge />
          <span className="text-[13px] text-ink-muted">
            {publicGovernmentServices.length} official sources checked
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">
            This is a guide, not legal advice.
          </span>{" "}
          Rules change. Confirm current requirements with the official agency
          before you travel.
        </p>
      </section>

      {/* 2. Scam warning */}
      <section className="container-page mt-8" aria-label="Scam warning">
        <ScamWarning headingLevel={2} />
      </section>

      {/* 3. Pathway finder */}
      <section
        className="container-page section-space scroll-mt-24"
        aria-labelledby="pathway-finder"
      >
        <h2 id="pathway-finder" className="h2 scroll-mt-28">
          What will you do in Kenya?
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          Choose one. Each pathway gives you a checklist, the government steps
          that may apply and links to official pages.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {requirementCategories.map((category) => {
            const Icon = icons[category.id];
            return (
              <Link
                key={category.id}
                href={`/requirements/${category.id}`}
                className="card card-hover group flex h-full min-w-0 flex-col gap-4 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon
                  className="h-6 w-6 shrink-0 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="h3 [overflow-wrap:anywhere]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
                    {category.pathway}
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-[15px] font-semibold text-primary-dark">
                  See requirements
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 + 5. Journey timeline and government cards grouped by stage */}
      <section className="container-page section-space" aria-labelledby="journey">
        <h2 id="journey" className="h2">
          Your five-stage journey
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          The stages run in order. Use the step links to jump to a stage.
        </p>

        <nav aria-label="Journey stages" className="mt-6 hidden lg:block">
          <ol className="card flex items-stretch gap-1 p-2">
            {govStages.map((stage, index) => (
              <StepperItem
                key={stage.id}
                index={index + 1}
                label={stage.label}
                href={`#stage-${stage.id}`}
                active={index === 0}
              />
            ))}
          </ol>
        </nav>
        <nav aria-label="Journey stages" className="mt-6 lg:hidden">
          <ol className="card flex flex-col gap-1 p-2">
            {govStages.map((stage, index) => (
              <StepperItem
                key={stage.id}
                index={index + 1}
                label={stage.label}
                href={`#stage-${stage.id}`}
                active={index === 0}
              />
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-12">
          {govStages.map((stage, index) => {
            const services = servicesByStage(stage.id);
            const reminders = remindersByStage(stage.id);
            return (
              <section
                key={stage.id}
                id={`stage-${stage.id}`}
                className="scroll-mt-28"
                aria-labelledby={`stage-heading-${stage.id}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-dark text-sm font-semibold text-white"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3
                      id={`stage-heading-${stage.id}`}
                      className="font-heading text-2xl font-semibold leading-snug text-ink"
                    >
                      {stage.label}
                    </h3>
                    <p className="mt-1 max-w-3xl text-base leading-relaxed text-ink-muted">
                      {stage.description}
                    </p>
                  </div>
                </div>

                {services.length > 0 ? (
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {services.map((service) => (
                      <GovServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                ) : null}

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
      </section>

      {/* 6. Safeguarding and conduct summary */}
      <section className="container-page section-space" aria-labelledby="safeguarding-summary">
        <h2 id="safeguarding-summary" className="h2">
          Safeguarding and conduct
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
          Communities deserve volunteers they can trust. These rules apply to
          every listing on Karibu Bridge.
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <SafeguardingCard headingLevel={3} />
          <div className="card min-w-0 p-6">
            <h3 className="h3">Conduct and complaints</h3>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink">
              <li>Follow your host&apos;s hours, supervision rules and code of conduct.</li>
              <li>Non-clinical volunteers do not perform medical procedures.</li>
              <li>Report any concern to your host the same day. Ask for the complaints route before you start.</li>
            </ul>
            <Link href="/safety" className="btn-link mt-4 text-sm">
              Read the safety and conduct policy
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Downloads */}
      <section className="container-page section-space" aria-labelledby="downloads">
        <h2 id="downloads" className="h2">
          Downloads
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          Print these at home or save them to your phone. You can also tick the
          interactive checklist in this browser.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((item) => (
            <a
              key={item.href}
              href={item.href}
              download
              className="card card-hover flex h-full min-w-0 flex-col gap-3 p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <item.Icon
                className="h-6 w-6 shrink-0 text-primary"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="h3 [overflow-wrap:anywhere]">{item.title}</h3>
              <p className="flex-1 text-base leading-relaxed text-ink-muted">
                {item.body}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary-dark">
                <Download
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Download PDF
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Want the full packing list and tracker on one page?{" "}
          <Link href="/requirements/checklist" className="btn-link text-sm">
            Open the printable checklist
          </Link>
        </p>
      </section>

      {/* 8. Help */}
      <section className="container-page section-space" aria-labelledby="requirements-help">
        <div className="card max-w-4xl p-6 sm:p-8">
          <h2 id="requirements-help" className="h2">
            Not sure? Ask us.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            Tell us your nationality, your activity and how long you plan to
            stay. We will help you find the right official page and the host
            documents to gather. We cannot decide your immigration status.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            {siteHasEmail ? (
              <a href={`mailto:${site.email}`} className="btn-primary">
                <Mail
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Email your question
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-base font-medium text-ink">
                <Mail
                  className="h-4 w-4 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Email: {site.email}
              </span>
            )}
            {hasWhatsApp && whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                WhatsApp us
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-base font-medium text-ink">
                <MessageCircle
                  className="h-4 w-4 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                WhatsApp: {site.whatsapp}
              </span>
            )}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            We aim to reply within {site.responseTime}.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {guidanceDisclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
