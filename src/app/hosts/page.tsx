import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";
import { HostVerificationCard } from "@/components/ui/host-verification-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { govReview, guidanceDisclaimer } from "@/content/government-services";
import { site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "For hosts",
  description:
    "Host a volunteer with Karibu Bridge: benefits, requirements, verification steps and how to register your organisation.",
};

const benefits = [
  {
    title: "A clear listing",
    body: "We describe your role, hours and requirements in plain words. You check the wording before it goes live.",
  },
  {
    title: "Document checks that help you",
    body: "We help volunteers collect the documents you ask for, including police clearance and insurance where they apply.",
  },
  {
    title: "One point of contact",
    body: "You tell us what you need. We answer volunteer questions about dates, documents and arrival before they reach you.",
  },
];

const requirements = [
  "Your organisation is registered in Kenya and can show its registration document.",
  "You have a named supervisor for every volunteer and a clear role description.",
  "You have a child-protection policy and a named safeguarding lead if children take part.",
  "You can show the licences or approvals your work needs.",
  "You agree to a site visit, referee checks and a review before your listing goes live.",
  "You confirm accommodation, hours and costs in writing before a volunteer travels.",
];

const steps = [
  {
    title: "Talk to us",
    body: "Tell us about your organisation, the role and the kind of volunteer you need. We explain what we can and cannot list.",
  },
  {
    title: "Share your documents",
    body: "Send your registration document, licences, child-protection policy and named supervisor details. We tell you what is missing.",
  },
  {
    title: "Site visit and checks",
    body: "We visit or speak with your team, contact referees and record the date of each check on your verification card.",
  },
  {
    title: "Listing goes live",
    body: "Your listing shows a verified badge only when every required check is complete and a date is recorded. Until then it stays a labelled sample.",
  },
];

const sampleRows = [
  { id: "registration", label: "Registration document", checkedAt: null },
  { id: "licences", label: "Licences or approvals", checkedAt: null },
  { id: "policy", label: "Child-protection policy", checkedAt: null },
  { id: "site-visit", label: "Site visit", checkedAt: null },
  { id: "referees", label: "Referees", checkedAt: null },
];

export default function HostsPage() {
  const registerHref = siteHasEmail
    ? `mailto:${site.email}?subject=Host%20registration`
    : "#register";

  return (
    <div className="container-page pb-8 pt-12">
      <header className="max-w-4xl">
        <h1 className="h1">Host a volunteer with Karibu Bridge.</h1>
        <p className="lede mt-4">
          We connect registered Kenyan schools, clinics, churches, community
          organisations and children&apos;s services with volunteers who have
          the right documents and realistic expectations.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <a href="#register" className="btn-primary mt-2 sm:mt-0">
            Register a host
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </header>

      <section className="section-space" aria-labelledby="host-benefits">
        <h2 id="host-benefits" className="h2">
          What hosting involves
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="card flex h-full flex-col p-6">
              <h3 className="h3">{benefit.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {benefit.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space" aria-labelledby="host-requirements">
        <h2 id="host-requirements" className="h2">
          Requirements for hosts
        </h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="card min-w-0 p-6">
            <ul className="space-y-3">
              {requirements.map((item) => (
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
              {guidanceDisclaimer} Requirements for children&apos;s
              institutions are changing. Confirm the current position with the
              National Council for Children&apos;s Services.
            </p>
          </div>
          <HostVerificationCard
            rows={sampleRows}
            isSample
            verifiedAt={null}
            title="What we check"
          />
        </div>
      </section>

      <section className="section-space max-w-4xl" aria-labelledby="host-steps">
        <h2 id="host-steps" className="h2">
          How registration works
        </h2>
        <ol className="mt-6 space-y-4">
          {steps.map((step, index) => (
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
      </section>

      <section
        id="register"
        className="section-space max-w-4xl scroll-mt-28"
        aria-labelledby="host-register"
      >
        <div className="card p-6 sm:p-8">
          <h2 id="host-register" className="h2">
            Register your organisation
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            Email {site.email} with your organisation name, registration number,
            town and the role you want to host. We aim to reply within{" "}
            {site.responseTime}. Registration is not open as an online form yet.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={registerHref} className="btn-primary">
              <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Register a host
            </a>
            <Link href="/partners" className="btn-link">
              Stay or tour partner? Read this page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
