import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { isConfirmed, site, siteHasEmail } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Karibu Bridge helps international volunteers find placements with registered Kenyan hosts. Read our story, mission, values and company details.",
};

const values = [
  {
    title: "Say what is confirmed",
    body: "We label sample data. We show a verified badge only with real checks and a date. We do not invent reviews, fees, response times or partners.",
  },
  {
    title: "Put safeguarding first",
    body: "Children and families come first. We set clear rules, list them at the top of the page and explain what happens if something goes wrong.",
  },
  {
    title: "Send people to official sources",
    body: "We link out to government pages instead of copying them. We do not promise visas, passes, licences or outcomes.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page pb-8 pt-12">
      <header className="max-w-4xl">
        <h1 className="h1">About Karibu Bridge.</h1>
        <p className="lede mt-4">
          Karibu means welcome. Karibu Bridge helps international volunteers
          find placements with registered Kenyan hosts, check the documents
          they need and plan their stay.
        </p>
      </header>

      <section className="section-space max-w-4xl" aria-labelledby="story-heading">
        <h2 id="story-heading" className="h2">
          Our story
        </h2>
        <div className="mt-4 card space-y-4 p-6 text-base leading-relaxed text-ink sm:p-8">
          <p>
            Karibu Bridge was started to make volunteering in Kenya clearer and
            safer. Volunteers told us they did not know which documents they
            needed or which websites were official. Hosts told us they spent
            time answering the same questions about dates, insurance and
            police checks.
          </p>
          <p>
            We bring those answers into one place. Each listing shows the host
            type and registration details. Each volunteer type has a checklist
            and links to the official government pages. Every claim is kept
            honest until it is confirmed.
          </p>
          <p>
            We are not a government site, a visa agency or a law firm.
            Immigration and professional councils decide who may enter and who
            may work. Our job is to help you prepare and ask the right
            questions.
          </p>
        </div>
      </section>

      <section className="section-space max-w-4xl" aria-labelledby="mission-heading">
        <h2 id="mission-heading" className="h2">
          Our mission
        </h2>
        <p className="mt-4 card p-6 text-lg leading-relaxed text-ink sm:p-8">
          Make volunteering in Kenya clearer and safer for both volunteers and
          hosts. We do this with honest listings, plain-language checklists,
          official government links and safeguarding rules that apply to every
          placement.
        </p>
      </section>

      <section className="section-space" aria-labelledby="values-heading">
        <h2 id="values-heading" className="h2">
          Our values
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="card flex h-full flex-col p-6">
              <h3 className="h3">{value.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space max-w-4xl" aria-labelledby="team-heading">
        <h2 id="team-heading" className="h2">
          Team
        </h2>
        <div className="mt-5">
          <EmptyState
            title="Team details are coming."
            body="We publish team names, roles and photos only when real people have agreed to be listed. No team profiles are confirmed yet."
          />
        </div>
      </section>

      <section className="section-space max-w-4xl" aria-labelledby="company-heading">
        <h2 id="company-heading" className="h2">
          Company details
        </h2>
        <div className="mt-5 card p-6 sm:p-8">
          <dl className="divide-y divide-line">
            {[
              ["Legal name", site.legalName],
              ["Company number", site.companyNumber],
              ["Office", site.officeLocation],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-6"
              >
                <dt className="w-48 shrink-0 text-sm font-semibold text-ink-muted">
                  {label}
                </dt>
                <dd className="text-base font-medium text-ink [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
            <div className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:gap-6">
              <dt className="w-48 shrink-0 text-sm font-semibold text-ink-muted">
                Email
              </dt>
              <dd className="text-base font-medium text-ink [overflow-wrap:anywhere]">
                {siteHasEmail ? (
                  <a
                    href={`mailto:${site.email}`}
                    className="text-primary-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {site.email}
                  </a>
                ) : (
                  site.email
                )}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-3 last:pb-0 sm:flex-row sm:gap-6">
              <dt className="w-48 shrink-0 text-sm font-semibold text-ink-muted">
                WhatsApp
              </dt>
              <dd className="text-base font-medium text-ink [overflow-wrap:anywhere]">
                {isConfirmed(site.whatsapp) ? site.whatsapp : site.whatsapp}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Karibu Bridge is not a government site. Read our{" "}
            <Link href="/privacy" className="font-semibold text-primary-dark underline underline-offset-4">
              privacy and data page
            </Link>{" "}
            and our{" "}
            <Link href="/safety" className="font-semibold text-primary-dark underline underline-offset-4">
              safety and conduct page
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/requirements" className="btn-primary">
          Check the requirements
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
        <Link href="/placements" className="btn-link">
          Find a placement
        </Link>
        <Link href="/hosts" className="btn-link">
          Host a volunteer
        </Link>
      </div>
    </div>
  );
}
