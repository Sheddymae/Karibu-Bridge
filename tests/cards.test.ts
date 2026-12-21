import test from "node:test";
import assert from "node:assert/strict";
import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Stethoscope } from "lucide-react";
import { ChecklistCard } from "../src/components/ui/checklist-card";
import { EmptyState } from "../src/components/ui/empty-state";
import { FeeBreakdownCard } from "../src/components/ui/fee-breakdown-card";
import { GovServiceCard } from "../src/components/ui/gov-service-card";
import { HostVerificationCard } from "../src/components/ui/host-verification-card";
import { LawAccordionItem } from "../src/components/ui/law-accordion-item";
import { RevealCard } from "../src/components/ui/reveal-card";
import { SafeguardingCard } from "../src/components/ui/safeguarding-card";
import { ScamWarning } from "../src/components/ui/scam-warning";
import { StayCard } from "../src/components/ui/stay-card";
import { TourCard } from "../src/components/ui/tour-card";
import { WarningCallout } from "../src/components/ui/warning-callout";
import {
  governmentServices,
  laws,
  scamWarningText,
  type GovService,
} from "../src/content/government-services";
import { requirementCategories } from "../src/content/requirements";
import { categoryGuidance } from "../src/content/categoryGuidance";
import { activeCommitments, commitments } from "../src/content/homepage";
import { accommodations } from "../src/data/accommodations";
import { categories } from "../src/data/categories";
import { tours } from "../src/data/tours";

function render<P extends object>(
  Component: ComponentType<P>,
  props: P,
  ...children: ReactNode[]
) {
  return renderToStaticMarkup(createElement(Component, props, ...children));
}

const longService: GovService = {
  ...governmentServices[0],
  id: "long-text-example",
  title:
    "Electronic Travel Authorisation for a long placement title that must wrap cleanly without stretching the card",
  agency:
    "Directorate of Immigration Services and a long agency label that wraps onto a second line",
  whoNeedsIt:
    "Most visitors who are not exempt need an approved eTA before they travel to Kenya. This example adds a much longer sentence so the card is tested with realistic text that runs over several lines on a small screen.",
  beforeYouApply: [
    "Check on the official portal whether you need an eTA, then read every note on the page.",
    "Have your passport, travel dates and host or accommodation details ready before you start. A long unbroken reference such as https://etakenya.go.ke/a-very-long-path-that-does-not-have-spaces-to-break-naturally must not push the card wider than the screen.",
    "Apply early enough for approval to arrive before you fly.",
  ],
  showScamWarning: false,
};

test("GovServiceCard renders official chip, review date, domain and safe external link", () => {
  const html = render(GovServiceCard, { service: governmentServices[0] });
  assert.match(html, /Official government site/);
  assert.match(html, /etakenya\.go\.ke/);
  assert.match(html, /Last checked: 20 December 2026/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /aria-label="Go to official site: Directorate of Immigration Services \(opens in new tab\)"/);
  assert.match(html, /Who needs it/);
  assert.match(html, /What it is for/);
  assert.match(html, /Before you apply/);
  assert.match(html, /Good to know/);
});

test("GovServiceCard handles long text and unbroken URLs without truncation", () => {
  const html = render(GovServiceCard, { service: longService });
  assert.ok(html.includes(longService.title));
  assert.ok(html.includes("https://etakenya.go.ke/a-very-long-path-that-does-not-have-spaces-to-break-naturally"));
  assert.ok(html.includes("[overflow-wrap:anywhere]"));
  assert.ok(html.includes("min-w-0"));
});

test("GovServiceCard shows the reusable ScamWarning on the eTA card", () => {
  const html = render(GovServiceCard, { service: governmentServices[0] });
  assert.ok(html.includes(scamWarningText));
  assert.match(html, /Scam warning/);
});

test("HostVerificationCard never shows a verified badge on sample data", () => {
  const rows = [
    { id: "a", label: "Registration document", checkedAt: "2026-12-18" },
    { id: "b", label: "Site visit", checkedAt: null },
  ];
  const pending = render(HostVerificationCard, { rows, isSample: true });
  assert.match(pending, /Sample data/);
  assert.match(pending, /Pending/);
  assert.equal(pending.includes("badge-verified"), false);
  assert.equal(pending.includes("Not yet verified"), false);

  const completeSample = render(HostVerificationCard, {
    rows: rows.map((row) => ({ ...row, checkedAt: "2026-12-18" })),
    isSample: true,
    verifiedAt: "2026-12-18",
  });
  assert.equal(completeSample.includes("badge-verified"), false);
  assert.match(completeSample, /Sample data/);
});

test("HostVerificationCard shows a verified badge only when all required rows are complete", () => {
  const rows = [
    { id: "a", label: "Registration document", checkedAt: "2026-12-18" },
    { id: "b", label: "Site visit", checkedAt: "2026-12-18" },
  ];
  const verified = render(HostVerificationCard, {
    rows,
    isSample: false,
    verifiedAt: "2026-12-18",
  });
  assert.match(verified, /badge-verified/);
  assert.match(verified, /Verified/);
  assert.match(verified, /18 December 2026/);

  const incomplete = render(HostVerificationCard, {
    rows: [rows[0], { ...rows[1], checkedAt: null }],
    isSample: false,
    verifiedAt: "2026-12-18",
  });
  assert.equal(incomplete.includes("badge-verified"), false);
  assert.match(incomplete, /Not yet verified/);
});

test("EmptyState renders a clear title, body and next steps", () => {
  const html = render(
    EmptyState,
    {
      title: "No placements match these filters yet.",
      body: "New placements are added as hosts are checked.",
    },
    createElement("a", { href: "/placements" }, "Clear filters"),
  );
  assert.match(html, /No placements match these filters yet\./);
  assert.match(html, /New placements are added as hosts are checked\./);
  assert.match(html, /href="\/placements"/);
  assert.match(html, /Clear filters/);
});

test("WarningCallout and ScamWarning keep the required tones and text", () => {
  const info = render(WarningCallout, {
    tone: "info",
    title: "Information",
    children: "Body text",
  });
  assert.match(info, /bg-primary-light/);
  assert.match(info, /Body text/);

  const caution = render(WarningCallout, {
    tone: "caution",
    title: "Caution",
    children: "Careful",
  });
  assert.match(caution, /border-secondary\/70/);

  const danger = render(ScamWarning, {});
  assert.ok(danger.includes(scamWarningText));
  assert.match(danger, /border-danger\/40/);
  assert.match(danger, /ShieldAlert|lucide-shield-alert/);
});

test("LawAccordionItem shows plain-language meaning, links and review date", () => {
  const html = render(LawAccordionItem, { law: laws[0] });
  assert.match(html, /<details/);
  assert.match(html, /<summary/);
  assert.match(html, /What it means for volunteers/);
  assert.match(html, /Read the Act on Kenya Law/);
  assert.match(html, /Read the Regulations on Kenya Law/);
  assert.match(html, /opens in new tab/);
  assert.match(html, /Last reviewed: 20 December 2026/);
});

test("FeeBreakdownCard shows item, payer, amount, covers and total", () => {
  const html = render(FeeBreakdownCard, {
    title: "Fee breakdown",
    rows: [
      {
        item: "One-time application fee",
        paidTo: "Karibu Bridge",
        amount: "US$[X]",
        covers: "Host review and document check.",
      },
    ],
    total: "US$[X]",
  });
  assert.match(html, /One-time application fee/);
  assert.match(html, /Karibu Bridge/);
  assert.match(html, /US\$\[X\]/);
  assert.match(html, /What this covers: Host review and document check\./);
  assert.match(html, /Total/);
  assert.match(html, /href="\/fees#refund-policy"/);
});

test("SafeguardingCard lists the four rules and policy link", () => {
  const html = render(SafeguardingCard, {});
  assert.match(html, /Child protection/);
  assert.match(html, /No unsupervised access to children/);
  assert.match(html, /Police clearance, a home-country criminal record certificate/);
  assert.match(html, /Very short child-facing placements are not listed/);
  assert.match(html, /Report any concern/);
  assert.match(html, /href="\/safety#safeguarding"/);
});

test("StayCard keeps unconfirmed prices hidden and labels sample stays", () => {
  const html = render(StayCard, { stay: accommodations[0] });
  assert.match(html, /Price on request/);
  assert.match(html, /Sample listing/);
  assert.match(html, /Partner verification date: pending/);
  assert.equal(html.includes("badge-verified"), false);
  assert.equal(html.includes("per night"), true);
});

test("TourCard shows operator, licence, full price breakdown and trip action", () => {
  const html = render(TourCard, { tour: tours[0] });
  assert.match(html, /Operated by/);
  assert.match(html, /\[Tour operator name\]/);
  assert.match(html, /Licence number/);
  assert.match(html, /Price breakdown/);
  assert.match(html, /Park entry fees/);
  assert.match(html, /Total per person/);
  assert.match(html, /Add to my trip/);
  assert.match(html, /aria-pressed="false"/);
});

test("ChecklistCard renders the four groups and a progress meter", () => {
  const html = render(ChecklistCard, { category: requirementCategories[0] });
  assert.match(html, /Student checklist/);
  assert.match(html, /role="progressbar"/);
  assert.match(html, /ready/);
  for (const group of ["Documents", "Government", "Health and insurance", "Host"]) {
    assert.ok(html.includes(group), group);
  }
  assert.match(html, /aria-pressed="false"/);
  assert.match(html, /See the official page/);
});

test("RevealCard keeps the reveal panel in the DOM, labelled and described", () => {
  const html = render(RevealCard, {
    cardId: "test-medical",
    icon: createElement(Stethoscope, { "aria-hidden": true }),
    title: "Medical and health",
    summary: "Summary text.",
    href: "/placements?category=medical",
    linkLabel: "See placements",
    revealItems: ["First fact.", "Second fact.", "Third fact."],
  });
  assert.match(html, /class="reveal-card /);
  assert.match(html, /data-reveal-state="closed"/);
  assert.match(html, /aria-describedby="reveal-panel-test-medical"/);
  assert.match(html, /id="reveal-panel-test-medical"/);
  assert.match(html, /role="group"/);
  assert.match(html, /aria-label="Medical and health: more information"/);
  assert.match(html, /First fact\./);
  assert.match(html, /Second fact\./);
  assert.match(html, /Third fact\./);
  assert.equal(html.includes("display: none"), false);
  assert.equal(/id="reveal-panel-test-medical"[^>]*hidden/.test(html), false);
  assert.match(html, /aria-label="Medical and health: See placements"/);
  assert.match(html, /href="\/placements\?category=medical"/);
  assert.match(html, /More info/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /aria-controls="reveal-panel-test-medical"/);
  assert.match(html, /pointer-events-none translate-y-full opacity-0/);
});

test("RevealCard caps the reveal list at three items and shows the open state", () => {
  const html = render(RevealCard, {
    cardId: "test-open",
    title: "Open card",
    summary: "Summary text.",
    href: "/placements",
    linkLabel: "See placements",
    revealItems: ["One.", "Two.", "Three.", "Four."],
    defaultOpen: true,
  });
  assert.match(html, /data-reveal-state="open"/);
  assert.match(html, /aria-expanded="true"/);
  assert.match(html, /translate-y-0 opacity-100/);
  assert.ok(html.includes("Three."));
  assert.equal(html.includes("Four."), false);
});

test("RevealCard supports an outline pathway card with one short sentence", () => {
  const html = render(RevealCard, {
    cardId: "test-pathway",
    title: "Not sure? Find your pathway",
    summary: "Use the pathway finder.",
    href: "/requirements#pathway-finder",
    linkLabel: "Find your pathway",
    linkVariant: "outline",
    variant: "outline",
    revealText: "Choose your volunteer area. We show the documents and steps that fit you.",
  });
  assert.match(html, /border-primary/);
  assert.match(html, /Choose your volunteer area\. We show the documents and steps that fit you\./);
  assert.match(html, /aria-label="Not sure\? Find your pathway: Find your pathway"/);
  assert.equal(/<ul/.test(html), false);
});

test("RevealCard external variant adds safe new-tab attributes", () => {
  const html = render(RevealCard, {
    cardId: "test-external",
    title: "eTA",
    summary: "Summary text.",
    href: "https://etakenya.go.ke/",
    linkLabel: "Go to official site",
    external: true,
    revealItems: ["Check the official page."],
  });
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /opens in new tab/);
  assert.match(html, /href="https:\/\/etakenya\.go\.ke\/"/);
});

test("home commitments are the four plain promises and can be switched off", () => {
  assert.deepEqual(
    commitments.map((item) => item.text),
    [
      "Hosts are checked before they are listed",
      "Fees are shown before you pay",
      "Child protection rules apply to every children's placement",
      "Links to official government sites, not copies",
    ],
  );
  assert.equal(commitments.every((item) => item.enabled), true);
  assert.equal(activeCommitments.length, 4);
  assert.equal(/\d/.test(commitments.map((item) => item.text).join(" ")), false);
});

test("category guidance is short, present for every category and free of placeholders", () => {
  for (const category of categories) {
    const items = categoryGuidance[category.id];
    assert.ok(items.length >= 1 && items.length <= 3, `${category.id}: 1 to 3 bullets`);
    const words = items.join(" ").split(/\s+/).filter(Boolean).length;
    assert.ok(words <= 40, `${category.id}: ${words} words`);
    assert.equal(/\[[A-Za-z]/.test(items.join(" ")), false, `${category.id}: no placeholders`);
  }
});

test("ChecklistCard handles long labels without truncation", () => {
  const category = requirementCategories[0];
  const longCategory = {
    ...category,
    sections: category.sections.map((section, index) =>
      index === 0
        ? {
            ...section,
            items: [
              {
                ...section.items[0],
                label:
                  "A very long checklist item label that keeps going and must wrap cleanly inside a narrow card without hiding any words from the volunteer who reads it on a small phone",
              },
            ],
          }
        : section,
    ),
  };
  const html = render(ChecklistCard, { category: longCategory });
  assert.ok(html.includes("must wrap cleanly inside a narrow card"));
  assert.ok(html.includes("[overflow-wrap:anywhere]"));
});
