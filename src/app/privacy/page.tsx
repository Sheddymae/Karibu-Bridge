import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";
import { GovServiceCard } from "@/components/ui/gov-service-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  getGovService,
  govReview,
  guidanceDisclaimer,
  type GovService,
} from "@/content/government-services";
import { siteHasEmail, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy and data",
  description:
    "How Karibu Bridge handles personal data, passport details and certificates under the Data Protection Act, 2019, and how to contact the ODPC.",
};

const collected = [
  "In this preview, checklist ticks, saved applications and your trip list stay in your browser. They are not sent to a server.",
  "When the live application opens, we will collect the details you enter: name, contact details, date of birth, country, occupation, emergency contact and motivation.",
  "If your placement asks for documents, we will ask for the documents you choose to upload, such as a passport copy, police clearance, certificates, insurance or references.",
  "If you email or message us, we receive the contact details and content of your message.",
];

const rights = [
  "Ask what personal data we hold about you and get a copy.",
  "Ask us to correct data that is wrong or incomplete.",
  "Ask us to delete data when we no longer need it or when the law allows.",
  "Object to how we use your data, or withdraw consent where we rely on consent.",
  "Complain to the Office of the Data Protection Commissioner.",
];

export default function PrivacyPage() {
  const odpc = getGovService("odpc") as GovService | undefined;

  return (
    <div className="container-page pb-8 pt-12">
      <header className="max-w-4xl">
        <h1 className="h1">Privacy and your documents.</h1>
        <p className="lede mt-4">
          Karibu Bridge handles personal data with care. This page explains what
          we collect, why we collect it and your rights under the Data
          Protection Act, 2019.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="text-[13px] text-ink-muted">
            {guidanceDisclaimer}
          </span>
        </div>
      </header>

      <WarningCallout
        tone="caution"
        title="Data protection registration is not confirmed yet"
        headingLevel={2}
        className="mt-6 max-w-4xl"
      >
        <p>
          Registering Karibu Bridge with the Office of the Data Protection
          Commissioner is a company task. Registration status:{" "}
          <span className="font-semibold">[ODPC registration status]</span>. We
          will update this page when it is complete. Do not send passport or
          certificate details by email; wait for the secure application.
        </p>
      </WarningCallout>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section className="card min-w-0 p-6" aria-labelledby="privacy-collect-heading">
          <h2
            id="privacy-collect-heading"
            className="font-heading text-2xl font-semibold text-ink"
          >
            What we collect
          </h2>
          <ul className="mt-4 space-y-3">
            {collected.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card min-w-0 p-6" aria-labelledby="privacy-use-heading">
          <h2
            id="privacy-use-heading"
            className="font-heading text-2xl font-semibold text-ink"
          >
            How we use it
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink">
            <li>To review your application and share the file with the host you choose.</li>
            <li>To check that the documents a host asks for are present.</li>
            <li>To reply to your questions and send you updates about your application.</li>
            <li>To meet our legal duties, including data protection and safeguarding.</li>
          </ul>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            We do not sell your personal data. We do not ask for passport
            details outside your secure application.
          </p>
        </section>

        <section className="card min-w-0 p-6" aria-labelledby="privacy-protect-heading">
          <h2
            id="privacy-protect-heading"
            className="font-heading text-2xl font-semibold text-ink"
          >
            How we protect it
          </h2>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink">
            <li>Karibu Bridge must protect passport and certificate data and register with the Data Commissioner.</li>
            <li>Access to application files will be limited to people who need it for review.</li>
            <li>We keep personal data only as long as we need it, or as the law requires.</li>
            <li>This preview keeps your data in your browser only. Clearing your browser data removes it.</li>
          </ul>
        </section>

        <section className="card min-w-0 p-6" aria-labelledby="privacy-rights-heading">
          <h2
            id="privacy-rights-heading"
            className="font-heading text-2xl font-semibold text-ink"
          >
            Your rights
          </h2>
          <ul className="mt-4 space-y-3">
            {rights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            To use a right, email {site.email}. We aim to reply within{" "}
            {site.responseTime}.
          </p>
          {siteHasEmail ? (
            <a
              href={`mailto:${site.email}?subject=Privacy%20request`}
              className="btn-primary mt-4"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Email a privacy request
            </a>
          ) : null}
        </section>
      </div>

      {odpc ? (
        <section className="section-space max-w-4xl" aria-labelledby="odpc-heading">
          <h2 id="odpc-heading" className="h2">
            The Data Commissioner
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            The Office of the Data Protection Commissioner is the official
            regulator for personal data in Kenya. Use its site to check the
            law, your rights and how to complain.
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <GovServiceCard service={odpc} />
          </div>
        </section>
      ) : null}

      <section className="section-space max-w-4xl" aria-labelledby="privacy-law-heading">
        <h2 id="privacy-law-heading" className="h2">
          The law
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          The Data Protection Act, 2019 and the Registration of Data Controllers
          and Data Processors Regulations, 2021 set the rules for personal data
          in Kenya. Read our{" "}
          <Link href="/requirements/laws" className="font-semibold text-primary-dark underline underline-offset-4">
            plain-language law summary
          </Link>{" "}
          and the official text on Kenya Law.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/requirements" className="btn-primary">
            Laws in plain language
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link href="/requirements" className="btn-link">
            Requirements hub
          </Link>
        </div>
      </section>
    </div>
  );
}
