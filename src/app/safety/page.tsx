import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { HostVerificationCard } from "@/components/ui/host-verification-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { WarningCallout } from "@/components/ui/warning-callout";
import { govReview, guidanceDisclaimer } from "@/content/government-services";
import { site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "Safety, conduct and complaints",
  description:
    "How Karibu Bridge checks hosts, the rules volunteers follow, emergency contact placeholders and the complaints route.",
};

const conductRules = [
  "Follow your host's hours, supervision rules and code of conduct.",
  "Never be alone with a child. Stay with staff or another adult at all times.",
  "Non-clinical volunteers do not perform medical procedures. Clinical work needs Kenyan approval or registration and a named supervisor.",
  "Do not promise money, gifts or ongoing support to a child or family. Ask your host how to handle offers.",
  "Report any concern or allegation to your host's safeguarding lead the same day.",
  "Keep your passport, insurance and host contact details in a safe place.",
];

const verificationRows = [
  {
    id: "registration",
    label: "Registration document",
    checkedAt: "2026-12-18",
    note: "Certificate of registration or incorporation.",
  },
  {
    id: "licences",
    label: "Licences or approvals",
    checkedAt: null,
    note: "Sector licence or approval to operate.",
  },
  {
    id: "child-protection",
    label: "Child-protection policy",
    checkedAt: null,
    note: "Policy, reporting route and safeguarding lead.",
  },
  {
    id: "site-visit",
    label: "Site visit",
    checkedAt: null,
    note: "Visit by a Karibu Bridge reviewer.",
  },
  {
    id: "referees",
    label: "Referees",
    checkedAt: null,
    note: "Two independent referees contacted.",
  },
];

const complaintSteps = [
  {
    title: "Tell your host's safeguarding lead",
    body: "Raise the concern with your named supervisor or the host's safeguarding lead the same day. Ask for the host's written complaints route on day one.",
  },
  {
    title: "Contact Karibu Bridge",
    body: "If the host does not resolve it, or you do not feel safe raising it there, contact Karibu Bridge. Keep a written record of what happened and who you told.",
  },
  {
    title: "Use local authorities if someone is at risk",
    body: "If a child or adult is in immediate danger, contact local emergency services or the police. We do not publish emergency numbers until we confirm them from an official source.",
  },
];

export default function SafetyPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <header className="max-w-4xl">
        <h1 className="h1">Safety, conduct and complaints.</h1>
        <p className="lede mt-4">
          How we check hosts, what we expect from volunteers and how to raise a
          concern. Sample data on this page is clearly labelled.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="text-[13px] text-ink-muted">
            {guidanceDisclaimer}
          </span>
        </div>
      </header>

      <section
        id="safeguarding"
        className="section-space max-w-4xl scroll-mt-28"
        aria-label="Safeguarding"
      >
        <SafeguardingCard headingLevel={2} />
        <div className="mt-5 card p-6">
          <h2 className="font-heading text-2xl font-semibold text-ink">
            Reporting and duty of care
          </h2>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-ink">
            <li>
              A police check is not a guarantee of safety. All adults share the
              duty to report concerns.
            </li>
            <li>
              Never be alone with a child. Stay with staff or another adult.
            </li>
            <li>
              No very short child-facing placements. Minimum stays and age rules
              are set by the host.
            </li>
            <li>
              Ask for the host&apos;s safeguarding lead and reporting form before
              your first shift.
            </li>
          </ul>
        </div>
      </section>

      <section
        className="section-space max-w-4xl"
        aria-labelledby="verification-example-heading"
      >
        <h2 id="verification-example-heading" className="h2">
          Host verification example
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
          This card shows the checks behind host verification. It uses sample
          data and is not a real host. A host shows a verified badge only when
          every required row is complete and a verification date is recorded.
        </p>
        <HostVerificationCard
          rows={verificationRows}
          isSample
          verifiedAt={null}
          className="mt-5"
        />
      </section>

      <section
        id="conduct"
        className="section-space max-w-4xl scroll-mt-28"
        aria-labelledby="conduct-heading"
      >
        <h2 id="conduct-heading" className="h2">
          Volunteer code of conduct
        </h2>
        <div className="mt-5 card p-6">
          <ul className="space-y-3">
            {conductRules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
              >
                <ShieldCheck
                  className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{rule}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Your host will ask you to sign its code of conduct and child
            protection declaration where they apply.
          </p>
        </div>
      </section>

      <section
        id="emergency"
        className="section-space max-w-4xl scroll-mt-28"
        aria-labelledby="emergency-heading"
      >
        <h2 id="emergency-heading" className="h2">
          Emergency contact
        </h2>
        <WarningCallout
          tone="caution"
          title="Save these before you travel"
          headingLevel={3}
          className="mt-5"
        >
          <p>
            We do not publish emergency numbers until we confirm them from an
            official source. Save your own contacts before you fly:
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Your embassy or high commission in Kenya.</li>
            <li>Your travel and medical insurance emergency line.</li>
            <li>Your host&apos;s emergency contact and safeguarding lead.</li>
            <li>
              Kenyan emergency numbers:{" "}
              <span className="font-semibold">
                [to be confirmed from an official source]
              </span>
              .
            </li>
            <li>
              National child helpline:{" "}
              <span className="font-semibold">
                [to be confirmed from an official source]
              </span>
              .
            </li>
          </ul>
        </WarningCallout>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          For general consular and travel help, see the{" "}
          <Link
            href="/requirements/government-services#mfa"
            className="font-semibold text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Ministry of Foreign and Diaspora Affairs card
          </Link>{" "}
          in our government services directory.
        </p>
      </section>

      <section
        id="complaints"
        className="section-space max-w-4xl scroll-mt-28"
        aria-labelledby="complaints-heading"
      >
        <h2 id="complaints-heading" className="h2">
          Complaints route
        </h2>
        <ol className="mt-5 space-y-4">
          {complaintSteps.map((step, index) => (
            <li key={step.title} className="card flex items-start gap-4 p-6">
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-dark text-sm font-semibold text-white"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-[20px] font-semibold leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-ink-muted">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 card p-6">
          <h3 className="h3">Contact Karibu Bridge about a concern</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            Email {site.email} with what happened, who you told and what you
            need. We aim to reply within {site.responseTime}.
          </p>
          {siteHasEmail ? (
            <a
              href={`mailto:${site.email}?subject=Safety%20concern`}
              className="btn-primary mt-4"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Email a safety concern
            </a>
          ) : null}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/requirements" className="btn-primary">
          Check the requirements
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <Link href="/placements" className="btn-link">
          Browse placements
        </Link>
      </div>
    </div>
  );
}
