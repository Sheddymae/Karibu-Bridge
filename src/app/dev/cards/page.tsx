import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Route } from "lucide-react";
import { RevealCard } from "@/components/ui/reveal-card";
import { categoryGuidance } from "@/content/categoryGuidance";
import { getGovService, type GovService } from "@/content/government-services";
import { categories } from "@/data/categories";
import { categoryIcons } from "@/lib/visuals";
import { ShieldCheck } from "lucide-react";
import { BedDouble, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Reveal card demo",
  description: "Preview of the RevealCard variants and states.",
  robots: { index: false, follow: false },
};

const longItems = [
  "Typical help: clinic support, health education and administration. A long unbroken reference such as https://etakenya.go.ke/a-very-long-path-that-does-not-have-spaces-to-break-naturally must wrap inside the panel.",
  "Clinical work needs the right Kenyan licence and supervision.",
  "Non-clinical volunteers do not perform medical procedures.",
];

export default function DevCardsPage() {
  return (
    <div className="container-page space-y-14 pb-12 pt-12">
      <header className="max-w-3xl">
        <h1 className="h1">Reveal card demo</h1>
        <p className="lede mt-4">
          Every RevealCard variant and state. Hover or focus a card to open the
          panel. On a touch screen, use the More info button. Only one panel
          opens at a time on touch screens. The demo copy is the same copy the
          live pages use.
        </p>
        <nav aria-label="Other previews" className="mt-4">
          <Link href="/dev/components" className="btn-link">
            Card system preview
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </nav>
      </header>

      <section className="space-y-4" aria-labelledby="dev-cards-resting">
        <h2 id="dev-cards-resting" className="h2">
          Category cards and the pathway card
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          Resting state: icon, title, one-sentence summary and action. Hover
          shows the panel after 80ms. Tab opens it on focus. Escape closes it.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <RevealCard
                key={category.id}
                cardId={`dev-category-${category.id}`}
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
            cardId="dev-category-not-sure"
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
      </section>

      <section className="space-y-4" aria-labelledby="dev-cards-open">
        <h2 id="dev-cards-open" className="h2">
          Open state
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          These cards start open so reviewers can check the panel layout
          without a pointer.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {categories.slice(0, 3).map((category) => {
            const Icon = categoryIcons[category.id];
            return (
              <RevealCard
                key={category.id}
                cardId={`dev-open-${category.id}`}
                icon={<Icon strokeWidth={1.5} aria-hidden="true" />}
                title={category.name}
                summary={category.blurb}
                href={`/placements?category=${category.id}`}
                linkLabel="See placements"
                revealItems={categoryGuidance[category.id]}
                defaultOpen
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="dev-cards-long">
        <h2 id="dev-cards-long" className="h2">
          Long text
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          A long title and an unbroken URL must wrap inside the card and inside
          the panel. Nothing is cut off.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <RevealCard
            cardId="dev-long-card"
            icon={<GraduationCap strokeWidth={1.5} aria-hidden="true" />}
            title="Student placements with an extra long title that wraps cleanly on small screens"
            summary="A longer summary that repeats itself to fill several lines and check that equal-height cards keep their action pinned to the bottom."
            href="/placements?category=student"
            linkLabel="See placements"
            revealItems={longItems}
            defaultOpen
          />
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="dev-cards-gov">
        <h2 id="dev-cards-gov" className="h2">
          Government cards
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          Compact cards that link to an official government site. Hover shows the
          before-you-apply steps.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {["eta", "passes-info-pack", "police-clearance"]
            .map((id) => getGovService(id))
            .filter((service): service is GovService => Boolean(service))
            .map((service) => (
              <RevealCard
                key={service.id}
                cardId={`dev-gov-${service.id}`}
                icon={<ShieldCheck strokeWidth={1.5} aria-hidden="true" />}
                title={service.title}
                summary={service.whoNeedsIt}
                href={service.officialUrl}
                linkLabel="Go to official site"
                external
                revealItems={service.beforeYouApply.slice(0, 3)}
                defaultOpen={service.id === "eta"}
              />
            ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="dev-cards-steps">
        <h2 id="dev-cards-steps" className="h2">
          Step cards
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          Numbered steps with a reveal panel.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {["Choose", "Apply", "Review", "Travel"].map((title, index) => (
            <RevealCard
              key={title}
              cardId={`dev-step-${index + 1}`}
              eyebrow={
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary-dark">
                  {index + 1}
                </span>
              }
              title={title}
              summary="A short summary of this step."
              href="/requirements/checklist"
              linkLabel="See the document checklists"
              revealText="Extra detail that appears on hover or focus."
            />
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="dev-cards-stay">
        <h2 id="dev-cards-stay" className="h2">
          Stay and tour cards
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-ink">
          Cards with a compact 120px tinted header.
        </p>
        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-6">
          <RevealCard
            cardId="dev-stay"
            header={<BedDouble className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />}
            title="Stay with local partners"
            summary="Partner guesthouses and host families near your placement."
            href="/accommodation"
            linkLabel="See places to stay"
            revealItems={[
              "Partner guesthouses and host families near your placement.",
              "Simple rooms and local hosts.",
              "The partner confirms the full price before you pay.",
            ]}
          />
          <RevealCard
            cardId="dev-tour"
            header={<Compass className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />}
            title="Add a safari or coast break"
            summary="Between placements, see Tsavo, Amboseli, the Maasai Mara or the coast."
            href="/tours"
            linkLabel="See tour add-ons"
            revealItems={[
              "Between placements, see Tsavo, Amboseli, the Maasai Mara or the coast.",
              "Run by local tour partners.",
              "The partner confirms the price before you pay.",
            ]}
          />
        </div>
      </section>
    </div>
  );
}
