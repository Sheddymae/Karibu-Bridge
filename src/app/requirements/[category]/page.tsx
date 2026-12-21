import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ChecklistCard } from "@/components/ui/checklist-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { SafeguardingCard } from "@/components/ui/safeguarding-card";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  getGovServicesFor,
  govReview,
  guidanceDisclaimer,
} from "@/content/government-services";
import {
  getRequirementCategory,
  isRequirementCategoryId,
  requirementCategories,
} from "@/content/requirements";
import { categoryMap } from "@/data/categories";
import { site } from "@/data/site";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return requirementCategories.map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: id } = await params;
  const category = isRequirementCategoryId(id)
    ? getRequirementCategory(id)
    : null;
  if (!category) return { title: "Requirements not found" };
  return {
    title: category.headline,
    description: `${category.intro} Checklist, official links and safeguarding notes. Guidance, not legal advice.`,
  };
}

export default async function RequirementCategoryPage({ params }: PageProps) {
  const { category: id } = await params;
  if (!isRequirementCategoryId(id)) notFound();
  const category = getRequirementCategory(id);
  const services = getGovServicesFor(category.appliesTo);
  const placementCategory = categoryMap[category.placementCategory];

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
        <p className="text-sm font-semibold text-primary-dark">
          {category.name}
        </p>
        <h1 className="h1 mt-1 pb-1">{category.headline}</h1>
        <p className="lede mt-3">{category.intro}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LastReviewedBadge date={govReview.lastReviewed} />
          <span className="text-[13px] text-ink-muted">
            Checked by {govReview.checkedBy}
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {guidanceDisclaimer}
        </p>
      </header>

      {category.safeguarding ? (
        <SafeguardingCard className="mt-6 max-w-4xl" headingLevel={2} />
      ) : null}

      {category.unverifiedNote ? (
        <WarningCallout
          tone="caution"
          title="Not confirmed yet"
          headingLevel={2}
          className="mt-6 max-w-4xl"
        >
          <p>{category.unverifiedNote}</p>
        </WarningCallout>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <ChecklistCard category={category} headingLevel={2} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <section className="card p-6" aria-labelledby="official-pages-heading">
            <h2
              id="official-pages-heading"
              className="font-heading text-[20px] font-semibold leading-snug text-ink"
            >
              Official pages for this route
            </h2>
            <ul className="mt-3 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/requirements/government-services#${service.id}`}
                    className="group flex items-start justify-between gap-2 rounded-lg text-sm font-medium text-primary-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {service.title}
                    </span>
                    <ExternalLink
                      className="mt-0.5 h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/requirements/government-services"
              className="btn-link mt-3 text-sm"
            >
              All official government links
            </Link>
          </section>

          <section className="card p-6" aria-labelledby="next-steps-heading">
            <h2
              id="next-steps-heading"
              className="font-heading text-[20px] font-semibold leading-snug text-ink"
            >
              Next steps
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href={`/placements?category=${category.placementCategory}`}
                className="btn-primary w-full"
              >
                See {placementCategory.name.toLowerCase()} placements
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
              <Link href="/requirements/laws" className="btn-secondary w-full">
                Read the law in plain language
              </Link>
              <Link
                href="/requirements/checklist"
                className="btn-link justify-center text-sm"
              >
                Open the printable checklist
              </Link>
            </div>
          </section>

          <section className="card p-6" aria-labelledby="category-help-heading">
            <h2
              id="category-help-heading"
              className="font-heading text-[20px] font-semibold leading-snug text-ink"
            >
              Not sure? Ask us.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Email {site.email} with your nationality, activity and length of
              stay. We aim to reply within {site.responseTime}.
            </p>
            <Link href="/requirements#requirements-help" className="btn-link mt-2 text-sm">
              How we can help
            </Link>
          </section>
        </aside>
      </div>

      <section className="section-space" aria-labelledby="other-pathways-heading">
        <h2 id="other-pathways-heading" className="h2">
          Other volunteer pathways
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {requirementCategories
            .filter((item) => item.id !== category.id)
            .map((item) => (
              <li key={item.id}>
                <Link
                  href={`/requirements/${item.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {item.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
