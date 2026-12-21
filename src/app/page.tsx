import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Check,
  Compass,
  Heart,
  MessageCircle,
  Route,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { HostVerificationCard } from "@/components/ui/host-verification-card";
import { RevealCard } from "@/components/ui/reveal-card";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { WarningCallout } from "@/components/ui/warning-callout";
import { FeeBreakdownCard } from "@/components/ui/fee-breakdown-card";
import { categoryGuidance } from "@/content/categoryGuidance";
import { activeCommitments } from "@/content/homepage";
import { faqItems } from "@/content/faq";
import { categories } from "@/data/categories";
import { regions } from "@/data/placements";
import { legalDisclaimer, site } from "@/data/site";
import {
  getGovService,
  type GovService,
  scamWarningText,
} from "@/content/government-services";
import { categoryIcons } from "@/lib/visuals";
import { isConfirmed } from "@/data/site";

const durations = [
  { value: "short", label: "Up to 2 weeks" },
  { value: "mid", label: "3-4 weeks" },
  { value: "long", label: "5+ weeks" },
];

const steps = [
  {
    title: "Choose a placement",
    summary:
      "Browse placements by category, region and duration. Read about the host, the daily work and the requirements.",
    revealText:
      "Each listing shows the host type, the role and the requirements. Sample listings are marked as sample listings.",
  },
  {
    title: "Apply on Karibu Bridge",
    summary:
      "Tell us about you, pick your dates and declare your documents. Pay the one-time application fee.",
    revealText:
      "You pay one application fee and the partner's price. We show the full amount and what it covers before you pay.",
  },
  {
    title: "Host review and invitation letter",
    summary: "The host checks your file and decides.",
    revealText:
      "If accepted, you get an invitation letter and your document checklist. The host replies directly. We show the expected reply time on each listing once hosts confirm it.",
  },
  {
    title: "Travel with support",
    summary:
      "Meet your host on arrival, join the orientation, and add a stay or safari break between placements.",
    revealText:
      "Keep printed copies of your documents. Check in with your host on day one. Follow the safeguarding rules and report any concern the same day.",
  },
];

export default function HomePage() {
  const previewServices = [
    getGovService("eta"),
    getGovService("passes-info-pack"),
    getGovService("police-clearance"),
  ].filter((service): service is GovService => Boolean(service));

  const donateUrl = process.env.NEXT_PUBLIC_DONATE_URL?.trim();
  const hasDonate = Boolean(donateUrl);

  const hasEmail = isConfirmed(site.email);
  const hasWhatsApp = isConfirmed(site.whatsapp);
  const hasOffice = isConfirmed(site.officeLocation);
  const hasHours = isConfirmed(site.responseTime);
  const hasLegalName = isConfirmed(site.legalName);
  const hasCompanyNumber = isConfirmed(site.companyNumber);

  const hostRows = [
    { id: "registration", label: "Host registration document checked", checkedAt: null },
    { id: "site-visit", label: "Site visit completed", checkedAt: null },
    { id: "safeguarding", label: "Safeguarding policy on file", checkedAt: null },
    { id: "references", label: "References checked", checkedAt: null },
  ];

  const feeConfirmed = false;

  return (
    <>
      {/* Hero */}
      <section className="bg-background">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-12 lg:py-20">
          <div>
            <h1 className="h1">Volunteer in Kenya. Travel with purpose.</h1>
            <p className="lede mt-5 max-w-xl">
              Karibu means welcome. Karibu Bridge helps international volunteers
              find placements with registered Kenyan hosts, check the documents
              they need and plan their stay.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/placements" className="btn-primary">
                Find a placement
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link href="/requirements" className="btn-secondary">
                Check your documents
              </Link>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted">
              {legalDisclaimer}
            </p>
          </div>

          <form
            method="get"
            action="/placements"
            className="card flex min-w-0 flex-col p-5 sm:p-6 lg:h-full"
            aria-labelledby="home-search-heading"
          >
            <h2
              id="home-search-heading"
              className="font-heading text-[22px] font-semibold leading-snug text-ink"
            >
              Find a placement
            </h2>
            <div className="mt-4 grid gap-4">
              <div>
                <label htmlFor="home-where" className="label">
                  Where
                </label>
                <select
                  id="home-where"
                  name="region"
                  className="field"
                  defaultValue=""
                >
                  <option value="">Anywhere in Kenya</option>
                  {regions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="home-what" className="label">
                  What
                </label>
                <select
                  id="home-what"
                  name="category"
                  className="field"
                  defaultValue=""
                >
                  <option value="">Any activity</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="home-when" className="label">
                  When
                </label>
                <select
                  id="home-when"
                  name="duration"
                  className="field"
                  defaultValue=""
                >
                  <option value="">Any length of stay</option>
                  {durations.map((duration) => (
                    <option key={duration.value} value={duration.value}>
                      {duration.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn-primary mt-5 w-full">
              Find a placement
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
              Current listings are sample data. Sample hosts are marked as
              sample listings.
            </p>
          </form>
        </div>
      </section>

      {/* Commitments */}
      {activeCommitments.length > 0 ? (
        <section
          className="border-y border-line bg-surface"
          aria-label="Our commitments"
        >
          <div className="container-page py-10 lg:py-12">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {activeCommitments.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id} className="flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-base font-medium leading-snug text-ink">
                      {item.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* What do you want to do? */}
      <section
        className="bg-background"
        aria-labelledby="home-categories"
      >
        <div className="container-page section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="home-categories" className="h2">
                What do you want to do?
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
                Pick a volunteer area, or use the requirements hub to check the
                rules for your pathway first.
              </p>
            </div>
            <Link href="/placements" className="btn-link">
              See all placements
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = categoryIcons[category.id];
              return (
                <RevealCard
                  key={category.id}
                  cardId={`home-category-${category.id}`}
                  icon={<Icon strokeWidth={1.5} aria-hidden="true" />}
                  title={category.name}
                  summary={category.blurb}
                  href={`/placements?category=${category.id}`}
                  linkLabel="See placements"
                  revealItems={categoryGuidance[category.id]}
                />
              );
            })}
            <RevealCard
              cardId="home-category-not-sure"
              icon={<Route strokeWidth={1.5} aria-hidden="true" />}
              title="Not sure? Find your pathway"
              summary="Use the pathway finder if you are not sure which requirements apply."
              href="/requirements#pathway-finder"
              linkLabel="Find your pathway"
              linkVariant="outline"
              variant="outline"
              revealText="Choose your volunteer area. We show the documents and government steps that fit you."
            />
          </div>
        </div>
      </section>

      {/* How it works (mist band) */}
      <section className="bg-primary-light">
        <div className="container-page section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="how-it-works-heading" className="h2">
              How it works
            </h2>
            <Link href="/requirements/checklist" className="btn-link">
              See the document checklists
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {steps.map((step, index) => (
              <RevealCard
                key={step.title}
                cardId={`home-step-${index + 1}`}
                eyebrow={
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface text-sm font-semibold text-primary-dark">
                    {index + 1}
                  </span>
                }
                title={step.title}
                summary={step.summary}
                href="/requirements/checklist"
                linkLabel="See the document checklists"
                revealText={step.revealText}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How we keep placements safe (white) */}
      <section className="bg-background">
        <div className="container-page section-space">
          <h2 id="home-safeguarding" className="h2">
            How we keep placements safe
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            Communities deserve volunteers they can trust. Volunteers deserve to
            know what is expected of them. These rules apply to every listing on
            Karibu Bridge.
          </p>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <HostVerificationCard
              rows={hostRows}
              isSample
              title="Host verification"
            />
            <SafeguardingCard headingLevel={3} />
          </div>
          <div className="mt-6">
            <Link href="/safety" className="btn-secondary">
              Read the safety policy
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Official requirements (warm white) */}
      <section className="bg-background">
        <div className="container-page section-space">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="official-preview" className="h2">
                Official requirements
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
                Three steps most volunteers meet. Each card links to an official
                government site. Rules and fees are set by the agency.
              </p>
            </div>
            <Link href="/requirements" className="btn-link">
              Open the requirements hub
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-6">
            <WarningCallout
              tone="info"
              title="Scam warning"
              icon={ShieldAlert}
              headingLevel={3}
            >
              <p>{scamWarningText}</p>
            </WarningCallout>
          </div>

          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {previewServices.map((service) => (
              <RevealCard
                key={service.id}
                cardId={`home-gov-${service.id}`}
                icon={<ShieldCheck strokeWidth={1.5} aria-hidden="true" />}
                title={service.title}
                summary={service.whoNeedsIt}
                href={service.officialUrl}
                linkLabel="Go to official site"
                external
                revealItems={service.beforeYouApply.slice(0, 3)}
                meta={`Last checked: ${service.lastChecked}`}
              />
            ))}
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">
            {legalDisclaimer}
          </p>
        </div>
      </section>

      {/* What you pay and where it goes (white) */}
      <section className="bg-surface">
        <div className="container-page section-space">
          <h2 id="home-fees" className="h2">
            What you pay and where it goes
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            You pay a one-time application fee to Karibu Bridge and the
            partner&apos;s price to the partner. We show the full amount and
            what it covers before you pay. Online payment is not live yet.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            {feeConfirmed ? (
              <FeeBreakdownCard
                title="Fee breakdown"
                headingLevel={2}
                rows={[]}
                total="US$[X]"
              />
            ) : (
              <div className="card min-w-0 p-6">
                <h3 className="h3">Fees are shown before you pay</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Amounts are placeholders until the founder confirms them. No
                  fee is charged until you see the full breakdown.
                </p>
                <Link href="/fees" className="btn-link mt-4">
                  See fees and refunds
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}

            <section className="card min-w-0 p-6" aria-labelledby="not-done-heading">
              <h2
                id="not-done-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                What we never do
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  "We do not charge for government forms. Pay government fees only on the official government site.",
                  "We do not promise a visa, pass, permit, licence or approval. Immigration and professional councils decide.",
                  "We do not ask for passport details outside your secure application.",
                  "We do not describe a sample host as verified.",
                  "We do not take payment before you see the full breakdown.",
                  "We do not give legal advice.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-ink-muted"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>

      {/* Stay and tours (warm white) */}
      <section className="bg-background">
        <div className="container-page section-space">
          <h2 id="stay-tours" className="h2">
            Stay and tours
          </h2>
          <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6">
            <RevealCard
              cardId="home-stay"
              header={
                <BedDouble className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
              }
              title="Stay with local partners"
              summary="Partner guesthouses and host families near your placement. Simple rooms, local hosts and prices confirmed by the partner before you pay."
              href="/accommodation"
              linkLabel="See places to stay"
              revealItems={[
                "Partner guesthouses and host families near your placement.",
                "Simple rooms and local hosts.",
                "The partner confirms the full price before you pay.",
              ]}
            />
            <RevealCard
              cardId="home-tour"
              header={
                <Compass className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
              }
              title="Add a safari or coast break"
              summary="Between placements, see Tsavo, Amboseli, the Maasai Mara or the coast with local tour partners. Every price is shown as a full breakdown before you book."
              href="/tours"
              linkLabel="See tour add-ons"
              revealItems={[
                "Between placements, see Tsavo, Amboseli, the Maasai Mara or the coast.",
                "Run by local tour partners.",
                "The partner confirms the price before you pay.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Who runs Karibu Bridge (mist) */}
      {(hasLegalName || hasCompanyNumber || hasEmail || hasWhatsApp || hasOffice) ? (
        <section className="bg-primary-light">
          <div className="container-page section-space">
            <h2 id="home-who" className="h2">
              Who runs Karibu Bridge
            </h2>
            <div className="mt-6 card max-w-2xl p-6">
              <ul className="space-y-2.5 text-base leading-relaxed text-ink">
                {hasLegalName ? (
                  <li>
                    <span className="font-semibold">Registered name: </span>
                    {site.legalName}
                  </li>
                ) : null}
                {hasCompanyNumber ? (
                  <li>
                    <span className="font-semibold">Company number: </span>
                    {site.companyNumber}
                  </li>
                ) : null}
                {hasEmail ? (
                  <li>
                    <span className="font-semibold">Email: </span>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-primary-dark underline underline-offset-4"
                    >
                      {site.email}
                    </a>
                  </li>
                ) : null}
                {hasWhatsApp ? (
                  <li>
                    <span className="font-semibold">WhatsApp: </span>
                    {site.whatsapp}
                  </li>
                ) : null}
                {hasOffice ? (
                  <li>
                    <span className="font-semibold">Office: </span>
                    {site.officeLocation}
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* Common questions (white) */}
      <section className="bg-background">
        <div className="container-page section-space">
          <h2 id="home-faq" className="h2">
            Common questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.id}
                className="card group min-w-0 p-5"
              >
                <summary className="cursor-pointer list-none font-heading text-[18px] font-semibold leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/faq" className="btn-link">
              Read all questions
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Questions? Ask us (warm white) */}
      <section className="bg-background">
        <div className="container-page section-space">
          <h2 id="home-help" className="h2">
            Questions? Ask us
          </h2>
          <div className="mt-6 card max-w-2xl p-6">
            <ul className="space-y-2.5 text-base leading-relaxed text-ink">
              {hasWhatsApp ? (
                <li className="flex items-start gap-2.5">
                  <MessageCircle
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {site.whatsapp}</span>
                </li>
              ) : null}
              {hasEmail ? (
                <li className="flex items-start gap-2.5">
                  <Heart
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${site.email}`}
                    className="text-primary-dark underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                </li>
              ) : null}
              {hasHours ? (
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Reply time: {site.responseTime}</span>
                </li>
              ) : null}
              {!hasWhatsApp && !hasEmail && !hasHours ? (
                <li className="text-ink-muted">
                  Contact details are confirmed before launch.
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </section>

      {/* Donate strip (white) */}
      <section className="bg-surface">
        <div className="container-page section-space">
          <div className="card flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="home-donate" className="h2">
                Support Karibu Bridge
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Support Karibu Bridge with a single gift. One-time donations only.
              </p>
              {!hasDonate ? (
                <p className="mt-2 text-sm font-semibold text-primary-dark">
                  Online giving is coming soon.
                </p>
              ) : null}
            </div>
            {hasDonate ? (
              <a href={donateUrl} className="btn-primary shrink-0">
                <Heart className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Donate
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* Final CTA (teal band) */}
      <section className="bg-primary">
        <div className="container-page section-space">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
                Start your application.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white sm:text-lg">
                Browse placements, check the documents for your volunteer type,
                then apply.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/placements" className="btn-primary">
                Find a placement
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link href="/requirements/checklist" className="btn-link-light text-base">
                Check your documents
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
