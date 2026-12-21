import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ListChecks } from "lucide-react";
import { ChecklistCard } from "@/components/ui/checklist-card";
import { LastReviewedBadge } from "@/components/ui/last-reviewed-badge";
import { PrintButton } from "@/components/ui/print-button";
import { WarningCallout } from "@/components/ui/warning-callout";
import {
  getGovService,
  govReview,
  guidanceDisclaimer,
} from "@/content/government-services";
import {
  checklistItems,
  getRequirementCategory,
  packingList,
  requirementCategories,
  trackerColumns,
} from "@/content/requirements";

export const metadata: Metadata = {
  title: "Printable checklist and document tracker",
  description:
    "Printable pre-departure checklist, packing list and document tracker for volunteers in Kenya. Guidance, not legal advice.",
};

const trackerRows = [
  "Valid passport",
  "eTA approval",
  "Host acceptance or invitation letter",
  "Proof of accommodation",
  "Travel and medical insurance",
  "Police clearance certificate",
  "Criminal record certificate",
  "Vaccination records",
  "Passport photos",
  "Emergency contact details",
];

export default async function RequirementsChecklistPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const active = getRequirementCategory(params.type);
  const items = checklistItems(active);
  const serviceIds = Array.from(
    new Set(items.map((item) => item.serviceId).filter(Boolean)),
  ).filter((value): value is string => Boolean(value));

  return (
    <div className="container-page pb-8 pt-8">
      <Link href="/requirements" className="btn-link no-print -ml-1">
        <ArrowLeft
          className="h-4 w-4"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        All requirements
      </Link>

      <header className="mt-4 max-w-4xl">
        <h1 className="h1">Pre-departure checklist and document tracker</h1>
        <p className="lede mt-4">
          Pick your volunteer type, tick each item as you collect it and print
          the list to keep a paper copy. Your ticks stay in this browser.
        </p>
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

      <nav
        aria-label="Volunteer types"
        className="no-print mt-6 flex flex-wrap gap-2"
      >
        {requirementCategories.map((category) => {
          const isActive = category.id === active.id;
          return (
            <Link
              key={category.id}
              href={`/requirements/checklist?type=${category.id}`}
              aria-current={isActive ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive
                  ? "bg-primary-light text-primary-dark ring-1 ring-primary"
                  : "border border-line bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {category.name}
            </Link>
          );
        })}
      </nav>

      <div className="no-print mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <PrintButton />
        <a
          href="/downloads/pre-departure-checklist.pdf"
          download
          className="btn-primary"
        >
          <Download
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Download checklist PDF
        </a>
        <span className="text-sm text-ink-muted">
          Print or save this page to PDF, or download the full pack.
        </span>
      </div>

      <div id="pre-departure" className="mt-8 scroll-mt-28">
        <ChecklistCard category={active} headingLevel={2} />
      </div>

      {serviceIds.length > 0 ? (
        <section
          className="card no-print mt-6 p-6"
          aria-labelledby="linked-official-pages"
        >
          <h2
            id="linked-official-pages"
            className="font-heading text-[20px] font-semibold leading-snug text-ink"
          >
            Official pages linked in this checklist
          </h2>
          <ul className="mt-3 space-y-2.5">
            {serviceIds.map((serviceId) => {
              const service = getGovService(serviceId);
              if (!service) return null;
              return (
                <li key={serviceId}>
                  <Link
                    href={`/requirements/government-services#${serviceId}`}
                    className="btn-link text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section
        id="tracker"
        className="section-space scroll-mt-28"
        aria-labelledby="tracker-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="tracker-heading" className="h2">
              Document tracker
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
              Print this table and write in your notes. Keep one copy at home
              and one with you.
            </p>
          </div>
          <a
            href="/downloads/document-tracker.pdf"
            download
            className="btn-secondary no-print"
          >
            <Download
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Download tracker PDF
          </a>
        </div>

        <div className="mt-5 overflow-hidden rounded-card border border-line bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Printable document tracker with document, copies, sharing and notes
            </caption>
            <thead className="bg-primary-light">
              <tr>
                {trackerColumns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-3 py-3 font-semibold text-primary-dark"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trackerRows.map((row) => (
                <tr key={row} className="border-t border-line align-top">
                  <th
                    scope="row"
                    className="px-3 py-3 font-medium text-ink [overflow-wrap:anywhere]"
                  >
                    {row}
                  </th>
                  {[0, 1, 2].map((cell) => (
                    <td
                      key={cell}
                      className="h-12 px-3 py-3 text-ink-muted"
                    >
                      {cell < 2 ? (
                        <>
                          <span
                            className="inline-block h-4 w-4 rounded border border-ink-muted/60"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Blank box</span>
                        </>
                      ) : (
                        <span aria-hidden="true" className="text-ink-muted">
                          &nbsp;
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="packing-list"
        className="section-space scroll-mt-28"
        aria-labelledby="packing-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="packing-heading" className="h2">
              Packing list
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-muted">
              A simple list for schools, community projects and free time.
              Check your host&apos;s advice before you pack.
            </p>
          </div>
          <a
            href="/downloads/packing-list.pdf"
            download
            className="btn-secondary no-print"
          >
            <Download
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Download packing list PDF
          </a>
        </div>
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {packingList.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3.5 text-base leading-relaxed text-ink"
            >
              <span
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-ink-muted/50"
                aria-hidden="true"
              />
              <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <WarningCallout
        tone="info"
        title="Before you fly"
        className="no-print mt-8 max-w-4xl"
      >
        <p>
          Check every document against the official page for your pathway. Do
          not book non-refundable travel before you have your approvals.
        </p>
        <Link href="/requirements" className="btn-link text-sm">
          <ListChecks
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Back to the requirements hub
        </Link>
      </WarningCallout>
    </div>
  );
}
