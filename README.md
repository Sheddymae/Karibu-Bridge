# 🌍 Karibu Bridge

> Connecting international volunteers with verified communities in East Africa.

**Karibu** means "welcome" in Swahili. Karibu Bridge is a one-stop platform where
foreigners can apply to volunteer in Kenya, understand the government requirements,
find affordable accommodation, and add a local safari or coast break between placements.

**Status:** 🌱 Preview build. The first market is Kenya (coast first, then Nairobi and
the Maasai Mara region).

**Brand:** Karibu teal `#06817E`, Karibu orange `#F2960F` on warm white `#FDFCF8`.
See [docs/BRAND.md](docs/BRAND.md).

---

## Why Karibu Bridge?

| Problem | Our approach |
|---|---|
| Volunteers struggle to find trustworthy placements | Every host is verified before listing |
| Immigration and permit rules are confusing | Step-by-step checklists per volunteer category |
| Overseas agencies charge very high fees | Transparent, local pricing |
| Hosts cannot reach genuine volunteers safely | Vetted applicants, clear roles and dates |
| Volunteers want to see the country too | Tour and stay add-ons through local partners |

## Who it serves

- **Volunteers:** students, medical electives, doctors and clinical helpers, gap-year travellers, church groups
- **Hosts:** registered children's homes, hospitals and clinics, local schools, churches, community projects
- **Partners:** guesthouses and host families, tour operators, insurers, airport transfer providers

## ✨ Features

**MVP (first release, Kenya)**
- Volunteer and host profiles
- Vetted placement listings by category, location and duration
- Document checklist and immigration guidance by volunteer type
- Application and host acceptance flow with invitation letters
- Accommodation listings with partner guesthouses and host families
- Tour add-ons ("volunteer + safari" break packages)
- Payments via M-Pesa and card
- Admin dashboard for host verification, document review and payouts
- Donate button (one-time gifts only)

**Later**
- Automated form pre-filling
- Host and volunteer dashboards, reviews and certificates
- Multi-country legal guides
- Group and university packages

### What works in this preview build

- Landing page with the brand palette, real logo assets and honest photo placeholders
- Placement listings with category, region and duration filters, and detail pages
- Requirements hub at `/requirements`: pathway finder for six volunteer types, a
  five-stage journey, official government service cards grouped by stage, a
  plain-language law explainer, safeguarding summary, downloads and an ask-us block
- Official government links in one config file (`src/content/government-services.ts`),
  checked weekly and before release by `npm run check:links`
- Pre-departure checklist, packing list and document tracker at
  `/requirements/checklist`, with a printable checklist per pathway (ticks save in
  the browser) and three PDF downloads
- Four-step application flow that saves the application in the browser and shows a reference
- Accommodation and tour pages (with a browser-only "My trip" list), fees, safety and
  trust, hosts, partners, about, privacy and an honest login page
- No login, database, uploads, payments or admin dashboard yet. All listings, hosts and
  tour details are sample data. Applications and checklist ticks stay on the device.
  Fees and partner prices show placeholders until the founder confirms them.

## 💰 How it is funded

- Small one-time volunteer application fee
- Commission on accommodation bookings
- Commission on tour and safari add-ons
- Optional extras: airport pickup, insurance referrals, document support
- Donations through a simple donate link (one-time gifts only)

## 🛡️ Safeguarding and compliance

Safeguarding is a core feature, not an afterthought.

- Only **verifiably registered** hosts are listed
- Child-facing placements require police clearance, a home-country criminal record
  certificate, proof of legal status and insurance
- No unsupervised access to children and no very short child-facing placements
- Medical volunteers must meet Kenyan professional licensing and supervision rules;
  non-clinical volunteers do not perform medical procedures
- Clear complaints process and verified reviews

> ⚠️ Karibu Bridge provides guidance, not legal advice. Immigration and licensing rules
> change. Volunteers must confirm current requirements with the Kenya Department of
> Immigration and relevant professional bodies before travelling.

## 🗺️ Roadmap

- [x] Preview build: listings, checklists, application flow, stays and tours
- [ ] **Kenya MVP** (coast first, then Nairobi and the Maasai Mara region)
- [ ] **East Africa:** Tanzania, Uganda, Rwanda
- [ ] **Wider Africa**

## 🧱 Tech stack

Next.js · TypeScript · Tailwind CSS · Supabase (PostgreSQL, Auth, Storage) ·
M-Pesa Daraja · Flutterwave or Stripe

This build uses Next.js 16, React 19, TypeScript and Tailwind CSS 4. Supabase and the
payment providers are planned and not connected yet.

## 🚀 Getting started

**Prerequisites:** Node.js 20.9+ and npm. Supabase, M-Pesa Daraja and card sandbox
keys are optional until those features are wired in.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build            # brand check, generate PDFs, then production build
npm run check:brand      # fail on off-palette hex, serif fonts, gradients and old copy markers
npm run check:links      # check every official government link and the 90-day review limit
npm test                 # link allowlist, trust rules and card rendering tests
npm run build:downloads  # regenerate the three PDFs in public/downloads
npm run typecheck        # TypeScript check
npm run lint             # ESLint
```

The old `/checklist` route redirects to `/requirements/checklist` and keeps `?type=`.

### Environment variables

| Variable | Purpose | Used yet? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata | Yes (optional) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email. Shows `[email]` when empty | Yes |
| `NEXT_PUBLIC_OFFICE_LOCATION` | Office location. Shows `[office location]` when empty | Yes |
| `NEXT_PUBLIC_LEGAL_NAME` | Registered company name placeholder | Yes |
| `NEXT_PUBLIC_COMPANY_NUMBER` | Company number placeholder | Yes |
| `NEXT_PUBLIC_APPLICATION_FEE_USD` / `NEXT_PUBLIC_APPLICATION_FEE_KES` | Application fee. Shows `[X]` when empty | Yes |
| `NEXT_PUBLIC_LAST_REVIEWED` | Legacy "Last reviewed: [DATE]" fallback. Requirements pages use the government review date in `src/content/government-services.ts` | Fallback only |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Help contact. Shows `[WhatsApp number]` as plain text when empty; becomes a `wa.me` link when set | Yes |
| `NEXT_PUBLIC_RESPONSE_TIME` | Help-block reply time. Shows `[X] working days` when empty | Yes |
| `NEXT_PUBLIC_PREVIEW_BANNER` | Set `true` to show the slim preview banner in a staging build | Yes |
| `NEXT_PUBLIC_DONATE_URL` | Donate button link. Falls back to `/donate` when empty | Yes |
| `NEXT_PUBLIC_SHOW_DONATION_USE` | Set `true` to show donation-use copy after confirmation | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase key | No |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key (never expose to the client) | No |
| `MPESA_CONSUMER_KEY` / `MPESA_CONSUMER_SECRET` | Daraja credentials | No |
| `MPESA_SHORTCODE` / `MPESA_PASSKEY` | Daraja STK push settings | No |
| `FLUTTERWAVE_SECRET_KEY` | Card payments (or `STRIPE_SECRET_KEY`) | No |
| `STRIPE_SECRET_KEY` | Card payments (alternative to Flutterwave) | No |

All unconfirmed values are listed in [docs/PLACEHOLDERS.md](docs/PLACEHOLDERS.md).

## 📁 Project structure

```text
public/brand/            logo lockups, white logo and square mark (SVG + PNG)
public/downloads/        generated pre-departure checklist, packing list and document tracker PDFs
scripts/check-brand.mjs  brand guard, runs before next build
scripts/check-links.ts   government link checker, writes docs/LINK-REPORT.md
scripts/build-downloads.ts  builds the three PDF downloads
src/
  app/                   pages and metadata: home, placements, requirements (hub,
                         pathways, government services, laws, checklist), fees,
                         safety, hosts, partners, about, privacy, login, apply,
                         accommodation, tours, donate, dev/components
  components/ui/         shared cards and callouts (GovServiceCard, ChecklistCard,
                         SafeguardingCard, StayCard, TourCard, FeeBreakdownCard,
                         HostVerificationCard, LawAccordionItem, WarningCallout,
                         ScamWarning, LastReviewedBadge, StepperItem, EmptyState)
  components/            header, footer, logo, photo placeholder, placement card,
                         placements explorer, apply flow
  content/               government-services.ts (official links, laws, wording) and
                         requirements.ts (six pathways, checklists, packing list)
  data/                  sample placements, accommodation, tours, categories, site config
  lib/                   formatting helpers and category icons
  app/dev/cards/         RevealCard variants and government, step, stay/tour samples
docs/
  CONTENT.md             draft source of truth for copy
  BRAND.md               palette, typography, logo rules and contrast checks
  DECISIONS.md           brand fix and government-links pass decisions
  LEGAL-REVIEW.md        every legal statement, source and unverified item for a lawyer
  LINK-REPORT.md         generated by npm run check:links
  PLACEHOLDERS.md        every open [BRACKET] and stand-in
  WORKFLOW.md            volunteer, host and admin journeys
  screenshots/           before/ and after/ at 390px and 1440px
tests/                   links.test.ts and cards.test.ts
```

Photos are not supplied yet. Every image area uses
`src/components/photo-placeholder.tsx`: a flat mist teal panel with a Lucide icon and
"Photo coming soon". No fake or gradient photos are used.

The logo files in `public/brand/` are a vector stand-in built from the written logo
description because the official logo was not in the repository. Replace them with the
official artwork. See [docs/DECISIONS.md](docs/DECISIONS.md).

## 💛 Support us

Help us fund community projects: **[Donate](https://example.com/donate)**
(replace with your donation link, or set `NEXT_PUBLIC_DONATE_URL`).
