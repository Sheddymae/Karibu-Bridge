import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  ListChecks,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { PhotoPlaceholder } from "@/components/photo-placeholder";
import { VerificationBadge } from "@/components/verification-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { FeeBreakdownCard } from "@/components/ui/fee-breakdown-card";
import { GovServiceCard } from "@/components/ui/gov-service-card";
import { HostVerificationCard } from "@/components/ui/host-verification-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  getGovService,
  govReview,
  guidanceDisclaimer,
  type GovService,
  type GovAppliesTo,
} from "@/content/government-services";
import { categoryMap } from "@/data/categories";
import { getPlacement, isVerified, placements } from "@/data/placements";
import { site } from "@/data/site";
import { durationLabel } from "@/lib/format";
import { categoryIcons } from "@/lib/visuals";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return placements.map((placement) => ({ slug: placement.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const placement = getPlacement(slug);
  if (!placement) return { title: "Placement not found" };
  return {
    title: placement.title,
    description: placement.summary,
  };
}

const govStepOrder = [
  "eta",
  "immigration-main",
  "internship-pass",
  "kmpdc",
  "police-clearance",
  "children-act-2022",
  "nccs",
];

const documentPattern =
  /passport|police|certificate|licen[cs]e|insurance|approval|letter|record|photo|reference|indemnity|declaration|proof|registration/i;

export default async function PlacementPage({ params }: PageProps) {
  const { slug } = await params;
  const placement = getPlacement(slug);
  if (!placement) notFound();

  const category = categoryMap[placement.category];
  const Icon = categoryIcons[placement.category];
  const checklistType = placement.clinical
    ? "medical"
    : placement.category === "children-families"
      ? "children"
      : placement.category === "teaching"
        ? "teaching"
        : placement.category === "churches-community"
          ? slug.includes("church")
            ? "church"
            : "community"
          : "student";

  const appliesTo: GovAppliesTo =
    placement.category === "medical"
      ? "medical"
      : placement.category === "children-families"
        ? "children"
        : placement.category === "teaching"
          ? "teaching"
          : placement.category === "churches-community"
            ? checklistType === "church"
              ? "church"
              : "community"
            : "student";

  const isChildrenCategory = placement.category === "children-families";
  const needsPolice = placement.requirements.some((item) =>
    /police/i.test(item),
  );
  const stepIds = new Set<string>(["eta", "immigration-main"]);
  if (appliesTo === "student") stepIds.add("internship-pass");
  if (appliesTo === "medical") stepIds.add("kmpdc");
  if (needsPolice) stepIds.add("police-clearance");
  if (isChildrenCategory) {
    stepIds.add("children-act-2022");
    stepIds.add("nccs");
  }
  const govSteps = govStepOrder
    .filter((id) => stepIds.has(id))
    .map((id) => getGovService(id))
    .filter((service): service is GovService => Boolean(service));

  const reminders: string[] = [];
  if (appliesTo === "student" || appliesTo === "medical") {
    reminders.push(
      "Ask your university or employer for a letter confirming your placement or elective. Students should ask for a letter stamped by the institution.",
    );
  }
  if (appliesTo === "medical") {
    reminders.push(
      "Arrange professional indemnity cover and a written supervision plan with your host. Non-clinical roles do not need clinical licensing, but non-clinical volunteers cannot perform medical procedures.",
    );
  }
  if (isChildrenCategory) {
    reminders.push(
      "Ask your own country for a police clearance or criminal record certificate. A Kenyan Certificate of Good Conduct is separate and is only needed if your host or Immigration asks for one.",
    );
  }
  if (
    appliesTo === "teaching" ||
    appliesTo === "community" ||
    appliesTo === "church"
  ) {
    reminders.push(
      "Ask your host for a placement letter with your role and dates. A group should also ask for a group invitation letter with a day-by-day plan.",
    );
  }

  const documentsNeeded = placement.requirements.filter((item) =>
    documentPattern.test(item),
  );

  const sampleVerificationRows = [
    {
      id: "registration",
      label: "Registration document",
      checkedAt: null,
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

  return (
    <>
      <div className="container-page pb-28 pt-8 lg:pb-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <li>
              <Link href="/placements" className="btn-link text-sm">
                Placements
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li>
              <Link
                href={`/placements?category=${placement.category}`}
                className="btn-link text-sm"
              >
                {category.name}
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-muted">
              /
            </li>
            <li
              aria-current="page"
              className="min-w-0 text-ink-muted [overflow-wrap:anywhere]"
            >
              {placement.title}
            </li>
          </ol>
        </nav>

        <header className="mt-5 max-w-4xl">
          <div className="flex flex-wrap gap-2">
            <VerificationBadge placement={placement} />
            <span className="badge-teal">{category.name}</span>
            {placement.childFacing ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[13px] font-semibold text-ink">
                <ShieldCheck
                  className="h-4 w-4 text-primary-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Safeguarding checks apply
              </span>
            ) : null}
            {placement.clinical ? (
              <span className="badge-teal">
                <Stethoscope
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Kenyan licensing may apply
              </span>
            ) : null}
          </div>
          <h1 className="h1 mt-3 pb-1">{placement.title}</h1>
          <p className="lede mt-3 max-w-3xl">{placement.summary}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {placement.town}, {placement.county}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {durationLabel(
                placement.durationMinWeeks,
                placement.durationMaxWeeks,
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users
                className="h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {placement.hostName}
            </span>
          </div>
        </header>

        {placement.childFacing ? (
          <SafeguardingCard headingLevel={2} className="mt-6 max-w-4xl" />
        ) : null}

        <div className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
          <PhotoPlaceholder Icon={Icon} className="h-56 w-full sm:h-72" />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-6">
            <section className="card p-6 sm:p-7" aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {placement.aboutHost}
              </p>
              <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                <div className="bg-surface p-4">
                  <dt className="text-[13px] font-semibold text-ink-muted">
                    Host type
                  </dt>
                  <dd className="mt-1 text-base font-medium text-ink [overflow-wrap:anywhere]">
                    {placement.hostType}
                  </dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="text-[13px] font-semibold text-ink-muted">
                    Registration
                  </dt>
                  <dd className="mt-1 text-base font-medium text-ink [overflow-wrap:anywhere]">
                    {placement.registrationNumber}
                  </dd>
                </div>
                <div className="bg-surface p-4">
                  <dt className="text-[13px] font-semibold text-ink-muted">
                    Verification
                  </dt>
                  <dd className="mt-2">
                    {isVerified(placement) ? (
                      <VerificationBadge placement={placement} />
                    ) : (
                      <span className="text-base font-medium text-ink">
                        Sample listing (not yet verified)
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="daily-work-heading">
              <h2
                id="daily-work-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                What you&apos;ll do
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {placement.dailyWork.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-line bg-background p-3.5 text-base leading-relaxed text-ink"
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

            <section className="card p-6 sm:p-7" aria-labelledby="who-heading">
              <h2
                id="who-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Who we&apos;re looking for
              </h2>
              <ul className="mt-4 space-y-2.5">
                {placement.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/requirements/checklist?type=${checklistType}`}
                className="btn-link mt-4"
              >
                <ListChecks
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Open your document checklist
              </Link>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="schedule-heading">
              <h2
                id="schedule-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Schedule
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Typical stay:{" "}
                {durationLabel(
                  placement.durationMinWeeks,
                  placement.durationMaxWeeks,
                )}
                . The host confirms your start date, hours and days before you
                arrive. This sample listing does not have a confirmed schedule
                yet.
              </p>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="included-heading">
              <h2
                id="included-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                What&apos;s included
              </h2>
              <ul className="mt-4 space-y-2.5">
                {placement.included.map((item) => (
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

            <section className="card p-6 sm:p-7" aria-labelledby="not-included-heading">
              <h2
                id="not-included-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                What&apos;s not included
              </h2>
              <ul className="mt-4 space-y-2.5">
                {placement.notIncluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-base leading-relaxed text-ink-muted"
                  >
                    <X
                      className="mt-1 h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="stay-heading">
              <h2
                id="stay-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Where you&apos;ll stay
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Stay is arranged separately with a partner guesthouse or host
                family, unless your host confirms accommodation in your
                invitation letter. The partner confirms the price before you
                pay.
              </p>
              <Link href="/accommodation" className="btn-link mt-3">
                See places to stay
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="safety-heading">
              <h2
                id="safety-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Safety and supervision
              </h2>
              <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-ink">
                {placement.childFacing ? (
                  <>
                    <li>
                      No unsupervised access to children. You work with staff or
                      another adult at all times.
                    </li>
                    <li>
                      A named on-site safeguarding lead is confirmed before your
                      first shift.
                    </li>
                  </>
                ) : null}
                {placement.clinical ? (
                  <>
                    <li>
                      Clinical work needs approval or registration from the
                      relevant Kenyan professional council. Work only under your
                      named supervisor.
                    </li>
                    <li>
                      Non-clinical volunteers do not perform medical procedures.
                    </li>
                  </>
                ) : null}
                <li>
                  Follow your host&apos;s code of conduct, hours and reporting
                  rules. Report any concern to your host the same day.
                </li>
              </ul>
            </section>

            <section className="card p-6 sm:p-7" aria-labelledby="documents-heading">
              <h2
                id="documents-heading"
                className="font-heading text-2xl font-semibold text-ink"
              >
                Documents needed
              </h2>
              {documentsNeeded.length > 0 ? (
                <ul className="mt-4 space-y-2.5">
                  {documentsNeeded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-ink"
                    >
                      <FileText
                        className="mt-1 h-4 w-4 shrink-0 text-primary-dark"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Your personal checklist lists every document, with links to the
                official pages. Requirements are sample data until the host is
                verified.
              </p>
              <Link
                href={`/requirements/checklist?type=${checklistType}`}
                className="btn-link mt-3"
              >
                Open the full checklist
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </section>

            <section
              id="government-steps"
              className="scroll-mt-28 space-y-4"
              aria-labelledby="government-steps-heading"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id="government-steps-heading"
                  className="font-heading text-2xl font-semibold text-ink"
                >
                  Government steps for this placement
                </h2>
                <LastReviewedBadge date={govReview.lastReviewed} />
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                Only the cards that apply to this placement are shown.{" "}
                {guidanceDisclaimer}
              </p>
              <div className="grid gap-5 md:grid-cols-2">
                {govSteps.map((service) => (
                  <GovServiceCard key={service.id} service={service} />
                ))}
              </div>
              <WarningCallout
                tone="info"
                title="Travel and medical insurance"
              >
                <p>
                  Arrange travel and medical insurance for your full stay. Check
                  that the policy covers volunteering in Kenya. Clinical
                  placements may also need professional indemnity.
                </p>
              </WarningCallout>
              {reminders.map((reminder) => (
                <WarningCallout
                  key={reminder}
                  tone="info"
                  title="Reminder"
                >
                  <p>{reminder}</p>
                </WarningCallout>
              ))}
              {isChildrenCategory ? (
                <WarningCallout tone="caution" title="Children's institutions are changing">
                  <p>
                    The Children Act 2022 requires existing charitable
                    children&apos;s institutions to move to family-based care by
                    2032. Confirm the current position with the National Council
                    for Children&apos;s Services before you apply.
                  </p>
                </WarningCallout>
              ) : null}
            </section>

            <EmptyState
              title="Reviews"
              body="No reviews yet. We publish reviews only after a verified placement. Sample listings have no reviews."
            />

            <p className="text-sm leading-relaxed text-ink-muted">
              {guidanceDisclaimer} Host names, registration numbers and
              requirements in this preview are sample data.
            </p>
          </div>

          <aside className="hidden space-y-5 lg:sticky lg:top-24 lg:block lg:self-start">
            <FeeBreakdownCard
              title="Price breakdown"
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
              ]}
              total="US$[X]"
              note="Amounts are placeholders until confirmed. Government fees are paid to the agency on its official site."
            />

            <div className="card p-6">
              <Link
                href={`/apply?placement=${placement.slug}`}
                className="btn-primary w-full"
              >
                Apply for this placement
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/requirements/checklist?type=${checklistType}`}
                className="btn-link mt-3 w-full justify-center"
              >
                <FileText
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Check your documents
              </Link>
              <p className="mt-3 text-center text-sm leading-relaxed text-ink-muted">
                A host usually replies within [X] working days. If accepted, you
                receive an invitation letter and next steps.
              </p>
            </div>

            <HostVerificationCard
              rows={sampleVerificationRows}
              isSample
              verifiedAt={null}
            />
          </aside>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-primary-dark">
              One-time application fee
            </p>
            <p className="font-heading text-xl font-semibold text-ink">
              US${site.applicationFeeUsd}{" "}
              <span className="font-sans text-sm font-normal text-ink-muted">
                (KES {site.applicationFeeKes})
              </span>
            </p>
          </div>
          <Link
            href={`/apply?placement=${placement.slug}`}
            className="btn-primary shrink-0"
          >
            Apply
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </>
  );
}
