# Karibu Bridge content

Status: **draft source of truth** for public copy. The original `docs/CONTENT.md`
was not in this repository when the brand fix was done. This file was built from
the headlines and rules in the founder's fix brief and the existing hedged copy
from the README. Confirm all bracketed values before launch. See
[PLACEHOLDERS.md](PLACEHOLDERS.md).

## Brand

- **Name:** Karibu Bridge
- **Tagline:** Volunteer. Stay. Explore.
- **Footer line:** Welcome to Kenya. We'll guide you from first click to final goodbye.
- **Description (metadata):** Karibu Bridge helps international volunteers find
  placements with registered Kenyan hosts, follow document checklists and plan
  their stay. Volunteer in Kenya. Travel with purpose.

## Home page

### Hero

- **H1:** Volunteer in Kenya. Travel with purpose.
- **Subheading:** Karibu means welcome. Karibu Bridge helps international volunteers
  find placements with registered Kenyan hosts, check the documents they need and
  plan their stay.
- **Primary button (orange, dark slate text):** Find a placement → `/placements`
- **Secondary button (teal outline):** Check your documents → `/requirements`
- **Disclaimer:** directly under the buttons (exact wording below).
- **Search card:** labels Where, What, When. Short options: "Anywhere in Kenya",
  "Any activity", "Any length of stay". The submit button is "Find a placement".
- **Note:** Current listings are sample data. Sample hosts are marked as sample
  listings.

### Commitments (white band under the hero)

Config: `src/content/homepage.ts` (`commitments`, one `enabled` flag per item).
No numbers, no hover.

1. Hosts are checked before they are listed
2. Fees are shown before you pay
3. Child protection rules apply to every children's placement
4. Links to official government sites, not copies

### What Karibu Bridge does

- **H2:** What Karibu Bridge does
- **Intro:** Karibu Bridge helps volunteers find placements with registered Kenyan
  hosts. It explains the documents you need and connects you with local stay and
  tour partners.

Cards:

1. **Host details you can check:** Each listing shows the host type and
   registration number. Sample listings are marked as sample listings until
   verification is complete.
2. **Documents in plain language:** Checklists by volunteer type cover police
   clearance, the ETA, insurance and Kenyan licensing. They are guidance, not
   legal advice.
3. **Clear prices before you pay:** You pay one application fee and the partner's
   price. We show the full amount and what it covers before you pay.
4. **Stay and travel add-ons:** Add a partner guesthouse, a host family stay or a
   short safari or coast break between placements.

### How it works

- **H2:** How it works
- **Text link:** See the document checklists

1. **Choose a placement:** Browse placements by category, region and duration.
   Read about the host, the daily work and the requirements.
2. **Apply on Karibu Bridge:** Tell us about you, pick your dates and declare your
   documents. Pay the one-time application fee.
3. **Host review and invitation letter:** The host checks your file and decides,
   usually within [X] working days. If accepted, you get an invitation letter and
   your document checklist.
4. **Travel with support:** Meet your host on arrival, join the orientation, and
   add a stay or safari break between placements.

### Categories

- **H2:** What do you want to do?
- **Intro:** Pick a volunteer area, or use the requirements hub to check the rules for your pathway first.
- **Text link:** See all placements

| Category | Blurb |
|---|---|
| Medical and health | Supervised electives for medical and nursing students and licensed clinicians, under a named Kenyan supervisor. |
| Teaching and education | Support teachers in primary and secondary schools, reading clubs and after-school lessons. |
| Children and families | Work alongside staff at registered children's homes and family services. Extra safeguarding checks apply. |
| Churches and community | Serve with local churches and community organisations on outreach, food distribution and practical projects. |
| Student placements | Short placements for university students and gap-year volunteers, inside semester breaks and holidays. |

The homepage grid has a sixth card: **Not sure? Find your pathway**. It is a teal
outline card and links to `/requirements#pathway-finder`.

- **Summary:** Use the pathway finder if you are not sure which requirements apply.
- **Reveal sentence:** Choose your volunteer area. We show the documents and
  government steps that fit you.

Conservation is not a category. Add it only if the founder confirms it.

### Category reveal details

Source: `src/content/categoryGuidance.ts`. The same lines appear on `/placements`
when the category filter is active, so no fact is hover-only. Maximum three short
bullets, about 40 words. Lines that touch licensing, safeguarding or immigration
carry a LEGAL-REVIEW comment and stay aligned with `docs/LEGAL-REVIEW.md`.

- **Medical and health:** Typical help: clinic support, health education,
  administration. Clinical work needs the right Kenyan licence and supervision.
  Non-clinical volunteers do not perform medical procedures.
- **Teaching and education:** Typical help: classroom support, reading clubs,
  after-school lessons. You work beside local teachers. Usual documents: CV,
  references and a police clearance.
- **Children and families:** Registered programmes only, with police clearance and
  supervised access at all times. We do not list very short child-facing
  placements. Respect the host's minimum stay and age rule.
- **Churches and community:** Typical help: outreach, food programmes, building
  and skills projects. You do not need to share the faith.
- **Student placements:** For electives, internships and gap periods. You will
  usually need a letter from your institution. A student or internship pass may
  apply. Confirm with Immigration.

### Official requirements preview

- **H2:** Official requirements preview
- **Intro:** Three steps most volunteers meet. Each card links to an official
  government site. Rules and fees are set by the agency.
- **Cards:** eTA, Passes information pack, Kenyan police clearance (Certificate of
  Good Conduct).
- **Text link:** Open the requirements hub

### Featured placements

- Hidden on the home page until verified real data exists. No sample listings are
  shown there. The section renders again when real, verified placements are added.

### Stay and tours

- **H2:** Stay and tours
- **Card 1:** Stay with local partners. Partner guesthouses and host families near
  your placement. Simple rooms, local hosts and prices you can see before you pay.
  Link: See places to stay.
- **Card 2:** Add a safari or coast break. Between placements, see Tsavo, Amboseli,
  the Maasai Mara or the coast with local tour partners. Link: See tour add-ons.

### Safeguarding

- **H2:** Safeguarding and child protection
- **Intro:** Communities deserve volunteers they can trust. Volunteers deserve to
  know what is expected of them. These rules apply to every listing on Karibu
  Bridge.
- **Button:** Child-facing checklist
- **Rules:**
  1. Only verifiably registered hosts are listed
  2. Child-facing placements need police clearance, a home-country criminal record
     certificate, proof of legal status and insurance
  3. No unsupervised access to children, and no very short child-facing placements
  4. Medical volunteers must meet Kenyan licensing and supervision rules;
     non-clinical volunteers do not perform medical procedures
  5. A clear complaints process and verified reviews

### Final call to action

- **H2:** Start your application.
- **Body:** Browse placements, check the documents for your volunteer type, then
  apply. One-time application fee: US$[X] (KES [X]), confirmed before you pay.
- **Button:** Find a placement
- **Text link:** Check your documents

## Page headings

| Page | H1 | Intro |
|---|---|---|
| Placements | Find a placement in Kenya. | Filter by category, region and how long you can stay. Each listing shows the host type, the role and the requirements. |
| Requirements hub | Everything you need to volunteer legally in Kenya | Plain-language steps, official government links and a checklist for your volunteer type. Start with your pathway, then follow the five stages. |
| Requirement pathway | [Pathway] requirements for Kenya | Pathway checklist, government steps that may apply and links to official pages. |
| Government services | Official government services for volunteers | Grouped by stage. Each card explains the step and sends you to the official `.go.ke` or Kenya Law page. |
| Laws | Kenya laws that affect volunteers, in plain language | Short summaries of the laws that matter most for volunteers. Open a law to see what it means for you and read the official text on Kenya Law. |
| Checklist | Pre-departure checklist and document tracker | Pick your volunteer type, tick each item as you collect it and print the list to keep a paper copy. Your ticks stay in this browser. |
| Fees | Fees and refunds. | You pay a one-time application fee to Karibu Bridge and the partner's price to the partner. We show the full amount and what it covers before you pay. Online payment is not live yet. |
| Safety | Safety and conduct. | How Karibu Bridge checks hosts and what volunteers must do. |
| Hosts | Host a volunteer. | Benefits, requirements, steps and a registration button for hosts. |
| Partners | Work with Karibu Bridge. | Stay and tour partners: benefits, requirements, steps and a registration button. |
| About | About Karibu Bridge. | Story, mission, values, team (real people only) and company details. |
| Privacy | Privacy and data. | How Karibu Bridge handles personal data, with a link to the Office of the Data Protection Commissioner. |
| Login | Log in. | Accounts are not live yet. Links to the checklist and application instead. |
| Apply | Apply for a volunteer placement. | Four short steps: choose your placement, tell the host about you, list your documents and review. |
| Accommodation | Stay with local partners. | Partner guesthouses and host families near your placement. Simple rooms and local hosts. The partner confirms the full price before you pay. |
| Tours | Add a safari or coast break. | Add a short safari or coast break before or after your placement. Breaks are run by local tour partners. The partner confirms the price before you pay. |
| Donate | Make a one-time donation. | Support Karibu Bridge with a single gift. One-time donations only. |

## Safeguarding wording

Do not soften these lines:

- No unsupervised access to children. You work with staff or another adult at all
  times.
- Police clearance, a criminal record certificate, proof of legal status and
  insurance are required before acceptance.
- Very short child-facing placements are not listed. Respect the host's minimum
  stay.
- Clinical work needs approval from the relevant Kenyan professional council. Work
  only under your named supervisor.
- Non-clinical volunteers do not perform medical procedures.
- Never be alone with a child. Stay with staff or another adult.
- A police check is not a guarantee of safety. All adults share the duty to report
  concerns.
- You may not do clinical work without the correct Kenyan professional
  registration or approval.
- Non-clinical volunteers do not perform medical procedures.

## Legal and trust

- **Disclaimer (exact wording):** This is a guide, not legal advice. Rules change.
  Confirm current requirements with the official agency before you travel.
- **Pass wording (exact wording):** Which immigration pass or permission applies
  depends on your nationality, your activity and the length of your stay.
  Immigration decides. We recommend you ask the Department of Immigration Services
  in writing before travelling, and we will help you gather the host documents they
  ask for.
- **Scam warning (exact wording):** The only official Kenya eTA website is
  etakenya.go.ke. Other sites may charge extra fees. Karibu Bridge never charges for
  government forms and never asks for your passport details outside your secure
  application.
- **Law page banner:** We summarise the law in plain language. Only the official
  text is authoritative.
- **Government link rule:** Link out only to `.go.ke` domains or `new.kenyalaw.org`.
  Never copy government text or promise fees, times, validity or eligibility.
- **Last reviewed line:** Requirements, laws, government services and placement
  government steps use the review date in `src/content/government-services.ts`
  (`20 December 2026`). Every government card shows `Last checked` and `checkedBy`.
- **Verification:** "Verified" shows only with real verified data and a date. Sample
  listings show "Sample listing" in neutral grey. `HostVerificationCard` never shows
  "Verified" for sample data.
- **Prices:** Fees and prices are shown as [X] or "on request" until confirmed.
  Every price must show its full breakdown before it goes live.
- **Donations:** One-time gifts only. No claims about where donations go until the
  founder confirms them.
- **Contact details:** [email], [office location], [registered company name],
  [company number], [WhatsApp number], [X] working days response time. The founder
  is based on the coast. The brief says the content document gives Mombasa as the
  office location. Confirm the exact wording.
- **Navigation:** Volunteer, Stay, Tours, Requirements, How it works, About, Donate,
  Log in, plus one orange Find a placement button. Mobile uses a slide-in menu with
  the same order and bottom actions for Apply, Donate and Find a placement.

## Preview notice

- **Text:** Preview: listings, hosts and prices are sample data. Payments are not
  live.
- **Where:** One slim banner at the very top. Visible in development builds, or in
  a staging build with `NEXT_PUBLIC_PREVIEW_BANNER=true`. Hidden in production.
