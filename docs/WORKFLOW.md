# Karibu Bridge workflow

This document describes the volunteer, host and admin journeys. It matches the current
preview build and the planned Kenya MVP.

Status words used below:

- **Built:** works in the current Next.js preview (with sample data or browser storage).
- **Planned:** designed, not built yet. Needs Supabase and/or payment keys.

---

## 1. Volunteer journey

| Step | What the volunteer does | What Karibu Bridge does | Status |
|---|---|---|---|
| 1. Explore | Reads the home page and "how it works". | Explains verification, checklists and local pricing. | Built |
| 2. Find a placement | Filters `/placements` by category, region and duration. Opens a placement page. | Shows host type, registration, verification status, role, requirements and inclusions. Sample data shows "Sample listing". A "Verified" badge shows only with verified data and a date. | Built (sample data) |
| 3. Check requirements | Opens `/requirements`: picks a pathway, reads the five-stage journey and official government cards, opens `/requirements/laws`, or uses `/requirements/checklist` to tick documents and download PDFs. | Explains who needs each official step, links out to `.go.ke` or Kenya Law only, never names a pass for volunteers and shows review dates. Saves ticks in the browser. | Built (guidance only) |
| 4. Apply | Fills the four-step form on `/apply`: placement and dates, about you, documents, review. | Validates each step, asks for the right documents for the volunteer type and saves the application. | Built (saved in browser only) |
| 5. Pay application fee | Pays the one-time fee by M-Pesa or card. | Records the payment and marks the application as "submitted". | Planned |
| 6. Host review | Waits for the host reply (target time: [X] working days, not confirmed yet). | Sends the application to the host; tracks status: `submitted` → `under_review` → `accepted` or `declined`. | Planned |
| 7. Invitation letter | Downloads the invitation letter and books flights. | Issues the letter with host details, dates and role. Updates the checklist for that placement. | Planned |
| 8. Travel and arrive | Travels to Kenya, meets the host, joins orientation. | Shares arrival details with the host and sends a pre-arrival reminder. | Planned |
| 9. Stay and add-ons | Requests a guesthouse or host family stay, and a tour or safari break. | Confirms partner availability and price, then takes payment or commission. | Pages built (sample data); booking planned |
| 10. Feedback | Reports a concern or leaves a review after the placement. | Runs the complaints process and publishes verified reviews only. | Planned |

### Volunteer types and documents

The checklist at `/requirements/checklist` has six pathways. Each pathway page lives
at `/requirements/[category]`:

1. Student (`student`)
2. Medical (`medical`)
3. Teaching (`teaching`)
4. Community (`community`)
5. Church or faith group (`church`)
6. Children and families (`children`)

Each pathway lists documents grouped by Documents, Government, Health and insurance
and Host, with links to the official pages. The application flow uses the same six
categories, and `/checklist` redirects to `/requirements/checklist` keeping `?type=`.

The requirements hub at `/requirements` also links three generated PDFs:
pre-departure checklist, packing list and document tracker.

### Safeguarding rules shown to volunteers

- Child-facing roles: no unsupervised access to children, minimum stay applies, extra
  checks before acceptance.
- Clinical roles: Kenyan professional registration or approval, named supervisor, no
  work outside scope of practice. Non-clinical volunteers do not perform procedures.
- Everyone: code of conduct, insurance, reporting route for concerns.

---

## 2. Host journey

| Step | What the host does | What Karibu Bridge does | Status |
|---|---|---|---|
| 1. Register | Signs up with organisation details and registration number. | Creates a host account. | Planned |
| 2. Verification | Uploads registration certificate, ID, insurance and policies. | Admin checks the documents, calls the host and records the result. | Planned |
| 3. Publish a placement | Lists role, category, location, dates, minimum stay, requirements and inclusions. | Lets the host publish only after verification. Shows "Verified" with the check date only after verification. Sample listings show "Sample listing". | Planned (listings are sample data now) |
| 4. Review applicants | Reads applicant profiles, documents and motivation. Interviews on a video call when needed. | Shows only vetted applicants; records accept or decline with a reason. | Planned |
| 5. Accept and invite | Accepts the volunteer and confirms dates, supervisor and stay. | Generates the invitation letter and sends the volunteer's travel details to the host. | Planned |
| 6. Run the placement | Welcomes the volunteer, runs orientation, supervises daily work. | Provides the volunteer handbook, safeguarding policy and incident reporting. | Planned |
| 7. Payouts and reviews | Receives partner payouts and replies to reviews. | Tracks payouts, fees and commission; publishes verified reviews. | Planned |

---

## 3. Admin journey

| Task | What the admin does | Status |
|---|---|---|
| Verify hosts | Check registration, legal status, insurance and safeguarding policies; approve, pause or reject. | Planned |
| Review documents | Check police clearance, criminal record certificate, licence, council approval and insurance. Flag missing items. | Planned |
| Manage applications | Move applications through `submitted` → `under_review` → `accepted` / `declined`; resend invitation letters. | Planned |
| Payouts and fees | Reconcile application fees, accommodation commissions and tour commissions; record host payouts. | Planned |
| Complaints and incidents | Log reports, track resolution and pause listings when needed. | Planned |
| Donations | Show the simple donate link; no subscriptions or donor accounts. | Donate page built |

---

## 4. Payments (planned)

| Payment | Method | Notes |
|---|---|---|
| One-time volunteer application fee | M-Pesa Daraja STK push or card (Flutterwave or Stripe) | Fee: US$[X] / KES [X] until the founder confirms the amount and breakdown. |
| Accommodation booking | M-Pesa or card | Partner sets the price; Karibu Bridge adds a small commission that is shown up front. |
| Tour and safari add-on | M-Pesa or card, or paid to the tour partner | Prices show `US$[X]` rows with a full breakdown until confirmed. The tour partner confirms the full price before payment. `/tours` also warns that operator names, licence numbers and prices are placeholders. |
| Donations | Donate link (`NEXT_PUBLIC_DONATE_URL`) | One-time gifts only. No claims about where donations go until confirmed (`NEXT_PUBLIC_SHOW_DONATION_USE`). |

No payment code is live yet. When wiring payments, keep server keys on the server only
and confirm each transaction with a callback before you mark it paid.

---

## 5. Data model (planned)

Tables for Supabase:

- `profiles`: one row per user (volunteer or host contact), linked to Supabase Auth.
- `hosts`: organisation name, type, registration number, verification status, verified date.
- `placements`: host, title, category, region, town, durations, requirements, inclusions, flags (`child_facing`, `clinical`).
- `applications`: volunteer, placement, dates, weeks, volunteer type, motivation, status, reference.
- `application_documents`: application, document type, file path, review status.
- `invitation_letters`: application, file path, issued date.
- `accommodations` and `accommodation_requests`: partner stays and booking requests.
- `tours` and `tour_requests`: break packages and enquiries.
- `payments`: purpose (application, accommodation, tour, donation), provider reference, status.
- `reviews`: placement, volunteer, rating, text, verified flag.

Row-level security should let volunteers read only their own applications and hosts read
only applications to their own placements.

---

## 6. Preview limits

- No account or login. The application is saved in the browser (`localStorage`), not sent anywhere.
- Checklist ticks and saved tours are kept in the browser only.
- Listings, hosts, tour details and reviews are sample data. Fees and partner rates are placeholders until confirmed.
- The login page is a placeholder: there are no accounts yet.
- No uploads, no payments, no admin dashboard and no emails yet.

> This is a guide, not legal advice. Rules change. Confirm current requirements with
> the official agency before you travel.
