# Placeholders

Every unresolved `[BRACKET]` and stand-in in the codebase is listed here. Do not
replace a placeholder with a claim, number or contact detail that is not
confirmed.

| Placeholder | Where it appears | Config / source | Notes |
|---|---|---|---|
| `[email]` | Footer contact, Donate page, tour enquiry state | `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@karibubridge.org` was invented and has been removed. |
| `[office location]` | Footer contact | `NEXT_PUBLIC_OFFICE_LOCATION` | The fix brief says the content file gives Mombasa. Confirm the full public wording. |
| `[registered company name]` | Footer bottom bar | `NEXT_PUBLIC_LEGAL_NAME` | Add the registered entity name. |
| `[company number]` | Footer bottom bar | `NEXT_PUBLIC_COMPANY_NUMBER` | Add the company or NGO registration number. |
| `US$[X]` and `KES [X]` | Home final CTA, placement sidebar, Apply page, saved-application screen | `NEXT_PUBLIC_APPLICATION_FEE_USD`, `NEXT_PUBLIC_APPLICATION_FEE_KES` | Old sample price (US$25 / KES 3,500) removed. Show the full fee breakdown before payment goes live. |
| `[X] working days` | Home "How it works" step 3, requirements hub help block, placement sidebar, saved-application screen | `NEXT_PUBLIC_RESPONSE_TIME` (falls back to `[X] working days`); placement/apply copy still uses the literal | Host reply time and response time are not confirmed. Do not publish a number until measured. |
| `[WhatsApp number]` | Requirements hub help block, `/safety`, footer contact | `NEXT_PUBLIC_WHATSAPP_NUMBER` | Shown as plain text until set. When set, it becomes a `wa.me` link that opens in a new tab. |
| `[DATE]` | Legacy `NEXT_PUBLIC_LAST_REVIEWED` fallback in `src/data/site.ts` | `NEXT_PUBLIC_LAST_REVIEWED` | The checklist page now uses the government review date (`govReview.lastReviewed`) in `src/content/government-services.ts`. Keep the legal disclaimer with it. |
| Government review date | Requirements hub, category pages, law page, government services, checklist, GovServiceCard and LawAccordionItem footers, home | `govReview` in `src/content/government-services.ts` | Set to `2026-12-20` after checking sources on 20 Dec 2026. `checkedBy` is `Karibu Bridge source review`. `npm run check:links` fails when a source is older than 90 days. |
| `[refund policy text]` | `/fees` refund policy callout | Copy in `src/app/fees/page.tsx` | No approved refund terms exist. Do not publish terms or take payment until the founder supplies the full policy. |
| `[ODPC registration status]` | `/privacy` | Copy in `src/app/privacy/page.tsx` | Company task: register with the Office of the Data Protection Commissioner before launch. The page links to the ODPC. |
| `[to be confirmed from an official source]` | `/safety` emergency contacts | Copy in `src/app/safety/page.tsx` | Police, ambulance and child helpline numbers are held back until confirmed on a government source. |
| `[Tour operator name]` and `[Tour licence number]` | Tour cards on `/tours` and home | `operatorName`, `operatorLicence` in `src/data/tours.ts` | Confirm the operator and licence with the operator and the Tourism Regulatory Authority before publishing. |
| Stay distances, minimum stays, amenities and partner verification dates | `/accommodation` and home stay card | `src/data/accommodations.ts` | Sample data. Distances and amenities are placeholders. Verification date shows "pending". |
| Tour names, price breakdown rows and totals | `/tours` and home tour card | `src/data/tours.ts` | Sample data. All amounts are `[X]`. "Add to my trip" saves in the browser only and does not make a booking. |
| Generated PDF downloads | `/requirements/checklist` and requirements hub | `scripts/build-downloads.ts` → `public/downloads/*.pdf` | The three PDFs are generated from the checklist data during `npm run build:downloads` (before `next build`). Rebuild after copy changes. The content is guidance from unverified checklists, not legal advice. |
| Photo panels ("Photo coming soon") | Hero, placement cards and detail, accommodation, tours, home stay/tour cards | `src/components/photo-placeholder.tsx` | Replace with real, consented photos. No identifiable children. Never use stock or generated photos to suggest a real host. |
| Logo files | Header, footer, favicon, Apple icon, Open Graph image, `public/brand/` | `public/brand/karibu-bridge-logo*.svg`, `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/opengraph-image.png` | The official logo was not supplied. Current files are a vector stand-in from the written description. Replace with the official SVG/PNG and regenerate the icons. If only a low-resolution PNG exists, ask the designer for an SVG. |
| Donate link | Header Donate, footer Donate, Donate page button | `NEXT_PUBLIC_DONATE_URL` | Empty means the Donate page says online giving is not live yet. The Buy Me a Coffee snippet in the founder's message points to `https://www.buymeacoffee.com/sheddymae`; confirm and set it as the donate URL to activate the plain Donate button. No third-party script is embedded. |
| Donation use | Donate page (hidden by default) | `NEXT_PUBLIC_SHOW_DONATION_USE=true` | Any claim about where donations go stays behind this flag until confirmed. Old example tiers (school basics, reading corner, mangrove day) were removed. |
| Stay and tour prices | Accommodation and Tours pages show "Price on request" / "Price: confirmed by the tour partner" | `src/data/accommodations.ts`, `src/data/tours.ts` | Old invented prices (US$12, US$18, US$24, US$15 per night; US$210–US$540) were removed. Confirm partner rates and show full breakdowns before publishing. |
| Sample hosts, registration numbers, reviews | `src/data/placements.ts`, `src/data/accommodations.ts`, `src/data/tours.ts` | Sample data | All current listings are sample data and labelled "Sample listing". Replace with real, checked hosts. |
| Verification dates | Placement cards and detail | `verificationStatus`, `verifiedAt` in `src/data/placements.ts` | A "Verified" badge renders only when `verificationStatus === "verified"` and `verifiedAt` is set. Sample data is `"sample"` with `null`. |
| Canonical site URL | `metadataBase` for Open Graph links | `NEXT_PUBLIC_SITE_URL` | Defaults to `http://localhost:3000`. Set the real domain before launch. |
| Preview banner | Top of every page in development, or when `NEXT_PUBLIC_PREVIEW_BANNER=true` | `src/app/layout.tsx` | Staging text: "Preview: some details are placeholders." Hidden in production builds. Remove the banner when the site holds real listings and live payments. |
| Placeholder guard | `npm run build` (production) | `scripts/check-placeholders.mjs` | Any public config value that is empty or still a `[BRACKET]` placeholder fails the production build. Staging builds (`NEXT_PUBLIC_PREVIEW_BANNER=true`) pass and show the preview banner instead. |

## Sample data that is intentionally bracketed

- `[X]` appears as literal text in copy where a number needs founder confirmation.
- `[DATE]` appears as literal text until the legal review date is confirmed.
- `[email]`, `[office location]`, `[registered company name]` and
  `[company number]` appear when their environment variables are empty. Each
  value becomes real text as soon as the matching variable is set at build time.
