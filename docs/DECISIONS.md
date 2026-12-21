# Decisions

This file records the changes made in the December 2026 brand, palette and
anti-slop pass, and the conflicts resolved on the way.

## Inputs that were missing

- **Official logo.** The brief says to put the logo at
  `public/brand/karibu-bridge-logo.png` first. No logo file, image attachment,
  `public/` folder or `brand/` folder existed in this workspace. No original
  raster logo was available to trim, crop or export.
  **Resolution:** a clean vector logo stand-in was drawn from the written
  description in the brief: two figures holding an orange heart over an orange
  bridge arch, standing on teal piers above teal water; wordmark "Karibu" in teal
  and "Bridge" in orange in Poppins Bold; warm-white background; tagline
  "Volunteer. Stay. Explore." The files are exported as SVG and PNG, plus
  favicon, Apple touch icon and a 1200×630 Open Graph image. **These are not the
  founder's official artwork.** Replace `public/brand/*`, `src/app/icon.svg`,
  `src/app/apple-icon.png` and `src/app/opengraph-image.png` with the official
  logo when it is supplied. If the official file is a low-resolution PNG, request
  an SVG. Do not trace it.
- **`docs/CONTENT.md`.** It was not in the repository. The brief treats it as the
  source of truth for copy and says to save it "if you have not already".
  **Resolution:** created `docs/CONTENT.md` as a draft source of truth, using the
  exact headlines and rules quoted in the brief and the existing hedged copy from
  the README. Marked as draft for founder approval.
- **`docs/DECISIONS.md`.** Did not exist. Created with this pass.
- **Real photos.** None supplied. **Resolution:** every former gradient cover is
  replaced by `PhotoPlaceholder`: a flat mist teal panel with a Lucide icon and
  the text "Photo coming soon". No fake photos, gradients or illustrations.
- **Fees, reply time, office location, company details, email.** Not confirmed.
  **Resolution:** moved to config values or `[BRACKET]` placeholders. All are
  listed in `docs/PLACEHOLDERS.md`.

## Brand: palette, fonts and logo

- Replaced the old Tailwind theme tokens (`cream`, `sand`, `ink-soft`, `clay-*`,
  `forest-*`, `gold-*`) with the brand tokens: `primary`, `primary-dark`,
  `primary-light`, `secondary`, `secondary-dark`, `background`, `surface`, `ink`,
  `ink-muted`, `line`, `success`, `danger`.
- This project uses Tailwind CSS 4, so tokens are declared in `src/app/globals.css`
  under `@theme`. There is no `tailwind.config.js`. The token names match the
  brief's config.
- Added `--radius-card: 16px` and the heading/body font tokens.
- Removed every old palette utility and hard-coded off-palette hex from `src/`.
- Added `scripts/check-brand.mjs` (`npm run check:brand`). It fails when `src/`
  contains an off-palette hex, a serif font name, a gradient utility, an old
  palette token, "Pre-MVP", "Phase N", "Host verified", the invented email,
  dollar/KES amounts with digits, or "100% of". It runs automatically before
  `next build`.
- Replaced Fraunces (serif, display) with Poppins for headings and keeps Inter for
  body, both loaded with `next/font/google`. Fraunces is removed completely.
- Removed the old CSS-drawn orange circle logo. `src/components/logo.tsx` now
  renders the real logo asset with `next/image` (`unoptimized` for local SVG).
- Created `public/brand/karibu-bridge-logo.svg`, `-logo-white.svg`,
  `karibu-bridge-logo.png`, `karibu-bridge-logo-white.png`,
  `karibu-bridge-mark.svg` and `karibu-bridge-mark.png`. The wordmark is converted
  to outlines so the SVG renders the same on every system.
- Created `src/app/icon.svg`, `src/app/apple-icon.png` and
  `src/app/opengraph-image.png` (1200×630: logo plus tagline on warm white).
- Deleted `src/components/cover-art.tsx` and `src/lib/tones.ts`.

## Template-look patterns removed

- Home hero: removed the blurred colour blobs and the floating price tag. Flat
  warm-white background, left text, right photo placeholder. No overlapping
  cards.
- Removed the stats strip ("8 sample placements", "3 regions", "5 checklists",
  "100% of listed hosts checked").
- Removed the repeated sun-over-hills gradient art everywhere. Replaced with the
  honest photo placeholder.
- Removed the eyebrow pills above section headings on every page.
- Removed the icon-in-a-rounded-square pattern from the "why" cards and "how it
  works" steps. Steps are now a plain numbered list with small number badges and
  no ghost numerals. Icons are kept for category cards, safeguarding, and small
  inline meanings only.
- Replaced slogan headlines with plain headings from `docs/CONTENT.md`
  ("Volunteer in Kenya. Travel with purpose.", "What Karibu Bridge does", "How it
  works", "Safeguarding and child protection", "Start your application.", and
  page headings).
- Removed "Pre-MVP preview" and "Phase 1" labels from the public UI. A single slim
  preview banner at the very top is rendered only in development or when
  `NEXT_PUBLIC_PREVIEW_BANNER=true`. Production builds hide it.
- Kept the footer line "Welcome to Kenya. We'll guide you from first click to
  final goodbye." because the brief says it is in the content file.
- Removed gradient utilities everywhere. Teal bands are solid `#04625F`
  (safeguarding, footer) or `#06817E` (final call to action).
- Standardised the container to `.container-page` (max 1200px) and section spacing
  to `.section-space` (48px mobile, 80px desktop).
- Cards use white surface, 1px `#E7E3DA` border, 16px radius and a very light
  shadow only on hover (`.card-hover`). No coloured card tops.
- Buttons are one system: `.btn-primary` (orange, ink text, 12px radius, 48px
  minimum height), `.btn-secondary` (teal outline), `.btn-link` (deep teal text
  link), `.btn-link-light` (white text link on teal). Focus rings are teal, or
  white on teal.
- Header: logo left, navigation (Volunteer, Stay, Tours, Requirements, How it
  works, About, Donate) and one orange "Find a placement" button. Sticky, bottom
  hairline, no blur or shadow. Mobile menu has 44px targets.
- Footer: deep teal with the white logo, tagline, footer line, plain orange Donate
  button, Explore links, checklist links, contact placeholders, the legal
  disclaimer, company placeholders and "Guidance, not legal advice."
- Motion: colour/transform transitions of 150–200ms on hover only. Added a
  `prefers-reduced-motion` rule that removes transitions and smooth scrolling.

## Trust rules and data changes

- **Verification.** Removed `verifiedOn` from placement data. Added
  `verificationStatus: "sample" | "verified"` and `verifiedAt: string | null`.
  `VerificationBadge` renders "Verified" with a green shield, the word and a date
  only when both values are real. All sample data is `"sample"` / `null` and shows
  "Sample listing" in neutral grey. Removed every "Host verified" label.
- **Categories.** Replaced the old six categories with the five named in the brief:
  Medical and health, Teaching and education, Children and families, Churches and
  community, Student placements.
  - Removed `Conservation` and its sample Watamu turtle placement. Conservation is
    not shown anywhere until the founder confirms it.
  - "Child welfare" became "Children and families".
  - "Church & faith groups" became "Churches and community". The community water
    project and church outreach share it.
  - "Student placements" has no sample listing yet, so its filter shows the honest
    empty state.
- **Children's-home listings.** The sample children's-home placement is retained on
  `/placements` as a labelled sample listing but is filtered out of the homepage.
- **Prices.** Removed the invented application fee (US$25 / KES 3,500), the
  accommodation nightly rates (US$12–US$24), the tour prices (US$210–US$540) and
  the donate example tiers. Removed the price fields from the accommodation and
  tour data. The application fee shows as `US$[X]` / `KES [X]`; stay and tour
  prices show "Price on request" / "Price: confirmed by the tour partner".
- **Process claims.** Removed "Apply in about 10 minutes" and replaced "usually
  within 5 working days" with "[X] working days".
- **Contact details.** Removed the invented `hello@karibubridge.org` and
  "Mombasa, Kenya · Phase 1". These are now `site.email`, `site.officeLocation`,
  `site.legalName` and `site.companyNumber` from environment variables, with
  placeholders shown until set.
- **Donate.** Rebuilt as a plain page with a plain orange "Donate" button when
  `NEXT_PUBLIC_DONATE_URL` is set. Old tiers and donation-use claims are removed.
  Any donation-use copy is behind `NEXT_PUBLIC_SHOW_DONATION_USE=true`. No
  third-party script is embedded. The Buy Me a Coffee snippet pasted in the
  founder's message points to `https://www.buymeacoffee.com/sheddymae`; it can be
  set as `NEXT_PUBLIC_DONATE_URL` once confirmed.
- **Last reviewed.** The checklist page now shows "Last reviewed: [DATE]" inside
  the permit box, alongside the legal disclaimer.
- **Safeguarding.** On placement pages the child-facing and clinical safeguarding
  rules sit in a white card with a teal left border. On the homepage they sit in a
  solid deep-teal band with the headline "Safeguarding and child protection".
- **Copy.** Checked every page against `docs/CONTENT.md`. Removed em dashes from UI
  copy, slogan triplets and "not X, but Y" lines. Kept "guidance, not legal
  advice" everywhere legal or immigration content appears.

## Information architecture conflicts

- **Header "How it works", "About" and "Log in".** The brief lists these header
  links, but this build has no standalone How It Works or About page and no
  accounts. Adding pages or auth would add features. **Resolution:** "How it
  works" links to `/#how-it-works` and "About" links to `/#about`, both real
  sections on the homepage. "Log in" is omitted until authentication exists. No
  dead links were added.
- **Footer legal links.** There are no privacy or terms pages in this build, so no
  dead legal links were invented. The footer carries the legal disclaimer and
  company placeholders. Add real legal pages when the founder supplies them.
- **Old docs wording.** `README.md` and `docs/WORKFLOW.md` mentioned "Pre-MVP" and
  sample prices. They were updated to the new palette, scripts and placeholder
  wording so the repository is consistent.

## Verification results for this pass

- `npm run check:brand`: pass.
- `npm run typecheck`: pass.
- `npm run lint`: pass.
- `npm run build`: pass (includes the brand check, 19 routes built).
- Route checks: 200 for `/`, `/placements`, `/placements/[slug]`, `/checklist`,
  `/apply`, `/accommodation`, `/tours`, `/donate`; 404 for an unknown placement.
- Contrast (WCAG 2.2 AA, computed): white on `#06817E` 4.72:1, `#1F2937` on
  `#F2960F` 6.39:1, `#1F2937` on `#D98208` 5.00:1, `#5B6472` on `#FDFCF8`
  5.83:1, `#04625F` on `#DDF1F0` 6.14:1, white on `#04625F` 7.20:1. White
  text on `#06817E` is used only at 16px or larger; small teal text uses
  `#04625F`.
- Colour scan of `src/`: the only hex values are the palette values
  (`#06817E`, `#04625F`, `#DDF1F0`, `#F2960F`, `#D98208`, `#FDFCF8`, `#FFFFFF`,
  `#1F2937`, `#5B6472`, `#E7E3DA`, `#16A34A`, `#DC2626`). No gradient utility,
  serif font, "Pre-MVP", "Phase 1" or "Host verified" remains in `src/`.
- axe-core (all rules) on 9 routes: `/`, `/placements`, a placement page,
  `/checklist`, `/donate`, `/accommodation`, `/tours`, `/apply` and the 404
  page: 0 violations on every route. With the mobile menu open at 390px: 0
  violations.
- Keyboard: Tab order on the production build starts with "Skip to content",
  then the logo link, the main navigation, Donate and "Find a placement".
  Every focused element shows a 2px solid teal outline. The mobile menu button
  changes to "Close menu", opens 8 links, closes again, and navigates to the
  selected page.
- Interactive checks on the production build: checklist items toggle with
  `aria-pressed`, the counter and progress bar update, ticks survive a reload
  (localStorage) and Reset clears them. The Apply page hydrates and its first
  step is usable.
- No horizontal overflow at 360, 768, 1024 and 1440px on the eight public pages.
- Interactive checks ran against the production build (`npm run start`) because
  the hosted development preview blocks the HMR websocket and client components
  did not hydrate there. The production build on the same port hydrates
  correctly. Running `npm run dev` on a normal local machine is not affected.
- `devIndicators: false` was added to `next.config.ts` so the dev tools badge
  does not appear over the design in development or in screenshots. The footer
  logo is loaded with `loading="eager"` so it is always present in full-page
  screenshots and in print; the header logo uses `priority`.
- Screenshots in `docs/screenshots/`:
  - `before/`: the old build at 390px and 1440px for the homepage, a placement
    page, the checklist page (requirements) and the donate page. The old build
    is reproduced from the original source files so the comparison is honest.
  - `after/`: the new production build (`npm run start`) at 390px and 1440px
    for the homepage, placements list, a placement page, the checklist page,
    the donate page, accommodation, tours and apply. The preview banner is not
    shown in these screenshots because production builds hide it.
- Lighthouse mobile was not run in this environment (no local Chrome for
  Lighthouse). The site is static or server-rendered with `next/font` display
  swap, local assets only and no third-party scripts. Run Lighthouse against the
  deployed build before release.

## December 2026 pass: official government links, requirements hub and card system

This pass applies the "Full Design and Official Government Links Prompt" on top of
the brand pass. All work remains uncommitted.

### Official sources and review

- All 11 public government services and 4 law entries live in
  `src/content/government-services.ts`. Every link uses `https://` on a `.go.ke`
  domain or `new.kenyalaw.org`.
- Sources were opened and checked on **20 December 2026**. `govReview.lastReviewed`
  is `2026-12-20`; every item has `lastChecked: "2026-12-20"` and
  `checkedBy: "Karibu Bridge source review"`.
- `scripts/check-links.ts` (`npm run check:links`) requests every public source,
  rejects non-2xx responses, non-allowed domains and review dates older than 90
  days, and writes `docs/LINK-REPORT.md`. GitHub Actions runs it weekly and on
  pull requests (`.github/workflows/link-check.yml`).
- **Cloudflare exception:** eCitizen (`accounts.ecitizen.go.ke`) and ODPC
  (`www.odpc.go.ke`) return a Cloudflare 403 challenge to automated requests. The
  checker records them as browser-confirmed exceptions in `BROWSER_CONFIRMED`;
  every other non-2xx response fails. The report lists which items are exceptions.
- **Nothing unverified is public.** The draft 2024 Children's Institutions
  Regulations, Nursing Council of Kenya, Tourism Regulatory Authority,
  registration body for non-profits, TSC/Ministry of Education, emergency numbers,
  and laws on non-profits, tourism and sexual offences are held back and listed in
  `docs/LEGAL-REVIEW.md`.
- Immigration wording never names a pass for volunteers. The exact agreed wording
  is exported as `passGuidanceText` and shown on the hub and placement pages. The
  Student / Research / Internship Pass is described only as "may apply" to student
  and internship placements.
- The scam warning text is exported as `scamWarningText` and used by `ScamWarning`
  on the hub and on the eTA card.
- `guidanceDisclaimer` ("This is a guide, not legal advice...") is the single
  source for every legal/immigration disclaimer and the footer.

### Design conflicts resolved

- **Scam warning tone.** Section 4 of the brief says the hub scam callout is "teal
  tint", while section 5.9 says scam/danger warnings use a light red outline.
  **Resolution:** `ScamWarning` follows section 5.9 (`border-danger/40`, white
  surface, shield icon). Information callouts remain teal tint and caution
  callouts use the amber outline.
- **Government link on cards.** Law cards use the same `GovServiceCard` anatomy, so
  Kenya Law links read "Official government site". Kenya Law is the official
  legislation source and is on the allowlist.
- **Header and Log in.** The nav now has Volunteer, Stay, Tours, Requirements, How
  it works, About, Donate, Log in and one orange Find a placement button. There is
  still no authentication. "Log in" opens an honest `/login` page that says
  accounts are not live and links to the checklist and application. Mobile uses a
  slide-in drawer with the same order and bottom actions for Apply, Donate and Find
  a placement.
- **Legal pages.** Privacy, fees and safety content was missing. `/privacy` was
  added with the ODPC link; the clear-data route is `[email]`. Refund terms remain
  a placeholder on `/fees`.
- **Old `/checklist` route.** It now redirects to `/requirements/checklist` and
  keeps `?type=`. The old `src/data/checklists.ts` and
  `src/components/checklist-panel.tsx` were removed after `apply-flow.tsx` moved to
  the six requirement pathways (`student`, `medical`, `teaching`, `community`,
  `church`, `children`).
- **Children's home listing.** The sample children's home remains labelled "Sample
  listing", is excluded from the homepage and shows the `SafeguardingCard` directly
  under its title. `HostVerificationCard` never shows "Verified" when `isSample` is
  true.

### Cards, grids and pages

- Shared cards and callouts live in `src/components/ui/`: `GovServiceCard`,
  `ChecklistCard`, `PlacementCard` (shared component updated), `SafeguardingCard`,
  `StayCard`, `TourCard`, `FeeBreakdownCard`, `HostVerificationCard`,
  `LawAccordionItem`, `WarningCallout`, `ScamWarning`, `LastReviewedBadge`,
  `StepperItem`, `EmptyState`. Every variant is shown on `/dev/components`.
- Grid rules: category and placement cards 3 columns on desktop, government cards 2
  columns, law accordion 1 column; 2 columns on tablet; 1 column on mobile with
  16px page margins. Cards use flex column with actions pinned to the bottom.
- `FeeBreakdownCard` uses CSS container queries: a stacked list on narrow cards
  (mobile and the placement sidebar) and the full table when the card is wide
  enough. This removed cramped columns on mobile.
- New routes: `/requirements`, `/requirements/[category]` (six pathways),
  `/requirements/government-services`, `/requirements/laws`,
  `/requirements/checklist`, `/privacy`, `/login`.
- Rewritten pages: home, placements list (left filter sidebar, bottom sheet on
  mobile), placement detail (two columns, sticky sidebar, pinned mobile bar,
  "Government steps for this placement"), fees, safety, hosts, partners, about,
  privacy, accommodation, tours. `/tours` uses `TourCard` and a browser-only "My
  trip" tray; `/accommodation` uses `StayCard`.
- Homepage Featured placements are hidden until verified real data exists.
- `scripts/build-downloads.ts` generates the three PDFs in `public/downloads/`
  without adding a dependency. `npm run build` runs `build:downloads` before
  `next build`.
- Sample data notes remain visible on placements, stays, tours and placement
  details.

### Tests and verification for this pass

- `npm run check:links`: 17/17 official links pass (exit 0); eCitizen and ODPC are
  recorded browser-confirmed exceptions. Report written to `docs/LINK-REPORT.md`.
- `npm test`: 21/21 pass. Includes the link allowlist, trust fields, unverified
  items excluded, 90-day review limit, pass-wording check, card rendering tests
  with long text/unbroken URLs, empty states, `HostVerificationCard` rules,
  `StayCard` hidden prices and `ChecklistCard` rendering. `tsx` was added as a
  devDependency for the React server-render tests.
- `npm run check:brand`: pass. `npm run typecheck`: pass. `npm run lint`: pass.
  `npm run build`: pass (30 routes).
- axe-core (WCAG rules, all violations) at 390px: 0 violations on 33 routes
  (all public pages listed below, all six requirement pathways, all seven sample
  placement pages and `/dev/components`). `/fees` also checked at 1440px: 0.
  Two heading-order violations found and fixed: `FeeBreakdownCard` heading level on
  `/fees`, and the sample-data callout heading level on `/tours`.
- No horizontal overflow at 360px on 30 routes, or at 768/1024/1440px on 22 routes.
- Hub disclaimer is visible without scrolling at 390×844: the guidance paragraph
  sits at 446–514px of the 844px viewport.
- External-link audit across 20 routes: 17 distinct official URLs, all on
  `etakenya.go.ke`, `immigration.go.ke`, `fns.immigration.go.ke`,
  `accounts.ecitizen.go.ke`, `kmpdc.go.ke`, `www.nccs.go.ke`, `www.odpc.go.ke`,
  `mfa.go.ke` or `new.kenyalaw.org`. No off-allowlist external links. Every
  `target="_blank"` link has `rel="noopener noreferrer"` and announces the new tab.
- Production-build interaction checks: mobile drawer opens, focuses Close, lists
  the eight links in order with Apply/Donate/Find a placement actions, closes on
  Escape and returns focus; placement mobile filter sheet filters to the student
  empty state, updates the URL, closes and clears; checklist ticks persist across
  reload and reset; tour "Add to my trip" updates the tray, persists across reload
  and clears; `/checklist?type=medical` redirects to
  `/requirements/checklist?type=medical`; Apply preselects "Children and families"
  for the children's home placement and offers all six pathways; the three PDFs
  return 200 `application/pdf`.
- Screenshots refreshed in `docs/screenshots/after/` at 390px and 1440px:
  home, placements, placement detail (children's home), requirements hub, laws,
  checklist, fees, safety, donate, tours, accommodation and apply. `before/`
  remains the earlier brand-pass comparison set (home, placement, checklist,
  donate).
- Lighthouse mobile was not run: this environment has no local Chrome and the
  Playwright browser download cannot run (missing system libraries, no sudo).
  Run Lighthouse against the deployed build before release.
