import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail } from "lucide-react";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { WarningCallout } from "@/components/ui/warning-callout";
import { govReview, guidanceDisclaimer } from "@/content/government-services";
import { site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "For stay and tour partners",
  description:
    "Partner with Karibu Bridge as a guesthouse, host family or tour operator. Benefits, requirements, steps and registration.",
};

const stayBenefits = [
  "Your room or homestay is shown with honest photos only after you approve them.",
  "Volunteers see the price and what it covers before they book.",
  "We ask volunteers to respect your house rules and minimum stay.",
];

const stayRequirements = [
  "You can show your business registration or host-family registration.",
  "You confirm the full price per night or week and what it includes in writing.",
  "You have a safe, clean room with the amenities you list on the card.",
  "You agree to a site visit or video walk-through before your listing goes live.",
];

const tourBenefits = [
  "Your trip is listed with a full price breakdown and what is included.",
  "Volunteers can add your break to their trip plan before they contact you.",
  "We show the operator name and licence number only after we confirm them.",
];

const tourRequirements = [
  "You are a licensed tour operator and can show your licence number.",
  "You give a full price breakdown: fees, vehicle, guide, accommodation and meals.",
  "You confirm what is included, the start point and the pickup plan in writing.",
  "You agree to a check before your tour is listed as a partner trip.",
];

const steps = [
  {
    title: "Talk to us",
    body: "Tell us what you offer, where you are and the price basis. We explain what a partner card shows.",
  },
  {
    title: "Share your documents",
    body: "Send your registration and any licence, your price breakdown and your cancellation terms.",
  },
  {
    title: "Check and visit",
    body: "We check your documents and visit or take a video walk-through. We record the date of each check.",
  },
  {
    title: "Go live",
    body: "Your card appears with sample data clearly labelled until every check is complete. Real photos and prices go live only after you approve them.",
  },
];

export default function PartnersPage() {
  const registerHref = siteHasEmail
    ? `mailto:${site.email}?subject=Partner%20registration`
    : "#register";

  return (
    <div className="container-page pb-8 pt-12">
      <header className="max-w-4xl">
        <h1 className="h1">Partner with Karibu Bridge.</h1>
        <p className="lede mt-4">
          Guesthouses, host families and local tour operators can offer places
          to stay and safari or coast breaks to volunteers. Every card shows the
          price and what it covers before a volunteer pays.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <a href="#register" className="btn-primary mt-2 sm:mt-0">
            Register as a partner
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </header>

      <section className="section-space" aria-labelledby="stay-partners">
        <h2 id="stay-partners" className="h2">
          Stay partners
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="card p-6">
            <h3 className="h3">Benefits</h3>
            <ul className="mt-4 space-y-3">
              {stayBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="card p-6">
            <h3 className="h3">Requirements</h3>
            <ul className="mt-4 space-y-3">
              {stayRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section-space" aria-labelledby="tour-partners">
        <h2 id="tour-partners" className="h2">
          Tour partners
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="card p-6">
            <h3 className="h3">Benefits</h3>
            <ul className="mt-4 space-y-3">
              {tourBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="card p-6">
            <h3 className="h3">Requirements</h3>
            <ul className="mt-4 space-y-3">
              {tourRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-ink">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
        <WarningCallout
          tone="caution"
          title="Tour licence checks are not connected yet"
          className="mt-5 max-w-4xl"
        >
          <p>
            Our directory has not yet linked a licence check to the Tourism
            Regulatory Authority. Until then, operator names and licence numbers
            stay as placeholders on sample cards. We will add the official check
            when it is verified.
          </p>
        </WarningCallout>
      </section>

      <section className="section-space max-w-4xl" aria-labelledby="partner-steps">
        <h2 id="partner-steps" className="h2">
          How partnership works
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
        aria-labelledby="partner-register"
      >
        <div className="card p-6 sm:p-8">
          <h2 id="partner-register" className="h2">
            Register as a stay or tour partner
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            Email {site.email} with your business name, location, registration
            or licence number and the service you offer. We aim to reply within{" "}
            {site.responseTime}. Registration is not open as an online form yet.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {guidanceDisclaimer}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={registerHref} className="btn-primary">
              <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Register as a partner
            </a>
            <Link href="/hosts" className="btn-link">
              Hosting volunteers? Read the host page
            </Link>
            <Link href="/accommodation" className="btn-link">
              See stay cards
            </Link>
            <Link href="/tours" className="btn-link">
              See tour cards
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
